import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginComponent } from '../components/login/login.component';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor( private http:HttpClient) { }



  login(loginRequest:any ):Observable<any>{

    // the post request take the 2 parameters as input 1.https url,object

    //http://localhost:8091/user/login-user
    return this.http.post('http://localhost:8091/user/login-user',loginRequest)

  }

  registerUser(user:any):Observable<any>{

    // // the post request take the 2 parameters as input 1.https url,object

return this.http.post('http://localhost:8091/user/register-user', user, { responseType: 'text' as 'json' });

  }

  getAllUser():Observable<any>{

    //
    return this.http.get('http://localhost:8091/user/get-all-user');
  }


  // delete user by username

  deleteUser(username:String): Observable<any>{

    //http://localhost:8091/user/delete-user-by-username?username=ram

  // ram is static but data is dynamic we need to concat them ``


 return  this.http.delete(`http://localhost:8091/user/delete-user-by-username?username=${username}`,{responseType:'text' as 'text'})

  }




  // get user by username

  getUserByUsername(username:String):Observable<any>{


    //http://localhost:8091/user/get-user-by-username/{username}
    return this.http.get(`http://localhost:8091/user/get-user-by-username/${username}`);

  }


  // update user

  updateUser(user:User):Observable<any>{

    //http://localhost:8091/user/update-user
    //http put request take 2 parameter as input 1.url,2.user
    return this.http.put('http://localhost:8091/user/update-user',user)
  }


  // get all faculties
  getAllFaculties():Observable<any>{


    return this.http.get('http://localhost:8091/user/get-all-faculty');
  }
}
