import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-switch',
  standalone: true,
  imports: [NgClass],
  templateUrl: './switch.component.html'
})
export class SwitchComponent {

  @Input() checked = false;

  @Output() checkedChange = new EventEmitter<boolean>();

  toggle() {
    this.checked = !this.checked;
    this.checkedChange.emit(this.checked);
  }
}