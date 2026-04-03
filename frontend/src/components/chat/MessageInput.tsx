import React, { useState, useRef, useEffect, FormEvent } from "react";
import { ChatData } from "../../context/chatContext";
import { UserData } from "../../context/userContext";
import axios from "axios";
import toast from "react-hot-toast";
import { BsSend } from "react-icons/bs";
import AIPopover from "../AIPopover";

interface MessageInputProps {
  setMessages: React.Dispatch<React.SetStateAction<any[]>>;
  selectedChat: any;
  disabled?: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ setMessages, selectedChat, disabled }) => {
  const [textMessage, setTextMessage] = useState("");
  const { setChats } = ChatData();
  const { isAuth } = UserData();

  const inputRef = useRef<HTMLInputElement>(null);

  const handleMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!textMessage.trim()) {
      return;
    }
    try {
      const { data: apiResponse } = await axios.post("/api/messages", {
        message: textMessage,
        recieverId: selectedChat.users[0]._id,
      });
      setMessages((prevMessages) => [...prevMessages, apiResponse.data]);
      setTextMessage("");
      setChats((prevChats: any[]) => {
        const updatedChatList = prevChats.map((chat) => {
          if (chat._id === selectedChat._id) {
            return {
              ...chat,
              latestMessage: {
                text: apiResponse.data.text || apiResponse.data.message,
                sender: apiResponse.data.sender,
              },
            };
          }
          return chat;
        });
        return updatedChatList;
      });
    } catch (error: any) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to send message");
    }
  };

  return (
    <div className="w-full p-2 border-t bg-white dark:bg-gray-900 sticky bottom-0 left-0 right-0 z-30" style={{paddingBottom: 'env(safe-area-inset-bottom, 0px)'}}>
      <form onSubmit={handleMessage} className="flex items-center gap-2 relative">
        <div className="relative flex-1 min-h-[48px]">
          <input
            ref={inputRef}
            type="text"
            placeholder={disabled ? "Select a chat to start messaging" : "Type a message"}
            value={textMessage}
            onChange={(e) => setTextMessage(e.target.value)}
            className="w-full max-w-full p-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 pl-12"
            required={!disabled}
            style={{WebkitAppearance: 'none'}}
            disabled={disabled}
          />
          {isAuth && !disabled && (
            <AIPopover
              inputValue={textMessage}
              setInputValue={setTextMessage}
              inputRef={inputRef}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-50"
              position="top"
            />
          )}
        </div>
        <button
          type="submit"
          className={`p-2 rounded-full transition-colors duration-300 ${disabled ? 'bg-gray-300 text-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
          disabled={disabled}
        >
          <BsSend className="text-xl" />
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
