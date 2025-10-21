import { Component } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

// create the object of user service and Router

constructor(private service:UserService ,private router:Router){}
  loginRequest={

    username:'',
    password:''
  }

  login(){

     // data ts kade aalay he check karnyasathi
    //console.log(this.loginRequest.username );


    // to call the login() mwthod of userservice

    this.service.login(this.loginRequest).subscribe(response=>{


      if (response!=null) {

        // alert('Login sussesful')
          localStorage.setItem('user', response.username)
        if (response.role==='admin') {
          // admin dashboard
          //console.log('Admin Dashboard');

          this.router.navigateByUrl('/admin-dashboard')



        } else {
           // faculty dashboard
          //console.log('Faculty Dashboard');
           this.router.navigateByUrl('/faculty-dashboard')
        }

      } else {

        alert('Login failed')

      }


    })






  }

}
