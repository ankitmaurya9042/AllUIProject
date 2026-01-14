import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { signUp } from 'data-type';
import { UserService } from '../services/user.service';
import { login } from '../data-type';

@Component({
  selector: 'app-user-auth',
  templateUrl: './user-auth.component.html',
  styleUrls: ['./user-auth.component.css']
})
export class UserAuthComponent {
  authError:string="";
  showLogin: boolean = true;
  constructor(private user: UserService) { }

  ngOnInit() {
    this.user.userAuthReload();
  }

  //hamne data-type ke andar sign-up ke adar ek interface banaya tha uska class ka name rakhenge 
  signUp(data: signUp) {
    console.log(data);
    //ab hum yaka ka data service me send karenge upar constractore me import kara ke service ko "userService" ke name se 
    this.user.userSignUp(data)
  }


  login(data: login) {
    console.log(data);
    this.user.userLogin(data)
    this.user.invalidUserAuth.subscribe((result)=>{
  console.log("apple",result);
  if(result){
//agar result true mil raha hai tab yaha hum error message print karenge iske liye propety upar decleare karenge autherror karke
  this.authError="Please enter valid user details";
  // ab hum ise ui/html me decleare karenge jise form ke upar ye error dikhaye
}
    })
  }

  openSignUp() {
    //showLogin ki property decleare karna padta hai pahle upar kiya hai use bad yaha hum openSignup(){} ke andar likhte hai 
  
    this.showLogin = false;
  }
  openLogin() {
    this.showLogin = true;
    //ab hame html wale page pe jake *ngIf ka use kar ke decleare karna hoga showLogin property ko is kahte hai 
  }
}
