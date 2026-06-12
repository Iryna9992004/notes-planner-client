import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private http = inject(HttpClient);

  handleCreateNote(title: string, description: string) {
    const note = this.http
      .post(`${environment.baseUrl}/notes/create`, { title, description })
      .subscribe({
        next: data => {
          console.log(data);
        },
        error: err => {
          console.log(err);
        },
      });

    return note;
  }
}
