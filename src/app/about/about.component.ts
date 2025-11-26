import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-about',
  imports: [FormsModule,CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
 
  password= ""

 hasletters() :boolean{
  console.log(/^[A-Za-z]+$/.test(this.password))
  return /[A-Za-z]/.test(this.password)
 }

 hasnumbers() : Boolean{
   console.log(/^[0-9]/.test(this.password))
  return /[0-9]/.test(this.password)
 }

 hasboth() : Boolean{
     console.log(/^[A-Za-z0-9]+$/.test(this.password))
  return /^[A-Za-z0-9]+$/.test(this.password)
 }
 
 hasspecial(): boolean{
       console.log(/[!@#$%^&*]/.test(this.password))
  return /[!@#$%^&*]/.test(this.password)
 }

 get strength(){
     if(this.hasletters() && this.hasnumbers() && this.hasspecial() ){
      return "strong"
    }
    if(this.hasletters() && this.hasnumbers()  && !this.hasspecial()){
      return "meduim"
    }
 
    if((this.hasletters() || this.hasnumbers()) && (!this.hasspecial() || this.hasspecial())){

      return "weak"
    }
  
      return ""
 }
}

