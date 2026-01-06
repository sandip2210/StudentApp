import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-message-dialog',
  templateUrl: './message-dialog.html',
  styleUrl: './message-dialog.css'
})
export class MessageDialogComponent {
 constructor(
  public dialogRef: MatDialogRef<MessageDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public data: { title: string; message: string }
 ) {}

 onOkClick(): void {
  this.dialogRef.close();
 }
}


