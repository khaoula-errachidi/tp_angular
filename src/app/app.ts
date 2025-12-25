import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Personne } from './classes/personne';
import { ResultatService } from './services/resultat';

// Angular Material
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,        // ⭐ OBLIGATOIRE (NgFor + NgClass)
    MatButtonModule
  ],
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

  ngOnInit(): void {
    this.resultats = this.resultatService.getResultats(this.notes);
  }
}
