import { Component, OnInit } from '@angular/core';
import { SubjectService } from 'src/app/services/subject.service';

@Component({
  selector: 'app-all-subject',
  templateUrl: './all-subject.component.html',
  styleUrls: ['./all-subject.component.css']
})
export class AllSubjectComponent implements OnInit {

  constructor(private service:SubjectService){}

  subjects:any
ngOnInit(): void {

  this.getAllSubjects()
}


getAllSubjects(){


  this.service.getAllSubjects().subscribe(res=>{

    this.subjects=res
  })
}



deleteUser(id: number) {

  this.service.deleteSubjectById(id).subscribe(res=>{

    if (res!=null) {
      alert(res)

      this.getAllSubjects()

    } else {
       alert('something went wrong')
    }
  })




}

}
