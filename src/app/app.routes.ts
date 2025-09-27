import { Routes } from '@angular/router';
import { Login } from './login/login'
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Saldo } from './saldo/saldo';
import { NgModel } from '@angular/forms';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },

    {
        path: 'home',
        component: Home
    },

    {
        path: 'dashboard',
        component: Dashboard
    },
    {
        path: 'saldo',
        component: Saldo
    }

];
