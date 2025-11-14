import { config } from "../../../project_config";
import { io, type Socket } from "socket.io-client";

let socket : Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    const token = localStorage.getItem("accessToken");

    socket = io(config.API_URL, {
      autoConnect: false,
      auth: {
        token,
      },
    });
  }
  return socket;
};

export const connectSocket = () => {
  const s = getSocket();
  if (!s.connected) s.connect();
};

export const disconnectSocket = () => {
    const s = getSocket();
    if(s.connected) s.disconnect();
}