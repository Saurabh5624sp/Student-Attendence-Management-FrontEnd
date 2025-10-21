import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AttendanceService } from 'src/app/services/attendance.service';
import { SubjectService } from '../../services/subject.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-view-all-attendance',
  templateUrl: './view-all-attendance.component.html',
  styleUrls: ['./view-all-attendance.component.css']
})
export class ViewAllAttendanceComponent {

  allRecords: any[] = [];

  constructor(private service:AttendanceService){}

ngOnInit(): void {
  this.fetchAllAttendance();
}

fetchAllAttendance(): void {
  this.service.getAllAttendance().subscribe(
    res => {
      this.allRecords = res;
      console.log('All Attendance Records:', res);
    },
    err => {
      console.error('Error fetching all records:', err);
    }
  );
}

}
