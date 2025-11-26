import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  title:string = "Counter App"

  count:number = 0;


  increment(){
    this.count++;
  }
   decrement(){
    this.count--;
  }

  reset(){
    this.count = 0
  }



}
