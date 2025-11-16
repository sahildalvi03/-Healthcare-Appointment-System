import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

export interface PatientRecord {
  id: number;
  name: string;
  age: number;
  condition: string;
  lastVisit: string;
}

@Component({
  selector: 'app-patient-records',
  imports: [MatTableModule, MatButtonModule, MatCardModule],
  templateUrl: './patient-records.html',
  styleUrl: './patient-records.scss',
})
export class PatientRecordsComponent {
  displayedColumns: string[] = ['id', 'name', 'age', 'condition', 'lastVisit', 'actions'];
  dataSource: PatientRecord[] = [
    { id: 1, name: 'John Doe', age: 45, condition: 'Hypertension', lastVisit: '2023-10-01' },
    { id: 2, name: 'Jane Smith', age: 32, condition: 'Diabetes', lastVisit: '2023-09-15' },
    { id: 3, name: 'Bob Johnson', age: 58, condition: 'Arthritis', lastVisit: '2023-10-05' },
  ];

  viewRecord(record: PatientRecord) {
    alert(`Viewing record for ${record.name}`);
  }

  editRecord(record: PatientRecord) {
    alert(`Editing record for ${record.name}`);
  }
}
