import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SellerAuthComponent } from './seller-auth/seller-auth.component';
import { SellerHomeComponent } from './seller-home/seller-home.component';
import { AuthGuard } from './auth.guard';
import { LoginComponent } from './seller-auth/login/login.component';
import { SellerAddProductComponent } from './seller-add-product/seller-add-product.component';
import { SellerUpdateProductComponent } from './seller-update-product/seller-update-product.component';
import { SearchComponent } from './search/search.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { UserAuthComponent } from './user-auth/user-auth.component';

const routes: Routes = [
  // we can create object with {}
  { path:"login " , component:LoginComponent},
  { path:"home" , component:HomeComponent},
  {path:"seller-auth",component:SellerAuthComponent},
  {path:"seller-home",component:SellerHomeComponent, canActivate:[AuthGuard]},//canActivate:[AuthGuard] use karne ka means bina login kiye hum page ko open ni kar sakte 
  {path:"seller-add-product",component:SellerAddProductComponent,canActivate:[AuthGuard]},
  {path:"seller-update-product/:id",component:SellerUpdateProductComponent,canActivate:[AuthGuard]},
  //yaha hum kuch bhi search kare to yaha aye iske liye hum "search/:query" likhenge jise search ke alawa hum jo nmae se search kare vo dikhe
  {path:"search/:query",component:SearchComponent},
  //me chagta hu jab hum koi chij search kare or up product search peage pe ajaye or hum us image ya us product pe click kare tab hamar page open ho product-details 
  //iske bad humsearch wale html me jayenge
  {path:"productDetails/:productId",component:ProductDetailsComponent},
  {path:"user-auth",component:UserAuthComponent},
  
   //{ path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], 
  exports: [RouterModule]
})
export class AppRoutingModule { }
