"use client";

import { CopilotChat, CopilotKitCSSProperties } from "@copilotkit/react-ui";
import { CopilotActionsBridge } from "./components/CopilotActionsBridge";
import { CustomAssistantMessage } from "./components/AssistantMessage";

export default function CopilotKitPage() {
  return (
    <main
      className="chatWrapper"
      style={
        {
          height: "100%",
          flex: 1,
        } as CopilotKitCSSProperties
      }
    >
      <CopilotActionsBridge />
      <CopilotChat
        labels={{
          initial: "Hello! How can I help you today?",
        }}
        AssistantMessage={CustomAssistantMessage}
      />
    </main>
  );
}
