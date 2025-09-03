export const getHistory = () => {
  const threads = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if (key && key.startsWith("copilotkit-messages-")) {
      const threadId = key.replace("copilotkit-messages-", "");
      const historyItem = localStorage.getItem(key);
      if (historyItem) {
        const messages = JSON.parse(localStorage.getItem(key)!);
        threads.push({ threadId, messages });
      }
    }
  }

  return threads;
};
