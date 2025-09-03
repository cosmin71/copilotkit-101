import { Message } from "@copilotkit/runtime-client-gql";

export type Thread = {
  threadId: string;
  messages: Message[];
};
