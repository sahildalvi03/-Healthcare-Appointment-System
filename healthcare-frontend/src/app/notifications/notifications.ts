import { Component } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

export interface Notification {
  id: number;
  message: string;
  type: 'info' | 'warning' | 'success';
  date: string;
}

@Component({
  selector: 'app-notifications',
  imports: [MatListModule, MatIconModule, MatButtonModule, MatCardModule, CommonModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.scss',
})
export class NotificationsComponent {
  notifications: Notification[] = [
    { id: 1, message: 'Appointment with Dr. Smith at 10:00 AM', type: 'info', date: '2023-10-10' },
    { id: 2, message: 'Lab results are ready', type: 'success', date: '2023-10-09' },
    { id: 3, message: 'Medication reminder: Take aspirin', type: 'warning', date: '2023-10-08' },
  ];

  getIcon(type: string): string {
    switch (type) {
      case 'info': return 'info';
      case 'warning': return 'warning';
      case 'success': return 'check_circle';
      default: return 'notifications';
    }
  }

  markAsRead(notification: Notification) {
    alert(`Marked as read: ${notification.message}`);
  }

  deleteNotification(notification: Notification) {
    this.notifications = this.notifications.filter(n => n.id !== notification.id);
  }
}
