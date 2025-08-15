// src/redux/middleware/socketMiddleware.ts

import { Middleware, AnyAction } from "@reduxjs/toolkit";
import SocketClient from "@/socket/socketClient";

import { appendMessageToActiveChat } from "../slices/userChatSlice"; // updated
import {
  setOnlineUsers,
  addOnlineUser,
  removeOnlineUser,
} from "../slices/socketSlice";
import type { RootState } from "@/redux/types"; // ✅ only types


interface SocketMessagePayload {
  message: string;
  userId: string;
}

export const createSocketMiddleware = (socket: SocketClient): Middleware => {
  return ({ getState, dispatch }) => (next) => (action: AnyAction) => {
    const state = getState() as RootState;
    const { email } = state.user;

    switch (action.type) {
      // --- Connect ---
      case "socket/connect": {
        if (!email) {
          console.warn("[socketMiddleware] Cannot connect: No user email");
          return;
        }

        socket.connect();

        // Emit user identity to server
        socket.emit("connection data", { email });

        // Online Users List
        socket.on("online users", (userIds: string[]) => {
          dispatch(setOnlineUsers(userIds));
        });

        // New Message from Server
        socket.on("message receive", (data: SocketMessagePayload) => {
          dispatch(
            appendMessageToActiveChat({
              own: false,
              message: data.message,
              id: new Date().toISOString(),
            })
          );
        });

        // You can re-enable other socket event handlers as needed

        break;
      }

      // --- Disconnect ---
      case "socket/disconnect": {
        socket.disconnect();
        break;
      }

      // --- Send Message ---
      case "messages/sendMessage": {
        socket.emit("send message", action.payload);
        break;
      }

      // --- Typing Events ---
      case "users/sendThisUserIsTyping": {
        socket.emit("typing...", action.payload);
        break;
      }

      case "users/sendThisUserStoppedTyping": {
        socket.emit("stopped typing...", action.payload);
        break;
      }

      // --- Pass-through Default ---
      default:
        return next(action);
    }
  };
};
