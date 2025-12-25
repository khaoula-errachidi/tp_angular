import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ResultatService {

  // 👉 Retourne la mention d'une seule note
  getMention(note: number): string {

    if (note < 10) {
      return 'Insuffisant';
    } else if (note < 12) {
      return 'Passable';
    } else if (note < 14) {
      return 'Assez bien';
    } else if (note < 16) {
      return 'Bien';
    } else {
      return 'Très bien';
    }
  }

  // 👉 Retourne les mentions pour toutes les notes
  getResultats(notes: number[]) {
    return notes.map(note => ({
      note: note,
      mention: this.getMention(note)
    }));
  }
}
