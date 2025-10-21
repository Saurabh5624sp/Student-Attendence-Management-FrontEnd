import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http: HttpClient) {}

  addStudent(student: any): Observable<any> {
    return this.http.post('http://localhost:8091/student/add-student', student);
  }

  getAllStudents(): Observable<any> {
    return this.http.get('http://localhost:8091/student/get-all-students');
  }

  getStudentByID(id: number): Observable<any> {
    return this.http.get(`http://localhost:8091/student/get-student-by-id/${id}`);
  }

  UpdateStudent(student: any): Observable<any> {
    return this.http.put('http://localhost:8091/student/update-student', student);
  }


  deleteStudentByID(id:any):Observable<any>{

    return this.http.delete(`http://localhost:8091/student/delete-student/${id}`)



  }
}
