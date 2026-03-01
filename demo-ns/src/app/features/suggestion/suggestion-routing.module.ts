import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {SuggestionComponent} from './suggestion.component';
import {SuggestionsListComponent} from './suggestions-list/suggestions-list.component';
import {SuggestionDetailComponent} from './suggestion-detail/suggestion-detail.component';
import {AddSuggestionComponent} from './add-suggestion/add-suggestion.component';


const routes: Routes = [
  {
    path: '',
    component: SuggestionComponent,
    children: [
      {path: '', component: SuggestionsListComponent},
      {path: 'add', component: AddSuggestionComponent},
      {path: ':id', component: SuggestionDetailComponent},
      {path: 'update/:id', component: AddSuggestionComponent},
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SuggestionRoutingModule {
}
