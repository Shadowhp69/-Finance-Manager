import { Component, computed, inject } from '@angular/core';
import { TransactionService } from '../../services/transaction';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class ReportsComponent {
  private service = inject(TransactionService);

  transactions = this.service.transactions;
  totalIncome = this.service.totalIncome;
  totalExpense = this.service.totalExpense;
  balance = this.service.balance;

  monthlyReports = computed(() => {
    const months: Record<string, { income: number; expense: number; transactions: import('../../models/transaction').Transaction[] }> = {};
    this.transactions().forEach(t => {
      const month = t.date.substring(0, 7);
      if (!months[month]) {
        months[month] = { income: 0, expense: 0, transactions: [] };
      }
      months[month][t.type] += t.amount;
      months[month].transactions.push(t);
    });

    return Object.entries(months)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([month, data]) => ({
        month,
        income: data.income,
        expense: data.expense,
        savings: data.income - data.expense,
        count: data.transactions.length
      }));
  });

  categoryBreakdown = computed(() => {
    const categories: Record<string, { amount: number; count: number; type: 'income' | 'expense' }> = {};
    this.transactions().forEach(t => {
      const key = `${t.category}-${t.type}`;
      if (!categories[key]) {
        categories[key] = { amount: 0, count: 0, type: t.type };
      }
      categories[key].amount += t.amount;
      categories[key].count += 1;
    });

    return Object.entries(categories)
      .map(([key, data]) => ({
        category: key.split('-')[0],
        type: data.type,
        amount: data.amount,
        count: data.count
      }))
      .sort((a, b) => b.amount - a.amount);
  });

  savingsChartData = computed<ChartData<'bar'>>(() => {
    const reports = this.monthlyReports();
    return {
      labels: reports.map(r => r.month).reverse(),
      datasets: [{
        label: 'Savings (Income - Expense)',
        data: reports.map(r => r.savings).reverse(),
        backgroundColor: reports.map(r => r.savings >= 0 ? '#43a047' : '#e53935'),
      }]
    };
  });

  barOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Monthly Savings' }
    }
  };
}

