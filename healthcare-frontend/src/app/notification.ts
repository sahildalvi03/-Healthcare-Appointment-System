import { Injectable } from '@angular/core';

export interface Notification {
  id: number;
  message: string;
  type: 'info' | 'warning' | 'success';
  date: string;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private notifications: Notification[] = [
    { id: 1, message: 'Appointment with Dr. Smith at 10:00 AM', type: 'info', date: '2023-10-10' },
    { id: 2, message: 'Lab results are ready', type: 'success', date: '2023-10-09' },
    { id: 3, message: 'Medication reminder: Take aspirin', type: 'warning', date: '2023-10-08' },
  ];

  getNotifications(): Notification[] {
    return this.notifications;
  }

  addNotification(notification: Omit<Notification, 'id'>): void {
    const newId = Math.max(...this.notifications.map(n => n.id)) + 1;
    this.notifications.push({ ...notification, id: newId });
  }

  markAsRead(id: number): void {
    const index = this.notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      // In a real app, you might set a 'read' flag
      this.notifications.splice(index, 1);
    }
  }

  deleteNotification(id: number): void {
    this.notifications = this.notifications.filter(n => n.id !== id);
  }
}
