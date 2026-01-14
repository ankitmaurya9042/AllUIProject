import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navebar-filter',
  templateUrl: './navebar-filter.component.html',
  styleUrls: ['./navebar-filter.component.css']
})
export class NavebarFilterComponent implements OnInit {

  // Declare an Output decorator to emit event when button is clicked
  @Output() btnClicked = new EventEmitter<void>();

  // Inject the Router service into the component constructor
  constructor(private router: Router) { }

  // This method is executed when the component is initialized
  ngOnInit(): void {
    // Call the intensityClickBtn method to trigger the event emission
    this.intensityClickBtn();
  }

  // Function to emit the btnClicked event when the button is clicked
  intensityClickBtn() {
    this.btnClicked.emit(); // Emit the event when the button is clicked
  }
}
