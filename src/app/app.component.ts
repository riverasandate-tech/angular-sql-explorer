import { Component, OnInit } from '@angular/core';
import { DatabaseViewerComponent } from './database-viewer/database-viewer.component';
import { MatDialog } from '@angular/material/dialog';
import { ConnectionDialogComponent } from './component/connection-dialog.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [DatabaseViewerComponent]
})
export class AppComponent implements OnInit {
  title = 'angular-sql-explorer';

  constructor(private dialog: MatDialog) {}

  ngOnInit() {
    this.openConnectionDialog();
  }

  openConnectionDialog() {
    const dialogRef = this.dialog.open(ConnectionDialogComponent, {
      disableClose: true,
      width: '400px'
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (!result) {
        this.openConnectionDialog();
      }
    });
  }
}