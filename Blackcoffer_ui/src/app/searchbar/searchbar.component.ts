import { Component,  } from '@angular/core';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.component.html',
  styleUrls: ['./searchbar.component.css']
})
export class SearchbarComponent {
 
  searchDataText: any; //Property define
  items: any[] = []; // Initialize items as an empty array
  

}
