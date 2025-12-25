import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Personne } from './classes/personne';
import { ResultatService } from './services/resultat';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {

  personne1: Personne;

  notes: number[] = [12, 10, 9, 15, 8, 14, 17];

  resultats!: { note: number; mention: string }[];

  constructor(private resultatService: ResultatService) {
    this.personne1 = new Personne(1, 'ERRACHDI', 'Khawla');
  }

  ngOnInit() {
    this.resultats = this.resultatService.getResultats(this.notes);
  }
}
