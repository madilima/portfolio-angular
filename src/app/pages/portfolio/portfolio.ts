import { Component } from '@angular/core';
import { Dragao } from '../../components/dragao/dragao';
import { Projetos } from '../../components/projetos/projetos';
import { Sobre } from '../../components/sobre/sobre';
import { Educacao } from '../../components/educacao/educacao';
import { Contato } from '../../components/contato/contato';

@Component({
  imports: [Dragao, Projetos, Sobre, Educacao, Contato],
  selector: 'app-portfolio',
  styleUrl: './portfolio.css',
  templateUrl: './portfolio.html',
})
export class Portfolio {}
