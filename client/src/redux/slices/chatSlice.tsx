// src/redux/slices/chatSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ChatMessage {
  message: string;
  own: boolean;
  timestamp?: string; // make optional to avoid breaking old messages
  imgLink?: string;
  isLoading?: boolean;
}

type ChatState = ChatMessage[];

const initialState: ChatState = [];

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    // getChat
    getChat: (state, action: PayloadAction<ChatMessage[]>) => {
      return [...action.payload];
    },

    // addHumanChat (always push, no guards)
    addHumanChat: (state, action: PayloadAction<ChatMessage>) => {
      state.push(action.payload);
    },

    addAichat: (state, action: PayloadAction<ChatMessage>) => {
      const { message, timestamp, own, imgLink, isLoading } = action.payload;
      const lastMessage = state[state.length - 1];

      if (lastMessage?.own === true) {
        state.push({ message, timestamp, own, imgLink, isLoading });
      } else {
        state[state.length - 1] = { message, timestamp, own, imgLink, isLoading };
      }
    },

    resetChat: () => initialState,
  },
});

export const { getChat, addHumanChat, addAichat, resetChat } = chatSlice.actions;
export default chatSlice.reducer;
