// --- Request payloads ---
export type WorkflowState = "idle" | "running" | "success" | "error";

export interface CreateChatSessionPayload {
  user_id: string;
  query: string;
  mode?: "quick" | "deep";
  search_type?: "Quick Research" | "Deep Research";
}

export interface AddChatPayload {
  session_id: string;
  query: string;
  answer: string;
}

export interface UpdateChatSessionPayload {
  answer: string;
  sources: string[];
}

// --- Data shapes ---

export interface ChatItem {
  user_query: string;
  answer: string;
  created_at: string;
}

export interface ChatSession {
  uuid: string;
  user_id: string;
  first_user_query: string;
  chats: ChatItem[];
  sources: string[];
  created_at: string;
}

export interface ChatSessionSummary {
  uuid: string;
  first_user_query: string;
  created_at: string;
}

// --- API Responses ---

export interface CreateChatSessionResponse {
  message: string;
  session_id: string;
}

export interface AddChatResponse {
  message: string;
  session_id: string;
}

export interface UpdateChatSessionResponse {
  message: string;
}
