import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {


  todos:any=[
     {
      "id": 1,
      "todo": "Do something nice for someone you care about",
      "completed": false,
      "userId": 152
    },
    {
      "id": 2,
      "todo": "Memorize a poem",
      "completed": true,
      "userId": 13
    },
    {
      "id": 3,
      "todo": "Watch a classic movie",
      "completed": true,
      "userId": 68
    },
    {
      "id": 4,
      "todo": "Watch a documentary",
      "completed": false,
      "userId": 84
    },
    {
      "id": 5,
      "todo": "Invest in cryptocurrency",
      "completed": false,
      "userId": 163
    },
    {
      "id": 6,
      "todo": "Contribute code or a monetary donation to an open-source software project",
      "completed": false,
      "userId": 69
    }
  ]


  isStatus:boolean=true

  // dependency injection - constructor (access specifier var:classname)
    constructor(private route:Router){}

  //string interpolation(ts -> html)
  dataBinding:string = "Angular basic"
  version:Number=20

//property binding( html -> ts)
imgUrl:string="https://www.liblogo.com/img-logo/an271a55f-angular-logo-angular-logo-transparent-png-stickpng.png"


btnclick(){
  // alert("welcome")

  this.route.navigateByUrl('/login')


}


getDetails(event:any){
  console.log(event.target.value);
  
}

getName(name:any){
  console.log(name.value);
  
}





}
