import { HttpClient } from '@angular/common/http';
import {  EventEmitter, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { signUp } from 'data-type';
import { BehaviorSubject, observeOn } from 'rxjs';
import { login } from '../data-type';

@Injectable({
  providedIn: 'root'
})
export class SellerService {
 isSellerLoggedIn=new BehaviorSubject<boolean>(false);
 isLoginError=new EventEmitter<boolean>(false);
 
  constructor(private http:HttpClient, private router:Router) { }
    userSignup(data:signUp){
       this.http.post("http://localhost:3000/seller",data,{observe:"response"}).subscribe((result)=>{
        this.isSellerLoggedIn.next(true);
        localStorage.setItem("seller",JSON.stringify(result.body))
        this.router.navigate(["seller-home"], );
      });
    }
    reloadSeller(){
      if(localStorage.getItem("seller")){
        this.isSellerLoggedIn.next(true);
        this.router.navigate(["seller-auth"], );
      }
    }
 
    userlogin(data:login){
      console.log(data);
      //api call code will be there
      //yaga dayn rahe hame servar ka url (`http://localhost:3000/seller?email=${data.email}&password=${data.password}`) is symbpl ke andar hi likhna hota hai
this.http.get(`http://localhost:3000/seller?email=${data.email}&password=${data.password}`,{observe:"response"}).subscribe((result:any)=>{
      console.log(result);
      if(result && result.body && result.body.length){  //&&result.body.length ko use karenge to login faild araha hai 
        console.log("user logged in ")
        localStorage.setItem("seller",JSON.stringify(result.body)) 
        this.router.navigate(["seller-home"] );
      }else{
      console.log("login failed")
      this.isLoginError.emit(true)
      }
      })
    }


}
