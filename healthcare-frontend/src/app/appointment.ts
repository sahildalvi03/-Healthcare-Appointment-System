import { Injectable } from '@angular/core';

export interface Appointment {
  id: number;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  private appointments: Appointment[] = [
    { id: 1, patientName: 'John Doe', doctorName: 'Dr. Smith', date: '2023-10-15', time: '10:00', status: 'scheduled' },
    { id: 2, patientName: 'Jane Smith', doctorName: 'Dr. Johnson', date: '2023-10-16', time: '14:00', status: 'scheduled' },
  ];

  getAppointments(): Appointment[] {
    return this.appointments;
  }

  addAppointment(appointment: Omit<Appointment, 'id'>): void {
    const newId = Math.max(...this.appointments.map(a => a.id)) + 1;
    this.appointments.push({ ...appointment, id: newId });
  }

  updateAppointment(id: number, updates: Partial<Appointment>): void {
    const index = this.appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      this.appointments[index] = { ...this.appointments[index], ...updates };
    }
  }

  deleteAppointment(id: number): void {
    this.appointments = this.appointments.filter(a => a.id !== id);
  }
}
