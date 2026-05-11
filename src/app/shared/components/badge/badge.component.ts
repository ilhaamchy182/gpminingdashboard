import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [NgClass],
  templateUrl: './badge.component.html'
})
export class BadgeComponent {

  @Input() variant:
    | 'default'
    | 'success'
    | 'warning'
    | 'destructive'
    | 'outline' = 'default';

  get classes() {
    return {
      'border-transparent bg-slate-700 text-slate-100':
        this.variant === 'default',

      'border-transparent bg-emerald-500/20 text-emerald-400':
        this.variant === 'success',

      'border-transparent bg-amber-500/20 text-amber-400':
        this.variant === 'warning',

      'border-transparent bg-rose-500/20 text-rose-400':
        this.variant === 'destructive',

      'text-slate-200 border-slate-700':
        this.variant === 'outline',
    };
  }
}