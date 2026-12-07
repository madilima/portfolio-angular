import { Component } from '@angular/core';
import { Contato } from '../../components/contato/contato';
import { Dragao } from '../../components/dragao/dragao';
import { Educacao } from '../../components/educacao/educacao';
import { Experiencia } from '../../components/experiencia/experiencia';
import { Menu } from '../../components/menu/menu';
import { Projetos } from '../../components/projetos/projetos';
import { Sobre } from '../../components/sobre/sobre';

@Component({
  imports: [Dragao, Menu, Sobre, Experiencia, Projetos, Educacao, Contato],
  selector: 'app-portfolio',
  styleUrl: './portfolio.css',
  templateUrl: './portfolio.html',
})
export class Portfolio {
  protected readonly ano = new Date().getFullYear();
}
