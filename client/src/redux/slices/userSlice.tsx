// src/redux/slices/userSlice.ts
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

// Types
export interface UserState {  // userstore
  name: string | null;
  email: string | null;
  isAuth?: boolean;
  isLoading?: boolean;
}

const initialState: UserState = {
  name: null,
  email: null,
  isAuth: false,
  isLoading: true,
};

// Slice
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // Set user data and mark user as authenticated.
    setUser: (
      state,
      action: PayloadAction<Pick<UserState, "name" | "email">>
    ) => {
      const { name, email } = action.payload;

      if (typeof name === "string" && typeof email === "string") {
        state.name = name;
        state.email = email;
        state.isAuth = true;
        console.log("User set:", action.payload); // Retained from original
      } else {
        console.warn("Invalid user payload:", action.payload);
        state.isAuth = false;
      }

      state.isLoading = false;
    },

    // Toggle loading state.
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    // Logout / Session Expired.
    unsetUser: (state) => {
      state.name = null;
      state.email = null;
      state.isAuth = false;
      state.isLoading = false;
    },

    // Reset state to initial.
    resetUserState: () => initialState,
  },
});

// Actions 
export const { setUser, setLoading, unsetUser, resetUserState } =
  userSlice.actions;

// Reducer
export default userSlice.reducer;
