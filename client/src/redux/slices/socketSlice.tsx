// src/redux/slices/socketSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// --- Types ---
interface UsersState {
  onlineUsers: string[]; // List of connected socket IDs
  loading: boolean;
  error: string | null;
}

// --- Initial State ---
const initialState: UsersState = {
  onlineUsers: [],
  loading: false,
  error: null,
};

// --- Slice ---
const socketSlice = createSlice({
  name: "socket",
  initialState,
  reducers: {
    /**
     * Replace all online users (was: `addOnlineUser` in bulk form)
     */
    setOnlineUsers: (state, action: PayloadAction<string[]>) => {
      state.onlineUsers = Array.isArray(action.payload) ? action.payload : [];
    },

    /**
     * Add a single user to the list (same name: `addOnlineUser`)
     * Ensures no duplicates.
     */
    addOnlineUser: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (!state.onlineUsers.includes(id)) {
        state.onlineUsers.push(id);
      } else {
        console.warn(`Socket ID "${id}" already exists in onlineUsers`);
      }
    },

    /**
     * Remove a user by socket ID (new in updated version)
     */
    removeOnlineUser: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const index = state.onlineUsers.indexOf(id);
      if (index !== -1) {
        state.onlineUsers.splice(index, 1);
      } else {
        console.warn(`Socket ID "${id}" not found in onlineUsers`);
      }
    },

    /**
     * Set loading status (new in updated version)
     */
    setSocketLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload ?? false;
    },

    /**
     * Set error state (new in updated version)
     */
    setSocketError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    /**
     * Reset entire socket slice (new)
     */
    resetSocketState: () => initialState,
  },
});

// --- Actions ---
export const {
  setOnlineUsers,          
  addOnlineUser,           
  removeOnlineUser,     
  setSocketLoading,        
  setSocketError,          
  resetSocketState,        
} = socketSlice.actions;

// --- Reducer ---
export default socketSlice.reducer;

