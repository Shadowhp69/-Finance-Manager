import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Transaction } from '../../models/transaction';
import { Highlight } from '../../directives/highlight';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-transaction-item',
  standalone: true,
  imports: [CommonModule, Highlight, RouterLink],
  templateUrl: './transaction-item.html',
  styleUrl: './transaction-item.css',
})
export class TransactionItem {
  @Input() transaction!: Transaction;
  @Output() delete = new EventEmitter<number>();

  onDelete() {
    this.delete.emit(this.transaction.id);
  }
}

