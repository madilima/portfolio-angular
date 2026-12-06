import { Component } from '@angular/core';
import { Dragao } from '../../components/dragao/dragao';
import { Projetos } from '../../components/projetos/projetos';
import { Sobre } from '../../components/sobre/sobre';
import { Experiencia } from '../../components/experiencia/experiencia';
import { Educacao } from '../../components/educacao/educacao';
import { Contato } from '../../components/contato/contato';
import { Menu } from '../../components/menu/menu';

@Component({
  imports: [Dragao, Menu, Projetos, Sobre, Experiencia, Educacao, Contato],
  selector: 'app-portfolio',
  styleUrl: './portfolio.css',
  templateUrl: './portfolio.html',
})
export class Portfolio {}
