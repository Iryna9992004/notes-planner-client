import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-base-button',
  standalone: true,
  templateUrl: './button.html',
})
export class BaseButton {
  @Input()
  type: 'text' | 'submit';

  @Input()
  text: string;
}
