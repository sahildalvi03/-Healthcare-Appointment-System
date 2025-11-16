import { Injectable } from '@angular/core';

export interface VideoCall {
  id: string;
  roomName: string;
  participants: string[];
  status: 'waiting' | 'active' | 'ended';
}

@Injectable({
  providedIn: 'root',
})
export class VideoService {
  private currentCall: VideoCall | null = null;

  startCall(roomName: string, participants: string[]): VideoCall {
    this.currentCall = {
      id: Math.random().toString(36).substr(2, 9),
      roomName,
      participants,
      status: 'active'
    };
    return this.currentCall;
  }

  endCall(): void {
    if (this.currentCall) {
      this.currentCall.status = 'ended';
      this.currentCall = null;
    }
  }

  getCurrentCall(): VideoCall | null {
    return this.currentCall;
  }

  // Mock Twilio integration
  connectToRoom(roomName: string): Promise<any> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ roomName, status: 'connected' });
      }, 1000);
    });
  }

  disconnectFromRoom(): void {
    // Mock disconnect
  }
}
