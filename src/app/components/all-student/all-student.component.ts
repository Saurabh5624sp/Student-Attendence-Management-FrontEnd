import { Component } from '@angular/core';
import { Student } from 'src/app/models/student.model';
import { User } from 'src/app/models/user.model';
import { StudentService } from 'src/app/services/student.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-all-student',
  templateUrl: './all-student.component.html',
  styleUrls: ['./all-student.component.css']
})
export class AllStudentComponent {
  students:Student[]=[]

    constructor(private service:StudentService){}
    ngOnInit(): void {


      this.getAllStudents()
    }


    getAllStudents(){
    this.service.getAllStudents().subscribe(result=>{

      //console.log(result);

      //but result in the list /array of User type then we have to create the User Module that store data



      this.students=result


    })
    }

      deleteStudent(id: any){


        this.service.deleteStudentByID(id).subscribe(result=>{

          // if (result!=null) {
          //      alert('Deleted')
          //      this.getAllStudents()
          // } else {
          //        alert('somthing went wrong')
          // }

          alert(result)
        })

      }


}
