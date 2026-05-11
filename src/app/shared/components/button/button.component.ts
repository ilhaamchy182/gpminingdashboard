import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button.component.html'
})
export class ButtonComponent {

  @Input() variant:
    | 'default'
    | 'secondary'
    | 'outline'
    | 'ghost' = 'default';

  @Input() size:
    | 'default'
    | 'sm'
    | 'icon' = 'default';

  get classes() {
    return {
      'bg-blue-600 text-white hover:bg-blue-700':
        this.variant === 'default',

      'bg-slate-700 text-slate-100 hover:bg-slate-600':
        this.variant === 'secondary',

      'border border-slate-700 bg-transparent hover:bg-slate-800 text-slate-200':
        this.variant === 'outline',

      'hover:bg-slate-800 text-slate-300 hover:text-slate-100':
        this.variant === 'ghost',

      'h-9 px-4 py-2':
        this.size === 'default',

      'h-8 rounded-md px-3 text-xs':
        this.size === 'sm',

      'h-9 w-9':
        this.size === 'icon',
    };
  }
}