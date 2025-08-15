import { createContext, useMemo, useContext, useEffect, useState } from "react";
import io from "socket.io-client";
import { server } from "./constants/config";

const SocketContext = createContext();

const getSocket = () => {
  const socket = useContext(SocketContext);
  if (!socket) {
    console.warn("Socket not ready yet");
    return null;
  }
  return socket;
};

const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Only create socket when the component mounts
    const newSocket = io(server, { withCredentials: true });
    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};

export { SocketProvider, getSocket };
