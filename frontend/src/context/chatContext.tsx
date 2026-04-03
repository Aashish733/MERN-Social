import axios from "axios";
import { createContext, useContext, useState, ReactNode } from "react";
import toast from "react-hot-toast";

interface ChatContextType {
  chats: any[];
  setChats: React.Dispatch<React.SetStateAction<any[]>>;
  selectedChat: any;
  setSelectedChat: React.Dispatch<React.SetStateAction<any>>;
  createChat: (id: string) => Promise<void>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatContextProvider = ({ children }: { children: ReactNode }) => {
    const [chats, setChats] = useState<any[]>([]);
    const [selectedChat, setSelectedChat] = useState<any>(null);

    async function createChat(id: string) {
        try {
            await axios.post('/api/messages', {
                recieverId: id,
                message: "Hi`"
            })
        } catch (error: any) {
            toast.error(error.response.data.message);
        }
    }
    return <ChatContext.Provider value={{
        chats, setChats, selectedChat, setSelectedChat, createChat
    }}>{children}</ChatContext.Provider>
}

export const ChatData = () => {
  const context = useContext(ChatContext);
  if (!context) return {} as ChatContextType;
  return context;
};