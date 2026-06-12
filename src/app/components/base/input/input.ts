import { Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-base-input',
  standalone: true,
  templateUrl: './input.html',
})
export class BaseInput {
  @Input()
  label: string;

  @Input()
  placeholder = '';

  @Input()
  control: FormControl;
}
