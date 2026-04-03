export type MessageRole = "user" | "assistant";

export interface Response {
  role: MessageRole;
  content: string;
  error: string;
}
