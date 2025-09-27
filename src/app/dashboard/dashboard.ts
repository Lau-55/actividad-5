import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {MatTabsModule} from '@angular/material/tabs';
import { Router } from '@angular/router';
import { Saldo } from '../saldo/saldo';
import { Home } from '../home/home';

@Component({
  selector: 'app-dashboard',
  imports: [MatTabsModule, CommonModule, MatIconModule, Saldo, Home],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit{
  timeout: any;

  direccion: Boolean = true;
  Direccionar(){
    this.direccion = false;

  }

  constructor(private router:Router) {}

  ngOnInit() {
    this.startTimer();
  
    window.addEventListener('mousemove', () => this.resetTimer());
    window.addEventListener('keydown', () => this.resetTimer());
    window.addEventListener('click', () => this.resetTimer());
  }

  startTimer(){
      this.timeout = setTimeout(() => {alert ('Tu sesion expiro')
        localStorage.setItem('inactive', 'true');
        this.router.navigate(['/login']);
      },180000);
      
    }
    resetTimer() {
      clearTimeout(this.timeout);
      this.startTimer();
    };
  }





