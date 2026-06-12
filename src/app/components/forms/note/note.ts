import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NotesService } from '../../../services/notes-service';

@Component({
  selector: 'app-note-form',
  standalone: true,
  templateUrl: './note.html',
})
export class Note {
  noteForm = new FormGroup({
    title: new FormControl<string>('', { nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]
     }),
    description: new FormControl<string>('', { nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(2000)
      ]
     }),
  });

  notesService = inject(NotesService);

  onSubmit() {
    const { title, description } = this.noteForm.getRawValue();
    this.notesService.handleCreateNote(title, description);
  }
}
