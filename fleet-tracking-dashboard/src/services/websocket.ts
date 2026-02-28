import { Vehicle } from '../types/vehicle';

type WebSocketCallback = (data: Vehicle | Vehicle[]) => void;
type WebSocketErrorCallback = (error: Event) => void;
type WebSocketCloseCallback = () => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string = 'wss://case-study-26cf.onrender.com';
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 5;
  private reconnectDelay: number = 3000;
  private messageCallback: WebSocketCallback | null = null;
  private errorCallback: WebSocketErrorCallback | null = null;
  private closeCallback: WebSocketCloseCallback | null = null;

  connect(
    messageCallback: WebSocketCallback,
    errorCallback?: WebSocketErrorCallback,
    closeCallback?: WebSocketCloseCallback
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.messageCallback = messageCallback;
        if (errorCallback) this.errorCallback = errorCallback;
        if (closeCallback) this.closeCallback = closeCallback;

        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
          console.log('WebSocket connected');
          this.reconnectAttempts = 0;
          resolve();
        };

        this.ws.onmessage = (event: MessageEvent) => {
          try {
            const data = JSON.parse(event.data);
            if (this.messageCallback) {
              this.messageCallback(data);
            }
          } catch (e) {
            console.error('Error parsing WebSocket message:', e);
          }
        };

        this.ws.onerror = (error: Event) => {
          console.error('WebSocket error:', error);
          if (this.errorCallback) {
            this.errorCallback(error);
          }
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('WebSocket closed');
          if (this.closeCallback) {
            this.closeCallback();
          }
          this.attemptReconnect();
        };
      } catch (error) {
        console.error('WebSocket connection error:', error);
        reject(error);
      }
    });
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(
        `Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`
      );

      setTimeout(() => {
        this.connect(
          this.messageCallback!,
          this.errorCallback || undefined,
          this.closeCallback || undefined
        )
          .then(() => {
            console.log('Reconnected to WebSocket');
          })
          .catch((error) => {
            console.error('Reconnection failed:', error);
          });
      }, this.reconnectDelay);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  send(data: any): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.warn('WebSocket is not connected');
    }
  }

  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }
}

const webSocketService = new WebSocketService();
export default webSocketService;
