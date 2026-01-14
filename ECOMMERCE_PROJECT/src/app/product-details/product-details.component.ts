import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
//yaha hum html ke liye property decleare karenge ,ysha single product ayega is liye hum yaha arrey[] ka use ni karenge
productData:undefined|product;

productQuantity:number=1; 

removeCart=false;

  constructor(private activatedRoute: ActivatedRoute, private product:ProductService){}

  ngOnInit(){
    //yaha hum route me productId declear kiya hai to hume bhi productId se hi key get karna hoga
    let productId= this.activatedRoute.snapshot.paramMap.get("productId");
    //ab hame dekhen ge hame productId me kya mil raha hai, jab hum photo pe cleck kare uski id console pe milegi 
    console.log(productId);
    //ab hum is productId se hum API ko call karenge service me jake alreday bana hai getProduct() ke name se jisme id pass kiya hai
    
    //ab hum API ka use karke data ko get karwayenge ,console pe jake dekhen ge data mil raha hai to hum is reult ko print karwayenge html pe
    productId && this.product.getProduct(productId).subscribe((result)=>{
      console.log(result);
      //html pe print karne ke liye hume ek property decleare karna hoga upar
      this.productData=result;// ab hum productData ko html pe decleare karenge


      let cartData=localStorage.getItem("localCart")
      if(productId && cartData){
        let items= JSON.parse(cartData);
        items = items.filter((item:product)=>productId == item.id.toString())
        if(items.length){
          this.removeCart=true;
          //agar data hai tab hame remove ka button dikhana hai iske liye hame html me jake define karna hoga
        }else{
          //agar hamre pass kuch bhi item ni hai tab hum ise false karenge
          this.removeCart=false;
          
        }
      }
    })
  }


  handleQuantity(value:string){
    //upar ek property create karenge productQuantity ke nam se 
    if(this.productQuantity<50 && value ==='plus'){
     // this.productQuantity+=1 ise ab hum simplify karenge is lin ko iche
     this.productQuantity =this.productQuantity+1
    }else if(this.productQuantity>1 && value ==='min'){
 // this.productQuantity-=1 ise ab hum simplify karenge is lin ko iche
 this.productQuantity =this.productQuantity-1
    }
  }

  AddToCart(){
    //agar hamre pass productData hai 
    if(this.productData){
      this.productData.quantity=this.productQuantity;//ab quantity ka error ko dur karne ke liye hame data-type.ts ke andar jake product interface me quantity define karna hoga 
      if(localStorage.getItem("user")){
     
      //yaha hame service ko call karna hai iske liye hame product.service.ts me jake service create karna hoga localAddCart() ke name set ke name se 
     this.product.localAddToCart(this.productData);
     //ab hamra data localStorag me dikhega means console ke Application me  localcart kare dikhega

     //ab hum jese hi add to cart pe click karenge turant change ho ke remove to cart dikhega niche ke code ko true karne se 
     this.removeCart=true;
    }
    }
  }

  removeToCart(productId:number){
    //product.service.ts me jake remove name ka function create karna hoga or use call karenge niche
    this.product.removeItemFromCart(productId)
    //remove karne ke bad remove to cart hat ke add to cart ana chahiye iske liye hame false krna hoga
    this.removeCart=false;
    }
  }

