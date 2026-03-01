import {Component} from '@angular/core';
import {Suggestion} from '../../../models/suggestion';
import {ActivatedRoute, Router} from '@angular/router';
import {SuggestionService} from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.component.html',
  styleUrl: './suggestions-list.component.css'
})
export class SuggestionsListComponent {

  filteredSuggestions: Suggestion[] = [];
  searchTerm: string = '';

  constructor(private router: Router,
              private act: ActivatedRoute,
              private suggestionService: SuggestionService) {
  }

  ngOnInit(): void {
    this.suggestionService.getSuggestions().subscribe((data) => {
      this.filteredSuggestions = data;
    });
  }

  incrementLike(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }

  isButtonDisabled(suggestion: Suggestion): boolean {
    return suggestion.status === 'refusee';
  }

  filterSuggestions(): void {
    this.suggestionService.getSuggestions().subscribe(data => {

      if (!this.searchTerm || this.searchTerm.trim() === '') {
        this.filteredSuggestions = data;
      } else {
        const term = this.searchTerm.toLowerCase().trim();

        this.filteredSuggestions = data.filter(suggestion =>
          suggestion.title.toLowerCase().includes(term) ||
          suggestion.category.toLowerCase().includes(term)
        );
      }

    });
  }

  toggleFavorite(suggestion: Suggestion): void {
    suggestion.isFavorite = !suggestion.isFavorite;
  }

  viewDetail(suggestion: Suggestion): void {
    this.router.navigate(['/suggestions', suggestion.id]);
  }

  delete(id: number) {
    this.suggestionService.deleteSuggestion(id).subscribe(() => {
      this.router.navigate(['/suggestions']);
    })
  }

  goToAddSuggestion(): void {
    this.router.navigate(['/suggestions/add']);
  }

}
