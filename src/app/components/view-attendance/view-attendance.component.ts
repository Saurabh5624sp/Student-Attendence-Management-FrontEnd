import { Component } from '@angular/core';
import { AttendanceService } from '../../services/attendance.service';
import { SubjectService } from 'src/app/services/subject.service';
import { UserService } from 'src/app/services/user.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
declare var bootstrap: any;

@Component({
  selector: 'app-view-attendance',
  templateUrl: './view-attendance.component.html',
  styleUrls: ['./view-attendance.component.css']
})
export class ViewAttendanceComponent {
  constructor(private attendanceService: AttendanceService,
    private subjectService: SubjectService,
    private userService: UserService) {}

   attendanceForm = new FormGroup({
    faculty: new FormControl('', Validators.required),
    subjectId: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required)
  });

  faculties: any[] = [];
  subjects: any[] = [];
   filteredAttendance: any[] = [];
  allAttendance: any[] = [];
  presentStudents: any[] = [];




  ngOnInit(): void {
    this.loadFaculties();
    this.loadSubjects();
  }

  loadFaculties() {
    this.userService.getAllFaculties().subscribe(data => {
      this.faculties = data;

     // console.log(data);

    });
  }

  loadSubjects() {
    this.subjectService.getAllSubjects().subscribe(data => {
      this.subjects = data;
    });
  }



   viewAttendance() {
    if (this.attendanceForm.valid) {
      const faculty = this.attendanceForm.value.faculty!;
      const subjectId = Number(this.attendanceForm.value.subjectId);
      const date = this.attendanceForm.value.date!;

      this.attendanceService.getAttendance(faculty, subjectId, date).subscribe(res => {
        this.presentStudents = res[0]?.students || [];



        const modal = new bootstrap.Modal(document.getElementById('studentModal'));
        modal.show();

        this.attendanceForm.reset();
      });
    } else {
      this.attendanceForm.markAllAsTouched();
    }
  }

showAllAttendance() {
    this.attendanceService.getAllAttendance().subscribe(res => {
      this.allAttendance = res;

      console.log(res);

    });
  }

}
