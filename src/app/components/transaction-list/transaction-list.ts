import { Component, computed, inject, signal } from '@angular/core';
import { TransactionService } from '../../services/transaction';
import { CommonModule } from '@angular/common';
import { TransactionItem } from '../transaction-item/transaction-item';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, TransactionItem],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css',
})
export class TransactionListComponent {
  private service = inject(TransactionService);

  transactions = this.service.transactions;

  filterType = signal<'all' | 'income' | 'expense'>('all');
  filterCategory = signal<string>('');
  filterMonth = signal<string>('');
  sortBy = signal<'date' | 'amount'>('date');
  sortOrder = signal<'asc' | 'desc'>('desc');

  allCategories = computed(() => {
    const cats = new Set<string>();
    this.transactions().forEach(t => cats.add(t.category));
    return Array.from(cats).sort();
  });

  filteredTransactions = computed(() => {
    let result = [...this.transactions()];

    if (this.filterType() !== 'all') {
      result = result.filter(t => t.type === this.filterType());
    }

    if (this.filterCategory()) {
      result = result.filter(t => t.category === this.filterCategory());
    }

    if (this.filterMonth()) {
      result = result.filter(t => t.date.startsWith(this.filterMonth()));
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (this.sortBy() === 'date') {
        comparison = a.date.localeCompare(b.date);
      } else {
        comparison = a.amount - b.amount;
      }
      return this.sortOrder() === 'asc' ? comparison : -comparison;
    });

    return result;
  });

  deleteTransaction(id: number) {
    this.service.deleteTransaction(id);
  }

  toggleSortOrder() {
    this.sortOrder.update(o => o === 'asc' ? 'desc' : 'asc');
  }
}

