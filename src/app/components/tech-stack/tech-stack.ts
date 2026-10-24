import { Component } from '@angular/core';
import { CardTech } from '../card-tech/card-tech';

@Component({
  imports: [CardTech],
  selector: 'app-tech-stack',
  styleUrl: './tech-stack.css',
  templateUrl: './tech-stack.html',
})
export class TechStack {}
