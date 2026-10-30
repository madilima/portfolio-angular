import { Component } from '@angular/core';

interface Canal {
  nome: string;
  valor: string;
  link: string;
  icone: string;
  novaAba?: boolean;
}

@Component({
  imports: [],
  selector: 'app-contato',
  styleUrl: './contato.css',
  templateUrl: './contato.html',
})
export class Contato {
  // Mesmos contatos do portfólio em madu.dev; para trocar um, basta editar o item da lista
  protected readonly email = 'madulpereira28@gmail.com';

  protected readonly canais: Canal[] = [
    {
      nome: 'LinkedIn',
      valor: 'in/madi-pereira',
      link: 'https://www.linkedin.com/in/madi-pereira',
      icone: 'assets/icones/linkedin.svg',
      novaAba: true,
    },
    {
      nome: 'GitHub',
      valor: 'madilima',
      link: 'https://github.com/madilima',
      icone: 'assets/icones/github.svg',
      novaAba: true,
    },
    {
      nome: 'Email',
      valor: this.email,
      link: `mailto:${this.email}`,
      icone: 'assets/icones/email.svg',
    },
    {
      nome: 'WhatsApp',
      valor: '+55 51 99904-0062',
      link: 'https://wa.me/5551999040062',
      icone: 'assets/icones/whatsapp.svg',
      novaAba: true,
    },
  ];
}
