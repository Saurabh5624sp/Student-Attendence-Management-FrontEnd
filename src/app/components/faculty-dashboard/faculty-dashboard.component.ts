import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-faculty-dashboard',
  templateUrl: './faculty-dashboard.component.html',
  styleUrls: ['./faculty-dashboard.component.css']
})
export class FacultyDashboardComponent {

   constructor(private router: Router) {}

  navigateTo(path: string) {
    this.router.navigate(['/faculty', path]);
  }

}
