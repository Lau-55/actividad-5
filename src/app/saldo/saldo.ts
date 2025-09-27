import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-saldo',
  imports: [MatTabsModule, CommonModule, MatIconModule],
  templateUrl: './saldo.html',
  styleUrl: './saldo.css'
})
export class Saldo {
  ingresos:number = 6000000
  gastos:number = 2000000

  get saldo(): number{
    return this.ingresos - this.gastos
  }

}
