// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";

// Reducers
import userReducer from "@/redux/slices/userSlice";
import chatReducer from "@/redux/slices/chatSlice";
import userChatReducer from "@/redux/slices/userChatSlice";

// Middleware
import { loggerMiddleware } from "@/redux/middleware/loggerMiddleware";
import { userChatMiddleware } from "@/redux/middleware/userChatMiddleware";
import { createSocketMiddleware } from "@/redux/middleware/socketMiddleware";

// Socket
import SocketClient from "@/socket/socketClient";

// Create socket instance
const socket = new SocketClient();

// Store
export const store = configureStore({
  reducer: {
    user: userReducer,
    chat: chatReducer,
    userChat: userChatReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      userChatMiddleware,
      createSocketMiddleware(socket),
      loggerMiddleware
    ),
  devTools: import.meta.env.DEV,
});

