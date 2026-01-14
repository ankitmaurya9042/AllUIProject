import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { SellerService } from './services/seller.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private sellerService:SellerService){}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      if(localStorage.getItem("seller")){
        return true;
      }
    return this.sellerService.isSellerLoggedIn;
    // yaha per logic lagayenge kis case me hum ise age jane dena hai or kis case me ise age ni jane dena hai  "canActive:[AuthGuard]" function name ko hum app.routing.module.ts me jake use karenge
  }
  
}
