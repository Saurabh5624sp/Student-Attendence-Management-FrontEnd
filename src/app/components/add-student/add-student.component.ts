import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {
  studentForm: FormGroup;

  constructor(private fb: FormBuilder,private service:StudentService) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get name() {
    return this.studentForm.get('name')!;
  }

  get email() {
    return this.studentForm.get('email')!;
  }

  onSubmit() {
    if (this.studentForm.valid) {
      console.log('Student Data:', this.studentForm.value);

      this.service.addStudent(this.studentForm.value).subscribe(res=>{
         alert("Student added successfully!");
        console.log(res);

      })
      this.studentForm.reset();
    }
  }

}
