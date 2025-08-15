// src/redux/middleware/loggerMiddleware.ts
import type { Middleware } from "@reduxjs/toolkit";
import type { RootState } from "@/redux/types"; // ✅ only types

export const loggerMiddleware = (storeAPI: Parameters<Middleware<{}, RootState>>[0]) => (next: Parameters<ReturnType<Middleware<{}, RootState>>>[0]) => (action: { type: string; [key: string]: any }) => {
  if (import.meta.env.DEV) {
    console.groupCollapsed(`🔄 Action: ${action.type}`);
    console.log("📤 Dispatching:", action);
    console.log("📦 Previous State:", storeAPI.getState());

    const result = next(action);

    console.log("📦 Next State:", storeAPI.getState());
    console.groupEnd();

    return result;
  }

  return next(action);
};
