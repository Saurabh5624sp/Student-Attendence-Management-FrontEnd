import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SubjectService } from 'src/app/services/subject.service';

@Component({
  selector: 'app-add-subject',
  templateUrl: './add-subject.component.html',
  styleUrls: ['./add-subject.component.css']
})
export class AddSubjectComponent {

  constructor(private service: SubjectService){}

  subjectForm = new FormGroup({
    name: new FormControl('', Validators.required)
  });

  addSubject() {
  if (this.subjectForm.valid) {
    const subjectName = this.subjectForm.get('name')?.value;
    const subjectObj = { name: subjectName };

    this.service.addSubject(subjectObj).subscribe(res => {
      alert(`Subject added: ${res.name}`);
      this.subjectForm.reset();
    });
  } else {
    this.subjectForm.markAllAsTouched();
  }
}


  }


