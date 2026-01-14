import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-seller-update-product',
  templateUrl: './seller-update-product.component.html',
  styleUrls: ['./seller-update-product.component.css']
})
export class SellerUpdateProductComponent {
  //by default undefine bhi hoga or interface me product banaye hai to product type ka bhi hoga means ya ye undefined type ka hoga ya product type ka hoga
  //singal product return karega isliye hum yaha product[] type ka ni likhenge only product likhenge
  productData:undefined| product
  //yaha hamne message ko define karne ke liye ek variable(property) creat karenge
  productMessage:undefined|string
  //yaha hum module import karwate hai "ActivatedRoute" name ka 
  constructor(private route:ActivatedRoute, private product:ProductService){}

  ngOnInit(){
    //yaha hum id get karwayenge jise hum jise id ko change kare uski id ka data show kare but yaha us id ka id show karega console pe
    //but jo id pe click kare us id ka data form par show kare iske liye ek service banayenge API ko call karane ke liye service ke andar "getProduct()" name ka function create karna hai
    let productId=this.route.snapshot.paramMap.get("id")
    console.log(productId)
    //productId jo hai ye bole ga ki null assign ni kiya hai iske liye hum null ko define karne ke liye productId ke sath &&  ka use kar ke define karna hai
    //agar null data ni hai to getProduct(productId) me jayega
    //ise hame console pe data mil jayega but form perefile ni hoga
    productId && this.product.getProduct(productId).subscribe((data)=>{
       console.log(data)
       //ab hum property define karenge upar "productData:undefined| product" ke name se 
       //ab hum property me data dalenhe niche code likhenge
       this.productData=data;  //yaha error bataye ga bolega ki ap service me jake type define karo kis type ka data araha hai getProduct(productId)
      
    })
  }
  //yaha jo data type hai vo product type ka hai jo hamne inderface me define kiya hai product
  edit(data:product){
    console.log(data);
    if(this.productData){
      data.id=this.productData.id;
    }
    //ab hum ye data ko API ke andar pass karenge
    this.product.updateProduct(data).subscribe((result)=>{
      console.log(result)
      //ab hum masage ke liye ek property defin karenge
      if(result){
        //ye product sms ko hame html par define karna hoga {{}} ke andar
        this.productMessage="Product has updated";
      
      }
    });
    setTimeout(()=>{
   this.productMessage=undefined
    },3000)
  }
}
