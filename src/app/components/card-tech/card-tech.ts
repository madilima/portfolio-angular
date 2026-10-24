import { Component, input } from '@angular/core';
import { Tech } from '../../model/tech.model';

@Component({
  imports: [],
  selector: 'app-card-tech',
  styleUrl: './card-tech.css',
  templateUrl: './card-tech.html',
})
export class CardTech {
  tech = input.required<Tech>();
}
