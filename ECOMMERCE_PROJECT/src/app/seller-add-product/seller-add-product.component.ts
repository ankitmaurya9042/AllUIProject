import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-seller-add-product',
  templateUrl: './seller-add-product.component.html',
  styleUrls: ['./seller-add-product.component.css']
})
export class SellerAddProductComponent {
  //variabl cretae karenge message ke liye
  addProductMessage:string|undefined

  // service class name hai "ProductService"
constructor(private product:ProductService){}

//yaha hum function ke andar "data:NgForm" na likh ke hum "data:product" likhenge jo humne interface me declear kiy hai
  submit(data:product){
    console.log(data)
    // ab hame jo upar service ko import karwaye usme hum data ko send karwayenge
    this.product.addProduct(data).subscribe((result)=>{
      console.log(result)
      //addProductMessage jo likhna hai condition de ke likho agar data agya tab successfully ka sms ana hai form ke upar
      if(result){
        this.addProductMessage="product is successfully added"
      }
      //or hum set time out bhi lagayenge jitna samy tak dikhana ho uske bad hat jaye message
      setTimeout(()=>this.addProductMessage=undefined,3000)

    })
    
  }

}
