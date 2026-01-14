import { Component, Query } from '@angular/core';
import {  Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  
  //manuType se hum kya karenge?, hum condition lagayenge html page me 
  manuType:string="default";
  //ab hame koi login kare uska name show kare loin ke bad seller name ki jaga heder ke andar to hum variavle decleare kar ke condition use karenge 
  sellerName:string="";
  userName:string="";
searchResualt:undefined|product[];
  cartItem=0; // ab ise hu html wali page pe jake cart(0) hai use hata ke dynamic cart({{cartItem}}) karenge ab isme data localStorage se ayega isk liye hame niche get karwana hoga

  //first we will do inport router
 constructor(private route:Router, private product:ProductService){}

 //second, ab hum yaha route ko use karenge ngOnInit ke andar, agra rout me kuch bhi change hota hai to hame uski value mil jayegi, value kese milegi hame "subscrib"ke andar
 //subscribe karne ke bad hame koi na koi value mil jayega use hum console pe pint karenge 
 //jese ham koi page change karte hai to hame console pe value mil jayega ex:\seller-uth
 ngOnInit():void{
  this.route.events.subscribe((value:any)=>{
    console.log(value.url)
    if(value.url){
    console.log(value.url)
        if(localStorage.getItem("seller") && value.url.includes('seller')){
         console.log("in seller area")
        
         if(localStorage.getItem("seller")){
          let sellerStore=localStorage.getItem("seller");
          let sellerData=sellerStore && JSON.parse(sellerStore)[0];//[0] likhenge tabhi show karega heder me name show karega login kisne kiya hai
          this.sellerName=sellerData.name ;
          this.manuType="seller"
         }
        } else if(localStorage.getItem("user")){  // yaha hum check karenge ki usera ka data araha hai ki ni 
          let userStore=localStorage.getItem("user");
          let userData=userStore && JSON.parse(userStore);
          this.userName=userData.name ;
          this.manuType="user"
        }else{
          console.log("outside seller")
          this.manuType="default" 
        }
  }
  })
let cartData =localStorage.getItem("localCart")
if(cartData){
   this.cartItem= JSON.parse(cartData).length 
}
this.product.cartData.subscribe((items)=>{
  this.cartItem=items.length
})
 }
// for seller logout
logout(){ 
  //console par application ke andar hamar paswerd dikhta hai use hatane ke liye hum use kare hai removeItem
   localStorage.removeItem("seller")
  this.route.navigate(["home"] )
}
// for user logout
userLogout(){
  localStorage.removeItem("user")
  this.route.navigate(["/user-auth"] )
}

searchProduct(query:KeyboardEvent){
  //ab humcheck karenhe ki agar hamre query ke andar kuch data hai to vo console pe print kare jese hi hum search pe jo likhe use console pe printt kare
if(query){
  const element=query.target as HTMLInputElement;
  console.log(element.value);
  //ab hum is value ko API ke andar pass kar denge,iske liye hume pahle product wali jo service hai use constractor me import karwana hoga upar jake
// service ko import karne ke bad, ab hum api ko call karenge 
  this.product.searchProducts(element.value).subscribe((result)=>{
    console.log(result);
    //ab hume 5 hi leanth chahiye search kare to 5 hi data dikhe suggestion ke liye
    if(result.length>5){
    result.length=5
    }
    //hame to result milgaya ab hume ye result ko display krna hai to hame html me jana hoga iske liye hame pahle ek property banana hoga 
     //ye name ka property define karenge upar "searchResualt"
     this.searchResualt=result;
     //ab hum searchResualt ke data ko leke jayenhe html ke andar or button ke niche use karenge searchResualt ke data ko 
  })
}
}

hideSearch(){
  this.searchResualt=undefined
}

redirectToDetails(id:number){
  this.route.navigate(["productDetails/"+id] )
}

submitSearch(value:string){
  //console pe check karte hai ki hame value mil raha hai ki ni jo search karte hai input search ke andar
  console.log(value)
  //ab hum is value ko redirect karenge search wali page pe iske liye hame upar constractor me check karna hai ki hame import kara rakha hai ki ni "Router" ko
 //navigate ke sath hum ek array pass karenge or uske andar hum apna route pass karenge "search " name ka jo hai or dath me hi value bhi pass karenge
  this.route.navigate([`search/${value}`])
  //ab jo kam karna hai search wale component ke andar html me karna hai
}


}
