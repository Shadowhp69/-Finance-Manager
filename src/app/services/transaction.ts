import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Transaction, Budget } from '../models/transaction';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private storageKey = 'transactions';
  private budgetKey = 'budgets';
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  // State signals
  private transactionsSignal = signal<Transaction[]>(this.loadFromStorage());
  private budgetsSignal = signal<Budget[]>(this.loadBudgetsFromStorage());
  private apiSyncStatus = signal<'idle' | 'syncing' | 'synced' | 'error'>('idle');

  // Public readonly signals
  readonly transactions = computed(() => this.transactionsSignal());
  readonly budgets = computed(() => this.budgetsSignal());
  readonly syncStatus = computed(() => this.apiSyncStatus());

  // Computed summaries
  readonly totalIncome = computed(() =>
    this.transactionsSignal()
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  readonly totalExpense = computed(() =>
    this.transactionsSignal()
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  readonly balance = computed(() => this.totalIncome() - this.totalExpense());

  // Budget alerts
  readonly budgetAlerts = computed(() => {
    const expensesByCategory: Record<string, number> = {};
    this.transactionsSignal()
      .filter(t => t.type === 'expense')
      .forEach(t => {
        expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
      });

    return this.budgetsSignal()
      .filter(b => (expensesByCategory[b.category] || 0) > b.limit)
      .map(b => ({
        category: b.category,
        limit: b.limit,
        spent: expensesByCategory[b.category]
      }));
  });

  constructor() {
    if (this.isBrowser) {
      this.simulateApiSync();
    }
  }

  private loadFromStorage(): Transaction[] {
    if (!this.isBrowser) return [];
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    } catch {
      return [];
    }
  }

  private loadBudgetsFromStorage(): Budget[] {
    if (!this.isBrowser) return [];
    try {
      return JSON.parse(localStorage.getItem(this.budgetKey) || '[]');
    } catch {
      return [];
    }
  }

  private saveToStorage(data: Transaction[]) {
    if (!this.isBrowser) return;
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  private saveBudgetsToStorage(data: Budget[]) {
    if (!this.isBrowser) return;
    localStorage.setItem(this.budgetKey, JSON.stringify(data));
  }

  // Simulate API sync with localStorage fallback
  private simulateApiSync() {
    this.apiSyncStatus.set('syncing');
    setTimeout(() => {
      this.apiSyncStatus.set('synced');
    }, 800);
  }

  getTransactionById(id: number): Transaction | undefined {
    return this.transactionsSignal().find(t => t.id === id);
  }

  addTransaction(tx: Transaction) {
    const current = this.transactionsSignal();
    const updated = [...current, tx];
    this.transactionsSignal.set(updated);
    this.saveToStorage(updated);
    this.simulateApiSync();
  }

  updateTransaction(updatedTx: Transaction) {
    const current = this.transactionsSignal();
    const updated = current.map(t => t.id === updatedTx.id ? updatedTx : t);
    this.transactionsSignal.set(updated);
    this.saveToStorage(updated);
    this.simulateApiSync();
  }

  deleteTransaction(id: number) {
    const current = this.transactionsSignal();
    const updated = current.filter(t => t.id !== id);
    this.transactionsSignal.set(updated);
    this.saveToStorage(updated);
    this.simulateApiSync();
  }

  setBudgets(budgets: Budget[]) {
    this.budgetsSignal.set(budgets);
    this.saveBudgetsToStorage(budgets);
  }

  addBudget(budget: Budget) {
    const current = this.budgetsSignal();
    const existingIndex = current.findIndex(b => b.category === budget.category);
    let updated: Budget[];
    if (existingIndex >= 0) {
      updated = current.map((b, i) => i === existingIndex ? budget : b);
    } else {
      updated = [...current, budget];
    }
    this.budgetsSignal.set(updated);
    this.saveBudgetsToStorage(updated);
  }

  deleteBudget(category: string) {
    const updated = this.budgetsSignal().filter(b => b.category !== category);
    this.budgetsSignal.set(updated);
    this.saveBudgetsToStorage(updated);
  }

  // Seed default budgets if none exist
  seedDefaultBudgets() {
    if (this.budgetsSignal().length === 0) {
      const defaults: Budget[] = [
        { category: 'Food', limit: 5000 },
        { category: 'Rent', limit: 15000 },
        { category: 'Entertainment', limit: 3000 },
        { category: 'Transport', limit: 4000 },
        { category: 'Utilities', limit: 3500 },
      ];
      this.setBudgets(defaults);
    }
  }
}

