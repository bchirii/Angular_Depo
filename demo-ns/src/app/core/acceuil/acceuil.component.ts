import {Component} from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-acceuil',
  templateUrl: './acceuil.component.html',
  styleUrl: './acceuil.component.css'
})
export class AcceuilComponent {
  constructor(private router: Router) {
  }

  navigateToSuggestions() {
    this.router.navigate(['/suggestions']);
  }
}
