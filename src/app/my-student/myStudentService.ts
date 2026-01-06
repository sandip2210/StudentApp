
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { MyStudent } from './my-student';
import { Student } from './Student';

@Injectable({
  providedIn: 'root' // This makes the service available application-wide
})
export class myStudentService {

  private saveapiUrl = 'http://localhost:9099/api/saveStudent'; // Replace with your Spring Boot endpoint
  private getapiUrl = 'http://localhost:9099/api/getStudent'; // Replace with your Spring Boot endpoint
  private updateapiUrl = 'http://localhost:9099/api/updateStudent'; // Replace with your Spring Boot endpoint
  private deleteapiUrl = 'http://localhost:9099/api/deleteStudent';

  constructor(private http: HttpClient) { }

  createPost(data: any): Observable<any> {
    return this.http.post(this.saveapiUrl, data);
  }
  getStudents(): Observable<Student[]> {
    console.log("getAllData method called");
    return this.http.get<Student[]>(this.getapiUrl);
  }
  updateStudentByRoll(roll: number, studentData: Student): Observable<any> {
    return this.http.put(`${this.updateapiUrl}/${roll}`, studentData, {
      responseType: 'text' as 'json'
    });

  }

  /*deleteStudentByRoll(roll: number, studentData: Student): Observable<any> {
    return this.http.put(`${this.deleteapiUrl}/${roll}`, studentData, {
      responseType: 'text' as 'json'
    });
  }*/

  deleteStudentByRoll(roll: number): Observable<any> {
  return this.http.delete(`http://localhost:9099/api/deleteStudent/${roll}`);
}


  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.getapiUrl); // Replace with your actual endpoint
  }





}
