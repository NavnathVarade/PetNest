// src/redux/slices/userChatSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Types
export interface ChatUser {
  id: string;
  userId: string;
  name: string;
  chatId: string;
}

export interface Message {
  id: string;
  message: string;
  own: boolean;
}

export interface Chat {
  id: string;
  users: ChatUser[];
  messages: Message[];
}

interface UserChatState {   // RootState
  chats: Chat[];
  activeChatIndex: number;
}

// Initial State
const initialState: UserChatState = {  
  chats: [],
  activeChatIndex: -1,    // -1 means no chat is selected   --index
};

const userChatSlice = createSlice({
  name: "userChat",
  initialState,
  reducers: {
    // Replaces all chat data
    setChats: (state, action: PayloadAction<Chat[]>) => {
      state.chats = action.payload || [];
      state.activeChatIndex = -1;
    },
    // Sets the active chat index
    setActiveChatIndex: (state, action: PayloadAction<number>) => {
      const newIndex = action.payload;
      if (newIndex >= 0 && newIndex < state.chats.length) {
        state.activeChatIndex = newIndex;
      } else {
        console.warn(`Invalid activeChatIndex: ${newIndex}`);
        state.activeChatIndex = -1;
      }
    },

    //  Sets messages at specific index
    setMessagesForChat: (
      state,
      action: PayloadAction<{ index: number; messages: Message[] }>
    ) => {
      const { index, messages } = action.payload;
      if (state.chats[index]) {
        state.chats[index].messages = messages;
      } else {
        console.warn(`No chat found at index ${index}`);
      }
    },

    // Appends message to currently selected chat
    appendMessageToActiveChat: (state, action: PayloadAction<Message>) => {
      const index = state.activeChatIndex;
      if (index >= 0 && index < state.chats.length) {
        state.chats[index].messages.push(action.payload);
      } else {
        console.warn("No valid active chat to append message");
      }
    },
    resetUserChatState: () => initialState,
  },
});


// Actions
export const {
  setChats,
  setActiveChatIndex,
  setMessagesForChat,
  appendMessageToActiveChat,
  resetUserChatState,
} = userChatSlice.actions;


// Reducer
export default userChatSlice.reducer;


