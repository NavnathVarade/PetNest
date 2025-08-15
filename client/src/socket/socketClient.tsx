import { io, Socket } from "socket.io-client";

type SocketEventHandler = (...args: any[]) => void;

export default class SocketClient {
  private socket: Socket | null = null;

  connect(): void {
    if (!this.socket || !this.socket.connected) {
      this.socket = io(import.meta.env.VITE_WEB_SOCKET_HOST, {
        withCredentials: true,
        transports: ["websocket"],
        reconnectionAttempts: 3,
        timeout: 5000,
      });
    }
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  emit(event: string, payload: any): void {
    if (!this.socket?.connected) {
      console.warn(`[SocketClient] Cannot emit "${event}" — socket not connected.`);
      return;
    }

    this.socket.emit(event, payload);
  }

  on(event: string, handler: SocketEventHandler): void {
    if (!this.socket) {
      console.warn(`[SocketClient] Cannot listen to "${event}" — socket not initialized.`);
      return;
    }

    this.socket.on(event, handler);
  }

  off(event: string, handler?: SocketEventHandler): void {
    if (!this.socket) return;

    if (handler) {
      this.socket.off(event, handler);
    } else {
      this.socket.removeAllListeners(event);
    }
  }

  isConnected(): boolean {
    return !!this.socket?.connected;
  }

  get id(): string | null {
    return this.socket?.id ?? null;
  }
}
