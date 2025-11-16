import { Component } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatBadgeModule,
    MatTooltipModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent {
  upcomingAppointments = [
    {
      time: '09:00',
      period: 'AM',
      patientName: 'John Doe',
      type: 'General Checkup'
    },
    {
      time: '10:30',
      period: 'AM',
      patientName: 'Jane Smith',
      type: 'Follow-up Consultation'
    },
    {
      time: '02:00',
      period: 'PM',
      patientName: 'Mike Johnson',
      type: 'Cardiology Review'
    }
  ];

  constructor(private router: Router) {}

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  logout() {
    this.router.navigate(['/login']);
  }

  newPatient() {
    // Navigate to patient records page where new patients can be added
    console.log('New Patient clicked');
    this.router.navigate(['/records']);
  }

  bookAppointment() {
    // Navigate to appointment scheduler
    console.log('Book Appointment clicked');
    this.router.navigate(['/appointments']);
  }

  startVideoCall() {
    // Navigate to video consultation
    console.log('Start Video Call clicked');
    this.router.navigate(['/video']);
  }

  viewRecords() {
    // Navigate to patient records
    console.log('View Records clicked');
    this.router.navigate(['/records']);
  }
}
