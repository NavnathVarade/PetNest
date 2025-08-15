// // components/chat/MessageItem.tsx
import React from "react";
import { cn } from "@/lib/utils";

interface MessageItemProps {
  isMyMessage?: boolean;
  children?: React.ReactNode;
}

const MessageItem = React.memo(({ isMyMessage = false, children }: MessageItemProps) => {
  return (
    <li
      className={cn(
        "relative max-w-[70%] px-4 py-2 text-sm rounded-2xl shadow-sm break-words transition-all duration-200",
        isMyMessage
          ? "self-end bg-gradient-to-br from-green-600 to-green-800 text-white rounded-br-sm hover:shadow-lg"
          : "self-start bg-gradient-to-br from-gray-200 to-gray-300 text-gray-900 rounded-bl-sm hover:shadow-lg"
      )}
    >
      {children}
    </li>
  );
});

MessageItem.displayName = "MessageItem";
export default MessageItem;




