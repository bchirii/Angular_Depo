import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';

import {SuggestionRoutingModule} from './suggestion-routing.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {SuggestionsListComponent} from './suggestions-list/suggestions-list.component';
import {AddSuggestionComponent} from './add-suggestion/add-suggestion.component';
import {SuggestionDetailComponent} from './suggestion-detail/suggestion-detail.component';
import {RouterModule} from '@angular/router';
import {SuggestionComponent} from './suggestion.component';

@NgModule({
  declarations: [
    SuggestionComponent,
    SuggestionsListComponent,
    AddSuggestionComponent,
    SuggestionDetailComponent,
  ],
  imports: [CommonModule,
    SuggestionRoutingModule,
    FormsModule, ReactiveFormsModule,
    RouterModule],
})
export class SuggestionModule {
}
