import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { ConnectionDialogComponent } from './component/connection-dialog.component';
import { QueryResultDialogComponent } from './component/query-result-dialog.component';
import { DatabaseViewerComponent } from './database-viewer/database-viewer.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    // No declarar componentes standalone
  ],
  imports: [
    BrowserModule,
    CommonModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatIconModule,
    MatCheckboxModule,
    MatToolbarModule,
    MatButtonModule,
    DragDropModule,
    FormsModule,
    HttpClientModule,
    AppComponent,
    ConnectionDialogComponent,
    QueryResultDialogComponent,
    DatabaseViewerComponent
  ],
  providers: [],
  // bootstrap eliminado: la app usa bootstrapApplication en main.ts
})
export class AppModule { }
