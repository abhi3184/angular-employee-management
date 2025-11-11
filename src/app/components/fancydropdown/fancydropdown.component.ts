import {
  Component,
  Input,
  forwardRef,
  HostListener,
} from '@angular/core';
import {
  NG_VALUE_ACCESSOR,
  ControlValueAccessor,
} from '@angular/forms';
import { trigger, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-fancy-dropdown',
  templateUrl: './fancydropdown.component.html',
  styleUrls: ['./fancydropdown.component.css'],
  animations: [
    trigger('dropdown', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-8px)' }),
        animate('150ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('120ms ease-in', style({ opacity: 0, transform: 'translateY(-8px)' })),
      ]),
    ]),
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FancyDropdownComponent),
      multi: true,
    },
  ],
})
export class FancyDropdownComponent implements ControlValueAccessor {
  @Input() options: any[] = [];
  @Input() placeholder = 'Select option';
  open = false;
  value: any = '';

  private onChange = (_: any) => {};
  private onTouched = () => {};

  get isObject() {
    return this.options.length > 0 && typeof this.options[0] === 'object';
  }

  // ✅ Adapted for your { id, value } structure
  get selectedLabel(): string {
    if (this.isObject) {
      const found = this.options.find(o => o.id === this.value);
      return found ? found.value : '';
    }
    return this.value || '';
  }

  toggle() {
    this.open = !this.open;
  }

  selectOption(opt: any) {
    const val = this.isObject ? opt.id : opt;
    this.value = val;
    this.onChange(val);
    this.onTouched();
    this.open = false;
  }

  // --- ControlValueAccessor ---
  writeValue(value: any): void {
    this.value = value;
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.fancy-dropdown')) {
      this.open = false;
    }
  }
}
