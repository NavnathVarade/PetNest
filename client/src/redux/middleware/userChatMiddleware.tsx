// src/redux/middleware/userChatMiddleware.ts
import axios from "axios";
import { Middleware, MiddlewareAPI, Dispatch, AnyAction } from "@reduxjs/toolkit";
import {
  appendMessageToActiveChat,
  setMessagesForChat,
} from "../slices/userChatSlice";

import type { RootState } from "@/redux/types"; // ✅ only types


const BACKEND_PATH = import.meta.env.VITE_BACKEND_PATH;

export const userChatMiddleware =
  (store: MiddlewareAPI<Dispatch<AnyAction>, RootState>) =>
  (next: Dispatch<AnyAction>) =>
  async (action: AnyAction) => {
    const state = store.getState();
    const { email } = state.user;
    const { chats, activeChatIndex } = state.userChat;

    switch (action.type) {
      // --- Fetch chat list for logged-in user ---
      case "userChat/setChat": {
        if (!email) return;

        try {
          const res = await axios.post(
            `${BACKEND_PATH}/api/userchat/getchats`,
            { userId: email },
            { withCredentials: true }
          );

          next({
            type: "userChat/setChat",
            payload: res.data,
          });
        } catch (err) {
          if (import.meta.env.DEV) {
            console.error("❌ [userChatMiddleware] Fetch chats failed:", err);
          }
        }

        break;
      }

      // --- Change chat and fetch messages ---
      case "userChat/changeIndex": {
        next(action); // Allow reducer to update index first

        const { index } = action.payload;
        const chat = chats?.[index];
        if (!chat) return;

        const [user1, user2] = chat.users;

        try {
          const res = await axios.post(
            `${BACKEND_PATH}/api/userchat/getmessages`,
            {
              userId1: user1.userId,
              userId2: user2.userId,
            },
            { withCredentials: true }
          );

          const messages = Array.isArray(res.data.messages)
            ? res.data.messages.map((msg) => ({
                id: msg.id,
                message: msg.message,
                own: msg.senderId === email,
              }))
            : [];

          store.dispatch(setMessagesForChat({ messages, index }));
        } catch (err) {
          if (import.meta.env.DEV) {
            console.error("❌ [userChatMiddleware] Fetch messages failed:", err);
          }
        }

        break;
      }

      // --- Send message with optimistic update + socket emit + save ---
      case "userChat/sendMessage": {
        const messageText = action.payload;
        const chat = chats?.[activeChatIndex];

        if (!chat || !email || !messageText) return;

        const [user1, user2] = chat.users;
        const otherUser = [user1, user2].find((u) => u.userId !== email);
        if (!otherUser) return;

        // 1. Optimistic update
        store.dispatch(
          appendMessageToActiveChat({
            own: true,
            message: messageText,
            id: Date.now().toString(), // temp ID
          })
        );

        // 2. Emit to socket middleware
        store.dispatch({
          type: "messages/sendMessage",
          payload: {
            message: messageText,
            userId: otherUser.userId,
          },
        });

        // 3. Save to DB
        try {
          const res = await axios.post(
            `${BACKEND_PATH}/api/userchat/sendmessage`,
            {
              userId1: user1.userId,
              userId2: user2.userId,
              message: {
                userId: email,
                message: messageText,
              },
            },
            { withCredentials: true }
          );

          const updatedMessages = Array.isArray(res.data.messages)
            ? res.data.messages.map((msg) => ({
                id: msg.id,
                message: msg.message,
                own: msg.senderId === email,
              }))
            : [];

          store.dispatch(
            setMessagesForChat({
              messages: updatedMessages,
              index: activeChatIndex,
            })
          );
        } catch (err) {
          if (import.meta.env.DEV) {
            console.error("❌ [userChatMiddleware] Send message failed:", err);
          }
        }

        break;
      }

      default:
        return next(action);
    }
  };
