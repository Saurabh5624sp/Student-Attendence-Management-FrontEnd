
import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';

import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-all-users',
  templateUrl: './all-users.component.html',
  styleUrls: ['./all-users.component.css']
})
export class AllUsersComponent implements OnInit{


  users:User[]=[]

  constructor(private service:UserService){}
  ngOnInit(): void {


    this.getAllUser()
  }


  getAllUser(){
  this.service.getAllUser().subscribe(result=>{

    //console.log(result);

    //but result in the list /array of User type then we have to create the User Module that store data



    this.users=result

  })
  }

    deleteUser(username: String){


      this.service.deleteUser(username).subscribe(result=>{

        if (result!=null) {
             alert('Deleted')
             this.getAllUser()
        } else {
               alert('somthing went wrong')
        }
      })

    }

}
