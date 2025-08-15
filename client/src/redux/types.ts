// src/redux/types.ts

import type userReducer from "./slices/userSlice";
import type chatReducer from "./slices/chatSlice";
import type userChatReducer from "./slices/userChatSlice";

// Reconstruct the state manually
export type RootState = {
  user: ReturnType<typeof userReducer>;
  chat: ReturnType<typeof chatReducer>;
  userChat: ReturnType<typeof userChatReducer>;
};

export type AppDispatch = (action: any) => any;
