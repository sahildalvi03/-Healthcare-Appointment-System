import { Injectable } from '@angular/core';

export interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
  lastVisit: string;
}

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private patients: Patient[] = [
    { id: 1, name: 'John Doe', age: 45, condition: 'Hypertension', lastVisit: '2023-10-01' },
    { id: 2, name: 'Jane Smith', age: 32, condition: 'Diabetes', lastVisit: '2023-09-15' },
    { id: 3, name: 'Bob Johnson', age: 58, condition: 'Arthritis', lastVisit: '2023-10-05' },
  ];

  getPatients(): Patient[] {
    return this.patients;
  }

  getPatient(id: number): Patient | undefined {
    return this.patients.find(p => p.id === id);
  }

  addPatient(patient: Omit<Patient, 'id'>): void {
    const newId = Math.max(...this.patients.map(p => p.id)) + 1;
    this.patients.push({ ...patient, id: newId });
  }

  updatePatient(id: number, updates: Partial<Patient>): void {
    const index = this.patients.findIndex(p => p.id === id);
    if (index !== -1) {
      this.patients[index] = { ...this.patients[index], ...updates };
    }
  }

  deletePatient(id: number): void {
    this.patients = this.patients.filter(p => p.id !== id);
  }
}
