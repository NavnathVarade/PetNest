// src/redux/slices/messagesSlice.ts

import { createSlice, PayloadAction, Dispatch } from "@reduxjs/toolkit";
import axios from "axios";
// import { RootState } from "../store";
import type { RootState } from "@/redux/types"; // ✅ only types

// --- Types ---
export interface Message {
  message: string;
  date: string;
  own: boolean;
}

export interface MessagesState {
  messages: Message[];
  loading: boolean;
  error: string | null;
}

// --- Initial State ---
const initialState: MessagesState = {
  messages: [],
  loading: false,
  error: null,
};

// --- Slice ---
const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    /**
     * Set all messages (was: same `setMessages`)
     */
    setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = Array.isArray(action.payload) ? action.payload : [];
      state.error = null;
    },

    /**
     * Add a new message to the list (same: `addMessage`)
     */
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },

    /**
     * Set loading flag (was: `setLoading` & `setLoadingComplete`)
     */
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    /**
     * Set or clear error (new in updated)
     */
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    /**
     * Reset messages state (new)
     */
    resetMessagesState: () => initialState,
  },
});

// --- Actions ---
export const {
  setMessages,
  addMessage,
  setLoading,
  setError,
  resetMessagesState,
} = messagesSlice.actions;

// --- Reducer ---
export default messagesSlice.reducer;

// --- Thunks ---
export const fetchMessages = () => {   // getMessage
  return async (dispatch: Dispatch, getState: () => RootState) => {
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const response = await axios.get("/api/messages", {
        withCredentials: true,
      });

      const messages: Message[] = response.data?.messages;

      if (Array.isArray(messages)) {
        dispatch(setMessages(messages));
      } else {
        console.warn("Invalid messages format from API:", response.data);
        dispatch(setError("Invalid messages received from server."));
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error);
      dispatch(setError("Failed to fetch messages. Please try again."));
    } finally {
      dispatch(setLoading(false));
    }
  };
};


