import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { ForgotPasswordComponent } from './forgot-password/forgot-password';
import { DashboardComponent } from './dashboard/dashboard';
import { AppointmentSchedulerComponent } from './appointment-scheduler/appointment-scheduler';
import { VideoConsultationComponent } from './video-consultation/video-consultation';
import { PatientRecordsComponent } from './patient-records/patient-records';
import { NotificationsComponent } from './notifications/notifications';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/signup', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'appointments', component: AppointmentSchedulerComponent, canActivate: [AuthGuard] },
  { path: 'video', component: VideoConsultationComponent, canActivate: [AuthGuard] },
  { path: 'records', component: PatientRecordsComponent, canActivate: [AuthGuard] },
  { path: 'notifications', component: NotificationsComponent, canActivate: [AuthGuard] },
];
