import { Component } from '@angular/core';
import { About } from '../../components/about/about';
import { TechStack } from '../../components/tech-stack/tech-stack';
import { Projects } from '../../components/projects/projects';
import { Contacts } from '../../components/contacts/contacts';

@Component({
  imports: [About, TechStack, Projects, Contacts],
  selector: 'app-portfolio',
  styleUrl: './portfolio.css',
  templateUrl: './portfolio.html',
})
export class Portfolio {}
