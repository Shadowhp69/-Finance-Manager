import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight implements OnChanges {
  @Input() appHighlight: number = 0;
  @Input() transactionType: 'income' | 'expense' = 'expense';

  private threshold = 5000;

  constructor(private el: ElementRef) {}

  ngOnChanges() {
    if (this.transactionType === 'expense' && this.appHighlight > this.threshold) {
      this.el.nativeElement.style.backgroundColor = '#fff3e0';
      this.el.nativeElement.style.borderLeft = '4px solid #fb8c00';
    } else {
      this.el.nativeElement.style.backgroundColor = '';
      this.el.nativeElement.style.borderLeft = '';
    }
  }
}

