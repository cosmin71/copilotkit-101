"use client";

import { useCopilotChat, useCopilotContext } from "@copilotkit/react-core";
import { ReactNode, useState, createContext, useContext } from "react";
import {
  Message,
  TextMessage,
  ActionExecutionMessage,
  ResultMessage,
  AgentStateMessage,
} from "@copilotkit/runtime-client-gql";

interface ChatContextType {
  visibleMessages: Message[];
  setMessages: (messages: Message[]) => void;
  clearMessages: () => void;
  restoreThread: (threadId: string) => void;
  isHistoryOpen: boolean;
  setIsHistoryOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface ChatProviderProps {
  children: ReactNode;
}

const ChatContext = createContext<ChatContextType>({
  visibleMessages: [],
  setMessages: () => {},
  clearMessages: () => {},
  restoreThread: () => {},
  isHistoryOpen: false,
  setIsHistoryOpen: () => {},
});

export const ChatProvider = ({ children }: ChatProviderProps) => {
  //   const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const { reset } = useCopilotChat();
  const { setThreadId } = useCopilotContext();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const { visibleMessages, setMessages } = useCopilotChat();

  function loadMessagesForThread(threadId: string) {
    const raw = localStorage.getItem(`copilotkit-messages-${threadId}`);
    if (!raw) return [];

    return JSON.parse(raw).map((message: any) => {
      switch (message.type) {
        case "TextMessage":
          return new TextMessage(message);
        case "AgentStateMessage":
          return new AgentStateMessage(message);
        case "ResultMessage":
          return new ResultMessage(message);
        case "ActionExecutionMessage":
          return new ActionExecutionMessage({
            ...message,
            arguments: { ...message.arguments, persisted: true },
          });
        default:
          throw new Error(`Unknown message type: ${message.type}`);
      }
    });
  }

  const restoreThread = async (threadId: string) => {
    setThreadId(threadId);

    const messages = loadMessagesForThread(threadId);
    setMessages(messages);
  };

  const startNewChat = () => {
    // setMessages(initialMessages);
  };

  const clearMessages = () => {
    console.log("clearing messages");
    reset();
    setThreadId(crypto.randomUUID());
  };

  const value = {
    visibleMessages,
    setMessages,
    startNewChat,
    clearMessages,
    restoreThread,
    isHistoryOpen,
    setIsHistoryOpen,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }

  return context;
};
