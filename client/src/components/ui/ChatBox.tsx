// src/components/ui/ChatBox.tsx
import React, { FormEvent, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/types";
import { setActiveChatIndex, appendMessageToActiveChat } from "@/redux/slices/userChatSlice";
import profilePic from "@/assets/profile.png";
import MessageItem from "./MessageItem";
import axios from "axios";

/**
 * ChatBox
 * - left sidebar: list of chats from redux
 * - right: chat container for active chat
 * - sending message appends locally and posts to backend; also emits userChat/sendMessage (so middleware can send socket)
 */

export default function ChatBox() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  const userChat = useSelector((state: RootState) => state.userChat);
  const [activeChatLocal, setActiveChatLocal] = useState<number | null>(null);

  // keep local active chat in sync with redux activeChatIndex
  useEffect(() => {
    if (userChat.activeChatIndex >= 0) {
      setActiveChatLocal(userChat.activeChatIndex);
    } else {
      setActiveChatLocal(null);
    }
  }, [userChat.activeChatIndex]);

  const sidebarRef = useRef<HTMLDivElement | null>(null);

  const handleSelectChat = (i: number) => {
    dispatch(setActiveChatIndex(i)); // correct signature (number)
    setActiveChatLocal(i);
  };

  // handle message submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = (e.currentTarget.elements.namedItem("message") as HTMLInputElement);
    const text = input.value.trim();
    if (!text || activeChatLocal === null) return;

    // create local message object
    const msg = {
      id: Date.now().toString(),
      message: text,
      own: true,
    };

    // optimistic update in UI
    dispatch(appendMessageToActiveChat(msg));

    // post to backend for persistence and delivery
    try {
      const activeChat = userChat.chats[activeChatLocal];
      // find other user's id
      const other = activeChat.users.find((u) => u.userId !== user.email);
      const payload = {
        userId1: user.email,
        userId2: other?.userId,
        message: text,
      };

      await axios.post(
        `${import.meta.env.VITE_BACKEND_PATH}/api/userchat/sendmessage`,
        payload,
        { withCredentials: true }
      );

      // also send action for socket middleware (if present)
      dispatch({ type: "userChat/sendMessage", payload: { ...payload, chatId: activeChat.id } });
    } catch (err) {
      console.error("Failed to send message:", err);
      // optional: show error to user or mark message as failed
    } finally {
      input.value = "";
    }
  };

  // auto-scroll ref
  const messageListRef = useRef<HTMLUListElement | null>(null);
  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [userChat, activeChatLocal]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      <aside className={`${activeChatLocal !== null ? "hidden md:flex" : "flex"} w-full md:w-80 flex-col bg-[#1A4B29] text-white border-r border-gray-200`}>
        <header className="p-4 text-xl font-semibold border-b border-white/10">
          Chats
        </header>

        <ul className="flex-1 overflow-y-auto">
          {userChat.chats.map((c, i) => {
            const friend = c.users.find((u) => u.userId !== user.email);
            return (
              <li
                key={c.id}
                onClick={() => handleSelectChat(i)}
                className="flex items-center gap-4 p-4 cursor-pointer transition hover:bg-green-900/70"
              >
                <img src={profilePic} alt="profile" className="w-10 h-10 rounded-full border-2 border-white" />
                <div className="flex-1">
                  <div className="font-medium">{friend?.name ?? "Unknown"}</div>
                  <div className="text-xs text-gray-200 truncate max-w-[180px]">
                    {c.messages?.length ? c.messages[c.messages.length - 1].message : "No messages yet"}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </aside>

      {activeChatLocal !== null ? (
        <section className="flex-1 flex flex-col">
          <ChatContainer
            chat={userChat.chats[activeChatLocal]}
            onBack={() => setActiveChatLocal(null)}
            messageListRef={messageListRef}
            onSubmit={handleSubmit}
          />
        </section>
      ) : (
        <section className="hidden md:flex flex-1 items-center justify-center text-gray-400">
          Select a chat to start messaging
        </section>
      )}
    </div>
  );
}

interface ChatContainerProps {
  chat: {
    id: string;
    users: Array<{ userId: string; name?: string }>;
    messages: Array<{ id: string; own: boolean; message: string }>;
  };
  onBack: () => void;
  messageListRef: React.RefObject<HTMLUListElement>;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

function ChatContainer({ chat, onBack, messageListRef, onSubmit }: ChatContainerProps) {
  const friend = chat.users.find((u) => !u.userId.includes("@") ? undefined : chat.users.find(() => true)) // not used; keep
  // we'll compute friend name if available:
  const friendUser = chat.users.find((u) => u.name && !u.userId.includes("me@")) ?? chat.users.find((u) => u.userId !== undefined && !u.userId.includes("me@")) ?? chat.users[1];

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between px-4 py-3 bg-[#1A4B29] text-white border-b border-gray-200">
        <div className="flex items-center gap-3">
          <button className="md:hidden mr-2" onClick={onBack}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <img src={profilePic} alt="profile" className="w-10 h-10 rounded-full border-2 border-white" />
          <h3 className="font-semibold">{friendUser?.name ?? "Unknown"}</h3>
        </div>
        <div className="flex gap-4">
          <button><span className="material-symbols-outlined text-xl">videocam</span></button>
          <button><span className="material-symbols-outlined text-xl">call</span></button>
        </div>
      </header>

      <ul ref={messageListRef} className="flex-1 p-4 flex flex-col gap-3 bg-gray-100 overflow-y-auto">
        {chat.messages.map((msg) => (
          <MessageItem key={msg.id} isMyMessage={msg.own}>
            {msg.message}
          </MessageItem>
        ))}
      </ul>

      <form onSubmit={onSubmit} className="flex items-center gap-2 p-4 border-t border-gray-200 bg-white">
        <input type="text" name="message" placeholder="Type a message..." className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1A4B29]" />
        <button type="submit" className="bg-[#1A4B29] text-white px-4 py-2 rounded-full hover:bg-[#163c22] transition">
          <span className="material-symbols-outlined">send</span>
        </button>
      </form>
    </div>
  );
}
