import {Injectable} from '@angular/core';
import {Suggestion} from '../../models/suggestion';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 12,
      isFavorite: false
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0,
      isFavorite: false
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0,
      isFavorite: false
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 15,
      isFavorite: false
    },
    {
      id: 5,
      title: 'Formation à la sécurité informatique',
      description: 'Organisation d\'une formation sur les bonnes pratiques de sécurité informatique pour tous les employés.',
      category: 'Formation',
      date: new Date('2025-02-05'),
      status: 'acceptee',
      nbLikes: 9,
      isFavorite: false
    }
  ];
  suggestionUrl = 'http://localhost:3000/suggestions';

  constructor(private http: HttpClient) {
  }


  getSuggestionsList(): Suggestion[] {
    return this.suggestions;
  }

  getSuggestions() {
    return this.http.get<Suggestion[]>(this.suggestionUrl);
  }

  deleteSuggestion(id: number) {
    return this.http.delete(`${this.suggestionUrl}/${id}`);
  }

  getSuggestionById(id: number) {
    return this.http.get<{ success: boolean; suggestion: Suggestion }>(`${this.suggestionUrl}/${id}`);
  }

  addSuggestion(suggestion: Suggestion) {
    return this.http.post<Suggestion>(this.suggestionUrl, suggestion);
  }

  updateSuggestion(suggestion: Suggestion, id: number) {
    return this.http.put<Suggestion>(`${this.suggestionUrl}/${id}`, suggestion);
  }

}
