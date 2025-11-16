import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-appointment-scheduler',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './appointment-scheduler.html',
  styleUrl: './appointment-scheduler.scss',
})
export class AppointmentSchedulerComponent {
  appointmentForm: FormGroup;

  doctors = ['Dr. Smith', 'Dr. Johnson', 'Dr. Lee'];

  todaysAppointments = [
    {
      time: '09:00 AM',
      patientName: 'John Doe',
      type: 'General Checkup'
    },
    {
      time: '10:30 AM',
      patientName: 'Jane Smith',
      type: 'Follow-up Consultation'
    },
    {
      time: '02:00 PM',
      patientName: 'Mike Johnson',
      type: 'Cardiology Review'
    }
  ];

  pendingAppointments = 5;
  completedAppointments = 12;

  upcomingAppointments = [
    {
      day: 'Mon',
      date: '4',
      patientName: 'Sarah Wilson',
      time: '11:00 AM'
    },
    {
      day: 'Tue',
      date: '5',
      patientName: 'Robert Brown',
      time: '09:30 AM'
    },
    {
      day: 'Wed',
      date: '6',
      patientName: 'Emily Davis',
      time: '03:00 PM'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.appointmentForm = this.fb.group({
      patientName: ['', Validators.required],
      doctor: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      reason: ['']
    });
  }

  onSubmit() {
    if (this.appointmentForm.valid) {
      console.log('Appointment booked:', this.appointmentForm.value);
      // Mock booking
      alert('Appointment booked successfully!');
    }
  }
}
