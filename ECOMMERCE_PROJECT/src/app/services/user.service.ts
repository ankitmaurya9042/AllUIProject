import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { signUp } from 'data-type';
import { login } from '../data-type';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  invalidUserAuth=new EventEmitter<boolean>(false)
  constructor(private http:HttpClient, private router:Router) { }
//yaha hum jo data-type me interface banaye hai uska name signUp ko sue karenge because jo bhi data hoga vo data-ype se import karenge yaha pe

  userSignUp(user:signUp){
  console.log(user);
  //ab hum user-auth.component.ts me jake constractore me ek instance create karenge userService ke name se 

  // ab hum API ko call karenge means http ko uske pahle constractor me import karenge http ko iske bad niche call karenge
  this.http.post("http://localhost:3000/users",user,{observe:"response"}).subscribe((result)=>{
    //console pe ckeck karna hai ki hrrpRecponse kar ke data aya ki ni 
    console.log(result);
    //agar data agay to hu if condition lagayenge
    if(result){
      //agar result agaya to hame local storege ke andar store kara ke hum fir redirect karwayenge use pahle hame constractore me impor karna hoga routing ko
      localStorage.setItem("user",JSON.stringify(result.body));
      this.router.navigate(["home"])
    }  
  })
  }

  userLogin(data:login){
    this.http.get<signUp[]>(`http://localhost:3000/users?email=${data.email}&password=${data.password}`,{observe:"response"}).subscribe((result)=>{
      console.log(result);
      if(result && result.body?.length){  //&&result.body.length ko use karenge to login faild araha hai 
        console.log(result)
        this.invalidUserAuth.emit(false)
        localStorage.setItem("user",JSON.stringify(result.body[0])) //body jo hai vo null bhi hosakta hai
        this.router.navigate(["home"] );
      }else{
        //agar hamar email or password match ni kar raha hai tab yaha hum ek error show karwayenge form pe iske liye hame ek error ki object upar decleare karna hoga
        this.invalidUserAuth.emit(true);
 //ab hum ise get karne ki kosis karenge user-auth.component.ts file me login function ke andar
      }
  })
}
  //ye function hum service me is liye banaye hai ki bar bar use kar sake 
  userAuthReload(){
    if(localStorage.getItem("user"))
    this.router.navigate(["home"])
    //ab hume user-auth.component.ts me jake ngOnInit(){} ke andar call karenge  
  }

}
