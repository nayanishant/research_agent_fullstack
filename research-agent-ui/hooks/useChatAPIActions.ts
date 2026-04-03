import { useCallback } from "react";
import apiURL from "@/utils/api";
import {
  AddChatPayload,
  AddChatResponse,
  ChatSession,
  ChatSessionSummary,
  CreateChatSessionPayload,
  CreateChatSessionResponse,
  UpdateChatSessionPayload,
  UpdateChatSessionResponse,
} from "@/lib/interface/chat.interface";

const useChatAPIActions = () => {
  // POST /chat/session — start a new chat session
  const createChatSession = useCallback(async (
    payload: CreateChatSessionPayload,
  ): Promise<CreateChatSessionResponse> => {
    try {
      const response = await apiURL.post<CreateChatSessionResponse>(
        "/chat/session",
        payload,
      );
      return response.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.error ||
        error?.message ||
        "Failed to create chat session";
      throw new Error(message);
    }
  }, []);

  // POST /chat — append a query+answer pair to an existing session
  const addChat = useCallback(async (payload: AddChatPayload): Promise<AddChatResponse> => {
    try {
      const response = await apiURL.post<AddChatResponse>("/chat", payload);
      return response.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.error || error?.message || "Failed to add chat";
      throw new Error(message);
    }
  }, []);

  // GET /chat/:session_id — fetch a full chat session with all messages
  const getChatSession = useCallback(async (sessionId: string): Promise<ChatSession> => {
    try {
      const response = await apiURL.get<ChatSession>(`/chat/${sessionId}`);
      return response.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch chat session";
      throw new Error(message);
    }
  }, []);

  // GET /chats/:user_id — fetch all session summaries for a user
  const getUserChats = useCallback(async (
    userId: string,
  ): Promise<ChatSessionSummary[]> => {
    try {
      const response = await apiURL.get<ChatSessionSummary[]>(
        `/chats/${userId}`,
      );
      return response.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch user chats";
      throw new Error(message);
    }
  }, []);

  // PUT /chat/session/:session_id — update session answer and sources
  const updateChatSession = useCallback(async (
    sessionId: string,
    payload: UpdateChatSessionPayload,
  ): Promise<UpdateChatSessionResponse> => {
    try {
      const response = await apiURL.put<UpdateChatSessionResponse>(
        `/chat/session/${sessionId}`,
        payload,
      );
      return response.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.error ||
        error?.message ||
        "Failed to update chat session";
      throw new Error(message);
    }
  }, []);

  return { createChatSession, addChat, getChatSession, getUserChats, updateChatSession };
};

export default useChatAPIActions;
