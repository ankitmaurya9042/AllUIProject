import { Component, Input } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SellerService } from '../services/seller.service';
import { Router } from '@angular/router';
import { signUp} from 'data-type';
import { login } from '../data-type';

@Component({
  selector: 'app-seller-auth',
  templateUrl: './seller-auth.component.html',
  styleUrls: ['./seller-auth.component.css']
})
export class SellerAuthComponent {
  authError:string=" ";
  showLogin =false;
  constructor(private seller:SellerService, private router:Router){}
  
  ngOnInit():void{
 this.seller.reloadSeller()
  }
    
  signUp(data:signUp){
    console.log(data)
    this.seller.userSignup(data)
  }

  login(data:login){
    // this.authError=""; ka use karke hum correct email or password dalenge to likha hua error hat jayega
    this.authError="";
 this.seller.userlogin(data);
 this.seller.isLoginError.subscribe((isError)=>{
  if(isError){
this.authError="Email or Password is not currect"
  }
 })
  }

   
   openLogin(){
      this.showLogin=true;
   }

   openSignUp(){
    this.showLogin=false;
  }
   
}

