import {Component} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {SuggestionService} from '../../../core/services/suggestion.service';
import {ActivatedRoute, Router} from '@angular/router';
import {Suggestion} from '../../../models/suggestion';

@Component({
  selector: 'app-add-suggestion',
  templateUrl: './add-suggestion.component.html',
  styleUrl: './add-suggestion.component.css'
})
export class AddSuggestionComponent {
  suggForm!: FormGroup;
  suggestion!: Suggestion;
  id!: number;
  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre',
  ];

  constructor(private suggService: SuggestionService,
              private act: ActivatedRoute,
              private router: Router
  ) {
    this.suggForm = new FormGroup({
      title: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$'),
      ]),
      description: new FormControl('', [
        Validators.required,
        Validators.minLength(30),
      ]),
      category: new FormControl('', [Validators.required]),
      date: new FormControl(new Date().toISOString().slice(0, 10)),
      status: new FormControl('en attente'),
      nbLikes: new FormControl('0'),
    });

    this.id = this.act.snapshot.params['id'];
    const data = this.suggService.getSuggestionById(this.id).subscribe(result => {
      this.suggestion = result.suggestion;
      this.suggForm.patchValue(this.suggestion);
    })
  }

  get title() {
    return this.suggForm.get('title');
  }

  goBack(): void {
    this.router.navigate(['/suggestions']);
  }

  onSubmit() {
    if (this.suggForm.valid) {
      if (this.id) {
        this.suggService.updateSuggestion(this.suggForm.value, this.id).subscribe(() => {
          this.router.navigateByUrl('/suggestions');
        })

      } else {
        const suggData = this.suggForm.value;
        this.suggService.addSuggestion(suggData).subscribe(() => {
          alert('suggestion added successfully!!'),
            this.suggForm.reset();
        })
      }

    }

  }
}
