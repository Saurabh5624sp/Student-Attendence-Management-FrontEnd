import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css']
})
export class AddUserComponent {

  constructor(private service: UserService){}

  user= new FormGroup({

    username:new FormControl('',[Validators.minLength(2),Validators.required]),
    password:new FormControl('',[Validators.minLength(2),Validators.required]),
    firstName:new FormControl('',[Validators.minLength(2),Validators.required]),
    lastName:new FormControl('',[Validators.minLength(2),Validators.required]),
      email:new FormControl('',[Validators.email,Validators.required]),
    role:new FormControl('',Validators.required)
  })

 registerUser() {
    if (this.user.valid) {
      // ✅ If form is valid, show alert and reset the form
      //alert('User registered successfully!');
      this.service.registerUser(this.user.value).subscribe(result=>{

    alert(result)
      })

      //console.log(this.user.value);

      // ✅ Reset the form after successful registration
      this.user.reset();
    } else {
      // ❌ If form is invalid, show validation errors
      // ✅ This will trigger error messages for all fields
      this.user.markAllAsTouched();
    }
  }

}
