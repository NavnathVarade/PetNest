import React from "react";
import { cn } from "@/lib/utils";

interface FileMessageItemProps {
  src?: string;
  isMyMessage?: boolean;
}

const FileMessageItem: React.FC<FileMessageItemProps> = ({
  src = "",
  isMyMessage = false,
}) => {
  const altText = src ? `Preview: ${src.split("/").pop()}` : "File preview";

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    (e.target as HTMLImageElement).style.display = "none";
  };

  return (
    <li className={cn("message-item chat-file", isMyMessage && "my-message")}>
      <img
        src={src}
        alt={altText}
        className="chat-image"
        loading="lazy"
        decoding="async"
        onError={handleError}
      />
    </li>
  );
};

export default React.memo(FileMessageItem);
