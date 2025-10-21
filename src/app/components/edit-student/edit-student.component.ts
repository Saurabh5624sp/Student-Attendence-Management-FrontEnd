import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from 'src/app/models/student.model';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-edit-student',
  templateUrl: './edit-student.component.html',
  styleUrls: ['./edit-student.component.css']
})
export class EditStudentComponent {
   id: any;
  editStudent:any;
  dataLoaded: boolean = false;




  constructor(
    private route: ActivatedRoute,
    private service: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
      console.log('Fetched route ID:', this.id); // Add this
    this.getStudentByID();
  }

  getStudentByID() {
    this.service.getStudentByID(this.id).subscribe((result) => {
      this.editStudent = result;

console.log(this.editStudent);

      this.student.patchValue({
        id: this.editStudent.id ||'',

         name:this.editStudent.name ||'',
        email:this.editStudent.email ||'',
      });

       this.dataLoaded = true;
    });
  }
    student = new FormGroup({
    id: new FormControl(''),
    name: new FormControl('' ),
    email: new FormControl('')
  });

  UpdateStudent() {
    if (this.student.valid) {
      const updatedStudent: Student = this.student.value as Student;

      this.service.UpdateStudent(updatedStudent)
      .subscribe((res) => {
        alert('Student updated successfully!');
        this.router.navigate(['/all-student']);
      }
      );
    }
  }



}
