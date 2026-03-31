import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-rezervacija-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatIconModule, MatButtonModule],
  templateUrl: './rezervacija-dialog.component.html',
  styleUrl: './rezervacija-dialog.component.css'
})
export class RezervacijaDialogComponent {

  dialogRef = inject(MatDialogRef<RezervacijaDialogComponent>);
  data = inject(MAT_DIALOG_DATA);
  
  datPocetka = this.data.rezervacija.start.toISOString()

  potvrdi() {
    this.dialogRef.close('potvrdi');
  }

  odbij() {
    this.dialogRef.close('odbij');
  }

  zatvori() {
    this.dialogRef.close();
  }

}
