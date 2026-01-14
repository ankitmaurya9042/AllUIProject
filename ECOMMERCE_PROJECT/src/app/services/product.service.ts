import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { product } from '../data-type';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  cartData= new EventEmitter<product[] | []>();

  constructor(private http:HttpClient) { }


  addProduct(data:product){
    console.log("service called")
    return this.http.post("http://localhost:3000/products",data);
  }

productList(){
  return this.http.get<product[]>("http://localhost:3000/products")
}

deleteProduct(id:number){
 return this.http.delete(`http://localhost:3000/products/${id}`) // dynamic ke liye hum $ ka use karenge agar $ use kar rahe hai to URL ko (``)backtics me likhna hai
//ab hum seller-home.component.ts me jake is service ko call karwayenge
}

getProduct(id:string){
  //yaha hum get<product[]> is taraha se type ko define ni karenge because yaha hum singal data le rahe hai isliye hum "get<product>" likhenge
return this.http.get<product>(`http://localhost:3000/products/${id}`)
}
//data type hamne product define kiya hai ye product hamne interface se liye hai or variable bhi humne product name ka likha hai
updateProduct(product:product){
  return this.http.put<product>(`http://localhost:3000/products/${product.id}`,product)
}
//Make a Service function for call Selected product API: ye jo Api Bnan rahe hai ye home  page ke liye hai or yaha hum bahot sare data le rahe hai is liye hum [] list ka use karenge
popularProducts(){
  //home page pe 6 slider img hai usme se hamne jo img add karke list me rakha hai use dikhana hai to hame jitni limit pass karna hai kar saktehai
  //means hum jitn img slider pe dikhana chahte hai likha sakte hai "?_limit=4" likh ke 
  return this.http.get<product[]>("http://localhost:3000/products?_limit=5")
}
trendyProducts(){
  //yah hum 1 row me 4 img rakhe hai to hum 3row ko use karenge is liye hum limit 12 img ka rakhe hai  
  return this.http.get<product[]>("http://localhost:3000/products?_limit=12")

}
//yaha hum search ke liye ek function banayenge
searchProducts(query:string){
  //yaha hum query likhe hai means hum query ki jagah mobile ,pot,kuch bhi dale jo hamre list me add hai vo name search karega
  return this.http.get<product[]>(`http://localhost:3000/products?q=${query}`)
}

localAddToCart(data:product){
  let cartData =[];
  let localCart = localStorage.getItem("localCart");
  if(!localCart){
    localStorage.setItem("localCart", JSON.stringify([data]));
     //ab hum is function co call karenge product-details.component.ts ke andar
  }else{
    //yaha esle me code likhne ka matlab hum jitna chaye utna product addCart kara sakte hai
    cartData=JSON.parse(localCart);
    cartData.push(data)
    localStorage.setItem("localCart", JSON.stringify(cartData));
  }
 this.cartData.emit(cartData);
 //ab hum header.component.ts me jake subscribe karenge
}

removeItemFromCart(productId:number){
  let cartData = localStorage.getItem("localCart");
  if(cartData){
    //agar hamre pass cartData true hai tab hum remove kar sakte hai
    let items:product[]=JSON.parse(cartData);
    items =items.filter((item:product)=>productId! == item.id );
    //ab hame is call karna hoga product-details.component.ts wale file ke andar removeToCart(){} wale function me 
    
    localStorage.setItem("localCart", JSON.stringify(items));
    //but refrcae karne ke bad heder pe shoe kar raha hai kitna remove hoke bacha hai refrece na kare turant show kare iske liye code likhenge
    this.cartData.emit(items);//ab heder pe turant delete hoke show kare ga kitna bacha hai 
    //but abhi bhi remove karne ke bad remove to cart ka button change ni hua meand add to cart ka button ni dikhaya remove karne ke bad iske liye code likhenge
  //remove ka button hat jay iske liye hum product-details.component.ts me jayenge
  }
  }

}
