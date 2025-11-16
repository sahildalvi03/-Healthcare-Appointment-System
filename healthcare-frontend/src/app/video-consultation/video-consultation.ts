import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

declare var Twilio: any;

@Component({
  selector: 'app-video-consultation',
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSlideToggleModule
  ],
  templateUrl: './video-consultation.html',
  styleUrl: './video-consultation.scss',
})
export class VideoConsultationComponent implements OnInit, OnDestroy {
  @ViewChild('localVideo', { static: false }) localVideoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('remoteVideo', { static: false }) remoteVideoElement!: ElementRef<HTMLVideoElement>;

  room: any;
  localVideo: any;
  remoteVideo: any;

  // Call state
  isCallActive = false;
  isConnecting = false;
  callDuration = '00:00';
  callStartTime: Date | null = null;
  callTimer: any;

  // Media controls
  isMuted = false;
  isVideoEnabled = true;
  isScreenSharing = false;
  isHDQuality = false;

  // Connection quality
  connectionQuality = 'wifi';

  // Current patient
  currentPatient = {
    id: 'P001',
    name: 'John Doe',
    condition: 'Hypertension Follow-up'
  };

  // Recent calls
  recentCalls = [
    {
      patientName: 'John Doe',
      date: 'Nov 1, 2024',
      duration: '15:30'
    },
    {
      patientName: 'Jane Smith',
      date: 'Oct 28, 2024',
      duration: '12:45'
    },
    {
      patientName: 'Mike Johnson',
      date: 'Oct 25, 2024',
      duration: '20:10'
    }
  ];

  ngOnInit() {
    // Mock Twilio integration - in real app, get token from backend
    console.log('Video consultation initialized');
  }

  ngOnDestroy() {
    if (this.room) {
      this.room.disconnect();
    }
    if (this.callTimer) {
      clearInterval(this.callTimer);
    }
  }

  startCall() {
    this.isConnecting = true;
    // Mock start call
    setTimeout(() => {
      this.isConnecting = false;
      this.isCallActive = true;
      this.callStartTime = new Date();
      this.startCallTimer();
      console.log('Video call started');
    }, 2000);
  }

  endCall() {
    if (this.room) {
      this.room.disconnect();
    }
    this.isCallActive = false;
    this.isConnecting = false;
    this.callDuration = '00:00';
    if (this.callTimer) {
      clearInterval(this.callTimer);
    }
    console.log('Call ended');
  }

  private startCallTimer() {
    this.callTimer = setInterval(() => {
      if (this.callStartTime) {
        const now = new Date();
        const diff = now.getTime() - this.callStartTime.getTime();
        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        this.callDuration = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      }
    }, 1000);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    // In real implementation, toggle audio track
    console.log('Microphone toggled:', this.isMuted ? 'muted' : 'unmuted');
  }

  toggleVideo() {
    this.isVideoEnabled = !this.isVideoEnabled;
    // In real implementation, toggle video track
    console.log('Video toggled:', this.isVideoEnabled ? 'enabled' : 'disabled');
  }

  toggleScreenShare() {
    this.isScreenSharing = !this.isScreenSharing;
    // In real implementation, toggle screen sharing
    console.log('Screen sharing toggled:', this.isScreenSharing ? 'enabled' : 'disabled');
  }

  toggleFullscreen() {
    // In real implementation, toggle fullscreen
    console.log('Fullscreen toggled');
  }

  async shareScreen() {
    try {
      // Request screen sharing permission
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });

      // In a real Twilio implementation, you would replace the video track
      // For now, we'll just show the screen in the local video element
      if (this.localVideoElement) {
        this.localVideoElement.nativeElement.srcObject = screenStream;
      }

      this.isScreenSharing = true;
      console.log('Screen sharing started');

      // Handle when user stops sharing
      screenStream.getVideoTracks()[0].addEventListener('ended', () => {
        this.stopScreenShare();
      });

    } catch (error) {
      console.error('Error sharing screen:', error);
      alert('Screen sharing failed. Please check permissions.');
    }
  }

  stopScreenShare() {
    this.isScreenSharing = false;
    // In real implementation, switch back to camera
    console.log('Screen sharing stopped');
  }

  takeNotes() {
    // Mock notes
    alert('Take notes feature (Integration needed)');
  }

  recordCall() {
    // Mock recording
    alert('Call recording feature (Twilio integration needed)');
  }

  sendPrescription() {
    // Mock prescription
    alert('Send prescription feature (Integration needed)');
  }
}
