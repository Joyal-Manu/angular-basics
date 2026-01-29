import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email:string="";
  password:string="";

  user:any={};

  login(){
     
    const data= sessionStorage.getItem('userDetails')
    if(data){
      const userDetails=JSON.parse(data)
      alert("welcome "+ userDetails.email)
    }
    else{
      alert("please register first")
    }
  }
}