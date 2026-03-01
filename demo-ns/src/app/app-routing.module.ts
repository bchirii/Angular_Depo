import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AcceuilComponent} from './core/acceuil/acceuil.component';
import {NotFoundComponent} from './not-found/not-found.component';

const routes: Routes = [
  {path: '', redirectTo: 'accueil', pathMatch: 'full'},
  {path: 'accueil', component: AcceuilComponent},

  {
    path: 'suggestions',
    loadChildren: () =>
      import('./features/suggestion/suggestion.module').then(
        (m) => m.SuggestionModule
      ),
  },
  {path: 'users', loadChildren: () => import('./features/users/users.module').then(m => m.UsersModule)},

  {path: '**', component: NotFoundComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
