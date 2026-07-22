import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';

@Component({
  selector: 'app-frontend',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './frontend.html',
  styleUrl: './frontend.css',
})
export class Frontend {}
