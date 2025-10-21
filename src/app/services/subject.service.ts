import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubjectService {

  constructor(private http:HttpClient) {

  }


  addSubject(subjectName:any):Observable<any>{

//http://localhost:8091/subject/add-subject
   return this.http.post('http://localhost:8091/subject/add-subject', subjectName);

  }


  //get all subjects
  getAllSubjects(): Observable<any>{

    return this.http.get('http://localhost:8091/subject/get-all-subjects')

  }

  //delete subject by id
  deleteSubjectById(id:number):Observable<any>{

//http://localhost:8091/subject/delete-subject/{id}
   return  this.http.delete(`http://localhost:8091/subject/delete-subject/${id}`,{responseType:'text' as 'text'})

  }

 
}
