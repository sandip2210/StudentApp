import { AfterViewInit, ChangeDetectorRef, Component, Inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { myStudentService } from './myStudentService';
import { Student } from './Student';
import { MessageDialogComponent } from './message-dialog/message-dialog';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-my-student',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatDialogModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './my-student.html',
  styleUrl: './my-student.css'
})
export class MyStudent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  registrationForm: FormGroup;
  dataSource!: MatTableDataSource<Student>;
  displayedColumns: string[] = ['roll', 'name', 'city'];

  constructor(
    private fb: FormBuilder,
    private createPost: myStudentService,
    @Inject(MatDialog) private dialog: MatDialog
  ) {
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      city: ['', Validators.required],
      roll: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.dataSource = new MatTableDataSource();
    this.getAllData();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  saveAllData() {
    if (this.registrationForm.valid) {
      this.createPost.createPost(this.registrationForm.value).subscribe(
        (response: any) => {
          this.openDialog('Success', 'Data saved successfully!');
          this.registrationForm.reset();
          this.getAllData();
        },
        (error: any) => {
          this.openDialog('Error', 'Please enter Valid Input.');
        }
      );
    }
  }

  getAllData() {
    this.createPost.getStudents().subscribe(data => {
      this.dataSource.data = data;
    });
  }

  updateData(): void {
    const studentData = this.registrationForm.value;

    if (!studentData.roll) {
      this.openDialog('Validation Error', 'Roll number is required to update.');
      return;
    }

    this.createPost.updateStudentByRoll(studentData.roll, studentData).subscribe(
      (response: any) => {
        this.openDialog('Success', 'Data updated successfully!');
        this.registrationForm.reset();
        this.getAllData();
      },
      (error: any) => {
        console.error("Update failed:", error);
        this.openDialog('Error', 'Failed to update data. Please check the input.');
      }
    );
  }

  deleteData(): void {
    const roll = this.registrationForm.get('roll')?.value;
    if (!roll) {
      this.openDialog('Validation Error', 'Roll number is required to delete.');
      return;
    }
    this.createPost.deleteStudentByRoll(roll).subscribe(
      (response: any) => {
        this.openDialog('Success', 'Data deleted successfully!');
        this.registrationForm.reset();
        this.getAllData();
      },
      (error: any) => {
        console.error("Delete failed:", error);
        this.openDialog('Error', 'Failed to delete data. Please check the input.');
      }
    );
  }

  openDialog(title: string, message: string): void {
    this.dialog.open(MessageDialogComponent, {
      data: { title, message }
    });
  }
}
