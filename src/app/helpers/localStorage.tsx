// storage.ts
export type PersistedMessage = {
  id: string;
  role: "user" | "assistant" | "system" | "tool";
  content: string;
  createdAt?: string; // ISO string
};

const safeParse = <T,>(raw: string | null, fallback: T): T => {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function loadMessages(key: string): PersistedMessage[] {
  if (typeof window === "undefined") return [];
  return safeParse<PersistedMessage[]>(localStorage.getItem(key), []);
}

export function saveMessages(key: string, msgs: PersistedMessage[]) {
  try {
    localStorage.setItem(key, JSON.stringify(msgs));
  } catch {
    // quota or privacy mode — ignore
  }
}

export function appendMessage(
  key: string,
  msg: Omit<PersistedMessage, "id" | "createdAt"> & {
    id?: string;
    createdAt?: string;
  }
) {
  const list = loadMessages(key);
  const id = msg.id ?? crypto.randomUUID();
  const createdAt = msg.createdAt ?? new Date().toISOString();
  list.push({ ...msg, id, createdAt });
  saveMessages(key, list);
  return id;
}

export function updateLastAssistant(
  key: string,
  updater: (prevContent: string) => string
) {
  const list = loadMessages(key);
  for (let i = list.length - 1; i >= 0; i--) {
    if (list[i].role === "assistant") {
      list[i] = { ...list[i], content: updater(list[i].content) };
      saveMessages(key, list);
      return;
    }
  }
}

export function startAssistantMessage(key: string, content = ""): string {
  return appendMessage(key, { role: "assistant", content });
}

export function resetMessages(key: string) {
  saveMessages(key, []);
}
