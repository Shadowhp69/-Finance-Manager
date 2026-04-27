import { TestBed } from '@angular/core/testing';
import { TransactionService } from './transaction';
import { Transaction } from '../models/transaction';

describe('TransactionService', () => {
  let service: TransactionService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a transaction', () => {
    const tx: Transaction = {
      id: 1,
      title: 'Salary',
      amount: 50000,
      type: 'income',
      category: 'Salary',
      date: '2025-01-01'
    };
    service.addTransaction(tx);
    expect(service.transactions()).toContain(tx);
    expect(service.totalIncome()).toBe(50000);
  });

  it('should delete a transaction', () => {
    const tx: Transaction = {
      id: 1,
      title: 'Groceries',
      amount: 2000,
      type: 'expense',
      category: 'Food',
      date: '2025-01-02'
    };
    service.addTransaction(tx);
    service.deleteTransaction(1);
    expect(service.transactions()).not.toContain(tx);
  });

  it('should update a transaction', () => {
    const tx: Transaction = {
      id: 1,
      title: 'Old Title',
      amount: 1000,
      type: 'expense',
      category: 'Food',
      date: '2025-01-01'
    };
    service.addTransaction(tx);
    const updated: Transaction = { ...tx, title: 'New Title', amount: 1500 };
    service.updateTransaction(updated);
    expect(service.transactions()[0].title).toBe('New Title');
    expect(service.transactions()[0].amount).toBe(1500);
  });

  it('should get transaction by id', () => {
    const tx: Transaction = {
      id: 42,
      title: 'Test',
      amount: 100,
      type: 'expense',
      category: 'Food',
      date: '2025-01-01'
    };
    service.addTransaction(tx);
    expect(service.getTransactionById(42)).toEqual(tx);
    expect(service.getTransactionById(99)).toBeUndefined();
  });

  it('should compute balance correctly', () => {
    service.addTransaction({
      id: 1, title: 'Salary', amount: 50000, type: 'income', category: 'Salary', date: '2025-01-01'
    });
    service.addTransaction({
      id: 2, title: 'Rent', amount: 15000, type: 'expense', category: 'Rent', date: '2025-01-02'
    });
    service.addTransaction({
      id: 3, title: 'Food', amount: 3000, type: 'expense', category: 'Food', date: '2025-01-03'
    });
    expect(service.balance()).toBe(32000);
  });

  it('should trigger budget alerts when exceeded', () => {
    service.seedDefaultBudgets();
    service.addTransaction({
      id: 1, title: 'Big Food', amount: 6000, type: 'expense', category: 'Food', date: '2025-01-01'
    });
    expect(service.budgetAlerts().length).toBeGreaterThan(0);
    expect(service.budgetAlerts()[0].category).toBe('Food');
  });

  it('should persist to localStorage', () => {
    const tx: Transaction = {
      id: 1, title: 'Test', amount: 100, type: 'expense', category: 'Food', date: '2025-01-01'
    };
    service.addTransaction(tx);
    const stored = JSON.parse(localStorage.getItem('transactions') || '[]');
    expect(stored.some((t: Transaction) => t.title === 'Test')).toBe(true);
  });
});

