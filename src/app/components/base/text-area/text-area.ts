import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-base-text-area',
  standalone: true,
  templateUrl: './text-area.html',
})
export class TextArea {
  @Input()
  label: string;

  @Input()
  placeholder: string;

  @Input()
  control: FormControl;
}
