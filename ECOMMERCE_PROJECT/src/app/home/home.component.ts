import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
   //ab hum popularProducts ka property declear karenge upar
   popularProducts:undefined|product[]//isme koi data to hai ni to hum ngOnInit() me jake pass karenge data is property me
   //yaha hum ek property decleare karenge "trendyProducts" name se 
   trendyProducts: undefined|product[];

// service me function create karne ke bad, first hum service ko import karenge constractor me
  constructor(private product:ProductService){}
//ab hum service ko use karenge koi ek function create kar ke or hum ngONInit() ke andar bhi use kar sakte hai
ngOnInit(){
  this.product.popularProducts().subscribe((data)=>{
    //console pe jake dekh sakte hai home ke andar data agaya hai jo hamne add kiya hai vo data
    //ab hum popularProducts ka property declear karenge upar
    console.log(data);
    //ab hum popularProducts property me data pass karenge uske bad hum html me jake uplod karenge *ngIf ke sath
    this.popularProducts=data;

  })
  this.product.trendyProducts().subscribe((data)=>{
    //ab hume trendyProduct use karna hai html me for dynamic ke liye
    this.trendyProducts=data;
  })
}

}
