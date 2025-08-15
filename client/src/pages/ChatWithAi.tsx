// src/pages/ChatWithAi.tsx
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowRight } from "react-icons/fi";
import Markdown from "react-markdown";
import axios from "axios";

import { Button } from "@/components/ui/Button";
import LoadingComponent from "@/components/LoadingComponent";
import Navbar from "@/components/Navbar";

import type { RootState } from "@/redux/types";
import { addHumanChat, addAichat } from "@/redux/slices/chatSlice";

interface ChatBubbleProps {
  text: string;
  own: boolean;
  timestamp?: string;
}

const ChatBubble = ({ text, own, timestamp }: ChatBubbleProps) => (
  <div className={`w-full flex ${own ? "justify-end" : "justify-start"} mb-2`}>
    <div className="flex flex-col items-start max-w-[80%] animate-fadeIn">
      <div className="flex items-end gap-2">
        {!own && (
          <div className="w-8 h-8 rounded-full bg-[#1A4B29] text-white flex items-center justify-center text-xs font-bold">
            AI
          </div>
        )}
        <div
          className={`px-4 py-3 rounded-2xl shadow-sm leading-relaxed break-words ${
            own
              ? "bg-[#1A4B29] text-white rounded-br-none"
              : "bg-white text-[#1A1A1A] border border-gray-200 rounded-bl-none"
          }`}
        >
          <Markdown>{text}</Markdown>
        </div>
        {own && (
          <div className="w-8 h-8 rounded-full bg-gray-400 text-white flex items-center justify-center text-xs font-bold">
            YOU
          </div>
        )}
      </div>
      <div
        className={`mt-1 text-[10px] text-gray-400 ${
          own ? "text-right self-end" : "text-left self-start"
        }`}
      >
        {timestamp ?? ""}
      </div>
    </div>
  </div>
);

export default function ChatWithAi() {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  const chat = useSelector((state: RootState) => state.chat);

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [chat, isLoading]);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      chatContainerRef.current?.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const timeNow = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    // v1 behavior: show human message instantly
    dispatch(
      addHumanChat({
        own: true,
        message,
        timestamp: timeNow,
      })
    );

    setMessage("");
    setIsLoading(true);

    try {
      const res = await axios.post(import.meta.env.VITE_CHAT_PATH, {
        sessionId: user?.email,
        chat: message,
      });

      const reply = res.data?.result || "No response received.";
      dispatch(
        addAichat({
          own: false,
          message: reply,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        })
      );
    } catch (err) {
      console.error("Chat fetch failed:", err);
      dispatch(
        addAichat({
          own: false,
          message: "Oops! Something went wrong. Please try again.",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        })
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F8F8F8]">
      <Navbar />

      <div ref={chatContainerRef} className="flex-1 overflow-y-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {chat.map((item, i) => (
            <ChatBubble
              key={i}
              text={item.message}
              own={item.own}
              timestamp={item.timestamp}
            />
          ))}
          {isLoading && (
            <div className="w-full flex justify-start">
              <div className="px-4 py-3 bg-white border border-gray-200 rounded-2xl">
                <LoadingComponent />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-4">
        <form
          onSubmit={handleSubmit}
          className="flex items-center max-w-2xl mx-auto relative"
        >
          <input
            type="text"
            placeholder="Ask PetNest AI..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-5 py-3 pr-12 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1A4B29] transition"
          />
          <Button
            type="submit"
            className="absolute right-1 top-1 bottom-1 rounded-full px-3 bg-[#1A4B29] text-white hover:bg-[#163b20]"
          >
            <FiArrowRight className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
