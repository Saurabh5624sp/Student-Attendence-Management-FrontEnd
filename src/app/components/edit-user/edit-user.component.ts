import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent implements OnInit {


  username:string=''
  editUser:any=null


constructor(private rotes: ActivatedRoute,private service :UserService,private roter:Router){}


  ngOnInit(): void {


   this.username= this.username=this.rotes.snapshot.paramMap.get('username') ??''

   // alert(this.username);

this.getUserByUsername()
  }

  getUserByUsername(){

this.service.getUserByUsername(this.username).subscribe(result=>{

  //console.log(result);

  this.editUser=result

  this.user.patchValue({
    username:this.editUser.username ||'',
    password: this.editUser.password ||'',
     firstName:this.editUser.firstName ||'',
       lastName:this.editUser.lastName ||'',
         email:this.editUser.email ||'',
           role:this.editUser.role ||'',

  })

})

}



  user= new FormGroup({

    username:new FormControl('',[Validators.minLength(2),Validators.required]),
    password:new FormControl('',[Validators.minLength(2),Validators.required]),
    firstName:new FormControl('',[Validators.minLength(2),Validators.required]),
    lastName:new FormControl('',[Validators.minLength(2),Validators.required]),
    email:new FormControl('',[Validators.email,Validators.required]),
    role:new FormControl('',Validators.required)
  })


UpdateUser() {
  const updatedUser: User = {
    username: this.user.value.username ?? '',
    password: this.user.value.password ?? '',
    firstName: this.user.value.firstName ?? '',
    lastName: this.user.value.lastName ?? '',
    email: this.user.value.email ?? '',
    role: this.user.value.role ?? ''
  };

  this.service.updateUser(updatedUser).subscribe((result) => {
    if (result != null) {
      alert('Updated');
      this.roter.navigateByUrl('/all-user')
    } else {
      alert('Something went wrong');
    }
  });
}


}
