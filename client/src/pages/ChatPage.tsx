import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ChatBox from "@/components/ui/ChatBox";
import { setChats } from "@/redux/slices/userChatSlice";
import axios from "axios";
import type { RootState } from "@/redux/types";
import { useNavigate } from "react-router-dom";

export default function ChatPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.user);
  const existingChats = useSelector((s: RootState) => s.userChat.chats);

  // Redirect if not logged in
  useEffect(() => {
    if (!user.isLoading && !user.isAuth) {
      navigate("/login");
    }
  }, [user.isAuth, user.isLoading, navigate]);

  useEffect(() => {
    if (!user.isAuth) return; // skip fetching chats if not authenticated

    dispatch({ type: "socket/connect" });

    const fetchChats = async () => {
      try {
        if ((!existingChats || existingChats.length === 0) && user.email) {
          const res = await axios.post(
            `${import.meta.env.VITE_BACKEND_PATH}/api/userchat/getchats`,
            { userId: user.email },
            { withCredentials: true }
          );
          const chats = res.data ?? res.data?.data ?? res.data?.chats ?? res.data;
          if (Array.isArray(chats)) {
            dispatch(setChats(chats));
          } else {
            dispatch(setChats([]));
          }
        }
      } catch (err) {
        console.error("Failed to fetch chats for ChatPage:", err);
      }
    };

    fetchChats();

    return () => {
      dispatch({ type: "socket/disconnect" });
    };
  }, [user.isAuth]);

  return (
    <div className="min-h-screen">
      <ChatBox />
    </div>
  );
}
