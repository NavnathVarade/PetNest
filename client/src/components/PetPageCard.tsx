import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/types";
import { setChats, setActiveChatIndex } from "@/redux/slices/userChatSlice";
import { Button } from "./ui/Button";

interface OwnerInfo {
  name: string;
  emailId: string;
  photo: string;
}

interface PetPageCardProps {
  owner: OwnerInfo;
  name: string;
}

const PetPageCard: React.FC<PetPageCardProps> = ({ owner, name }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);

  const isViewingOwnProfile = user.email === owner.emailId;

  const handleChatInitiation = async () => {
    try {
      // Create or ensure chat exists
      await axios.post(
        `${import.meta.env.VITE_BACKEND_PATH}/api/userchat/createchat`,
        {
          userId1: user.email,
          name1: user.name,
          userId2: owner.emailId,
          name2: owner.name,
        },
        { withCredentials: true }
      );

      // Fetch all chats
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_PATH}/api/userchat/getchats`,
        { userId: user.email },
        { withCredentials: true }
      );

      const chats = res.data ?? res.data?.data ?? res.data?.chats ?? res.data;
      if (Array.isArray(chats)) {
        dispatch(setChats(chats));
        // Find chat index for the owner
        const idx = chats.findIndex((c: any) =>
          Array.isArray(c.users) && c.users.some((u: any) => u.userId === owner.emailId)
        );
        if (idx !== -1) dispatch(setActiveChatIndex(idx));
      } else {
        dispatch(setChats([]));
      }

      // Navigate to chat page
      navigate("/chat");
    } catch (err) {
      console.error("Error initiating chat:", err);
    }
  };

  return (
    <section className="max-w-lg rounded-3xl border border-gray-200 bg-white/90 p-8 shadow-md backdrop-blur-md">
      <h2 className="mb-4 text-xl font-bold text-gray-800">
        Meet {name}'s Human 🧑‍🤝‍🧑
      </h2>
      <div className="mb-6 flex items-center gap-5">
        <div className="h-20 w-20 overflow-hidden rounded-full border-4 border-green-700 shadow-md">
          <img
            src={owner.photo}
            alt={`Profile of ${owner.name}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-800">{owner.name}</p>
          <p className="text-sm text-gray-500">Certified Pet Lover</p>
        </div>
      </div>

      {!isViewingOwnProfile && (
        <Button
          onClick={handleChatInitiation}
          className="w-full rounded-full bg-[#1A4B29] py-3 text-base text-white transition-colors hover:bg-[#174122]"
        >
          Chat with {owner.name}
        </Button>
      )}
    </section>
  );
};

export default React.memo(PetPageCard);
