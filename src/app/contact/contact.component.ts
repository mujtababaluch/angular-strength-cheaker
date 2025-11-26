import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

   result: number = 0

  calulcate(num1:string ,num2:string, operator:string ){
    const n1:number = Number(num1);
    const n2:number = Number(num2);

    switch(operator){

      case "add":
        this.result = n1 +n2;
        break;
      case "subtract":
        this.result = n1 - n2;
        break;
      case "multiply":
        this.result = n1 * n2;
        break;  
      case "divide":
        this.result = n1 / n2;
        break;   
      default:
        alert("Please select a proper Operator")    

    }
  }
}
