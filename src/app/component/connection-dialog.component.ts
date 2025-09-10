import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-connection-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './connection-dialog.component.html',
  styleUrls: ['./connection-dialog.component.scss']
})
export class ConnectionDialogComponent {
  user = '';
  password = '';
  server = '';
  database = '';
  loading = false;
  error = '';

  constructor(
    private dialogRef: MatDialogRef<ConnectionDialogComponent>,
    private http: HttpClient
  ) {}

  connect() {
    this.loading = true;
    this.error = '';
    this.http.post<any>('http://localhost:3000/api/connect', {
      user: this.user,
      password: this.password,
      server: this.server,
      database: this.database
    }).subscribe({
      next: (res) => {
        if (res.success) {
          this.dialogRef.close(true);
        } else {
          this.error = res.message || 'Error de conexión';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.error || 'Error de conexión';
        this.loading = false;
      }
    });
  }
}
