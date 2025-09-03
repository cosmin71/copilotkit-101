"use client";

import { useEffect, useState } from "react";
import { SidebarMenu } from "./SidebarMenu";
import { useChatContext } from "../state/ChatProvider";
import { getHistory } from "../helpers/history";
import { Thread } from "../helpers/models";
import { useCopilotMessagesContext } from "@copilotkit/react-core";
import { Sidebar } from "./SidebarMenu";
import { HistoryPanel } from "./HistoryPanel";

export default function App({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { clearMessages, restoreThread, isHistoryOpen } = useChatContext();
  const [history, setHistory] = useState<Thread[]>([]);
  const { messages } = useCopilotMessagesContext();

  useEffect(() => {
    if (typeof window !== undefined) {
      const historyList = getHistory() || [];
      setHistory(historyList);
    }
  }, []);

  useEffect(() => {
    if (messages.length !== 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const threadId = (
        messages.find((msg) => msg.isAgentStateMessage()) as never as any
      )?.threadId;

      if (!threadId) return;

      localStorage.setItem(
        `copilotkit-messages${threadId ? `-${threadId}` : ""}`,
        JSON.stringify(messages)
      );
    }
  }, [messages]);

  const loadHistory = (threadId: string) => {
    restoreThread(threadId);
  };

  return (
    <>
      <Sidebar
        historyItems={history}
        loadHistoryItem={loadHistory}
        clearMessages={clearMessages}
      />
      {isHistoryOpen && (
        <HistoryPanel historyItems={history} loadHistoryItem={loadHistory} />
      )}
      {children}
    </>
  );
}
