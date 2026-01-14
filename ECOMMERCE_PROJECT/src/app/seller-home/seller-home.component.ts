import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';
import { faTrash, faEdit} from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-seller-home',
  templateUrl: './seller-home.component.html',
  styleUrls: ['./seller-home.component.css']
})
export class SellerHomeComponent {
  //FontAwesome ko use katne ke liye import karwa ke property decleare karke use kar sakte hai
  deleteIcone=faTrash;
  editIcone=faEdit;
  
 //variable decleare karenge "productList" ke name se isme hum result ka data ko store karwayenge 
  productList:undefined| product[];
  //ye message print karane ke liye property decleare kiya hai
  productMessage:undefined|string;

  //service ke class ke name ko leke "ProductService" ko import karayenge
  constructor(private product:ProductService){}

  //ngOnInit() ke andar hi hame product ko call karna hai
  ngOnInit(){
this.refraceList();
  }

  deletProduct(id:number){
    console.log(id)
    //ab hum service me jake ek API banayenge deleteProduct ke name se usme URL dalenge 

    //service me URL pass karne ke bad ,ab hum service ko call karenge yaha niche
    this.product.deleteProduct(id).subscribe((result)=>{
      if(result){
        //yaha message ke liye ek variable create karunga upar
        this.productMessage="Product is delete"; //ise html ke upar desplay kar denge
        //jese hi product delete ho jaye use hi turant delete ho ke refrace ho jana chahiye iske liye hame "refraceList()"" ko yaha call karana hoga
        this.refraceList();

      }

    })
  setTimeout(()=>{
       this.productMessage=undefined
  },3000)
  }

  refraceList(){
    //ye code ko humne ngOnInit() ke andar hi hame product ko call kara rahethe but ab hum alag se function cretae karke ngOnInit() me call karwayenge
    this.product.productList().subscribe((result)=>{
      console.log(result);
      //productList variable me data ko dalenge jo result se ayega 
      this.productList=result;  //yaha ek error show karega jo batayega ki result or product ka typ match ni ho raha hai tab hame service me jake get ke age <product[]> define karna hai
  })
  }
}
