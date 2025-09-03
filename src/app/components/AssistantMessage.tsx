import { AssistantMessageProps, Markdown } from "@copilotkit/react-ui";
import { LoadingDots } from "./LoadingDots";
import styles from "./AssistantMessage.module.css";
import { FaThumbsDown, FaThumbsUp } from "react-icons/fa6";

export const CustomAssistantMessage = (props: AssistantMessageProps) => {
  return props.isLoading ? (
    <LoadingDots />
  ) : props.subComponent ? (
    props.subComponent
  ) : (
    <div className={styles.assistantMessageWrapper}>
      <div className={styles.assistantMessageContent}>
        <Markdown content={props.message || ""}></Markdown>
      </div>
      <div className={styles.footerContainer}>
        <div className={styles.answerDisclaimer}>
          AI-generated content may be incorrect. For more information
        </div>
        <div className={styles.answerFeedback}>
          <button onClick={() => console.log(props.rawData)}>
            <FaThumbsUp />
          </button>{" "}
          |{" "}
          <button onClick={() => props.onThumbsDown?.(props.rawData)}>
            <FaThumbsDown />
          </button>
        </div>
      </div>
    </div>
  );
};
