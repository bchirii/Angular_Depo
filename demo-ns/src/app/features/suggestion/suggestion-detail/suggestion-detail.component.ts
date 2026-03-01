import {Component, OnInit} from '@angular/core';
import {Suggestion} from '../../../models/suggestion';
import {ActivatedRoute, Router} from '@angular/router';
import {SuggestionService} from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-detail',
  templateUrl: './suggestion-detail.component.html',
  styleUrl: './suggestion-detail.component.css'
})
export class SuggestionDetailComponent implements OnInit {
  id!: number;
  suggDetail!: Suggestion;

  constructor(private act: ActivatedRoute,
              private router: Router,
              private suggestionService: SuggestionService) {
  }

  ngOnInit(): void {
    this.id = Number(this.act.snapshot.paramMap.get('id'));
    this.suggestionService.getSuggestionById(this.id).subscribe(result => {
      this.suggDetail = result.suggestion;
    });
  }

  incrementLike(): void {
    if (this.suggDetail && this.suggDetail.status !== 'refusee') {
      this.suggDetail.nbLikes++;
    }
  }

  isButtonDisabled(): boolean {
    return this.suggDetail?.status === 'refusee' || !this.suggDetail;
  }


  toggleFavorite(): void {
    if (this.suggDetail && this.suggDetail.status !== 'refusee') {
      this.suggDetail.isFavorite = !this.suggDetail.isFavorite;
    }
  }

  goBack(): void {
    this.router.navigate(['/suggestions']);
  }

  goToUpdate(): void {
    this.router.navigate(['/suggestions/update', this.id]);
  }

}
