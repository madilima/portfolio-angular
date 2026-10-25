import { Component } from '@angular/core';
import { Dragao } from '../../components/dragao/dragao';
import { Projetos } from '../../components/projetos/projetos';
import { Sobre } from '../../components/sobre/sobre';

@Component({
  imports: [Dragao, Projetos, Sobre],
  selector: 'app-portfolio',
  styleUrl: './portfolio.css',
  templateUrl: './portfolio.html',
})
export class Portfolio {}
