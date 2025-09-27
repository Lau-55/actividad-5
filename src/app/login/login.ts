import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  user: string;
  password: string;
  showUser: boolean = false;
  showPassword: boolean = false;

  constructor(
    public router : Router){
    this.user = '';
    this.password = '';
  }

  login() {
    if(!this.user){ 
      this.showUser=true
    } else {
      this.showUser=false
    }
    if(!this.password){ 
      this.showPassword=true
    } else {
      this.showPassword=false
    }

    if (this.user == 'ltmayorga405@gmail.com' && this.password == '12345678') {
      this.router.navigateByUrl('/dashboard')
    } else {
      alert('Datos inavlidos')
    }
  }

}
