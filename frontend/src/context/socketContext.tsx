import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { io, Socket } from "socket.io-client";
import { UserData } from "./userContext";

const Backend_URL = "https://mern-social-ikgl.onrender.com";

interface SocketContextType {
  socket: Socket | null;
  onlineUsers: string[];
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);


export const SocketContextProvider = ({ children }: { children: ReactNode }) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
    const { user } = UserData();

    useEffect(() => {
      if (!user?._id) return;

      // Prevent multiple socket connections
      if (socket) {
        socket.disconnect();
      }

      const newSocket = io(Backend_URL, {
        query: {
          userId: user._id,
        },
        transports: ['websocket', 'polling'],
        timeout: 20000,
      });

      setSocket(newSocket);

      newSocket.on("getOnlineUsers", (users: string[]) => {
        setOnlineUsers(users);
      });

      newSocket.on("connect", () => {
        console.log("Socket connected");
      });

      newSocket.on("disconnect", () => {
        console.log("Socket disconnected");
      });

      return () => {
        newSocket.disconnect();
      };
    }, [user?._id]);


    return <SocketContext.Provider value={{socket, onlineUsers}}>{children}</SocketContext.Provider>;
}

export const SocketData = () => {
  const context = useContext(SocketContext);
  if (!context) return {} as SocketContextType;
  return context;
};
