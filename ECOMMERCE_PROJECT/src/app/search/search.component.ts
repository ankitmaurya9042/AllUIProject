import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';
import { isEmpty } from 'rxjs';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {
  searchResult:undefined|product[];
 
//hum jo bhi search karte hai jese apple, banana etc vo URL me jake add ho jata hai us URL ke data ko get karne ke liye hame "ActivatedRoute" import karna hota hai
  constructor (private activatedRoute:ActivatedRoute,private product:ProductService ){}
//ab hum kis tarha se URL get kar sakte hai ngOnInit() me likhenge code
ngOnInit(){
  //get ke andar hum query likhe hai because hamne routing ke adar jo function banaya hai usme ssearch/query kar ke jo likha hai use hi same use karenge
  let query=this.activatedRoute.snapshot.paramMap.get("query");
  //ab hum check karenge ki hum jo search me likhte hai vo data console pe araha hai ki ni or turant hame search wale page pe le jayega
  console.log(query)
  // ab hu jayenge product.service.ts me vaha hum searchProduct() karke jo service hai use hum use karenge use karne se pahle hum 
  //service ko constractore ke andar import karenge
  query && this.product.searchProducts(query).subscribe((result)=>{
  console.log(result)
  //ab hum upar ek property define karenge "searchResult" ke name se 
  //ab hum searchResult ke andar result ka jo data hoga use dalenge
  this.searchResult=result;
  //ab data searchResult me ja chuka hai ab hum searchResult ko use karenge HTML me for dynamic ke liye
   
  })  
}

}
