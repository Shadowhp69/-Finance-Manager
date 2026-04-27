import { Component, computed, effect, inject } from '@angular/core';
import { TransactionService } from '../../services/transaction';
import { BaseChartDirective } from 'ng2-charts';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChartConfiguration, ChartData } from 'chart.js';
import { TransactionListComponent } from '../../components/transaction-list/transaction-list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, RouterLink, TransactionListComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent {
  private service = inject(TransactionService);

  transactions = this.service.transactions;
  totalIncome = this.service.totalIncome;
  totalExpense = this.service.totalExpense;
  balance = this.service.balance;
  budgetAlerts = this.service.budgetAlerts;
  syncStatus = this.service.syncStatus;

  // Category doughnut chart data
  categoryChartData = computed<ChartData<'doughnut'>>(() => {
    const categories: Record<string, number> = {};
    this.transactions()
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });

    return {
      labels: Object.keys(categories),
      datasets: [{
        data: Object.values(categories),
        backgroundColor: ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#3949ab', '#8e24aa', '#00acc1'],
      }]
    };
  });

  // Monthly bar chart data
  monthlyChartData = computed<ChartData<'bar'>>(() => {
    const months: Record<string, { income: number; expense: number }> = {};
    this.transactions().forEach(t => {
      const month = t.date.substring(0, 7); // YYYY-MM
      if (!months[month]) months[month] = { income: 0, expense: 0 };
      months[month][t.type] += t.amount;
    });

    const sortedMonths = Object.keys(months).sort();

    return {
      labels: sortedMonths,
      datasets: [
        {
          label: 'Income',
          data: sortedMonths.map(m => months[m].income),
          backgroundColor: '#43a047',
        },
        {
          label: 'Expense',
          data: sortedMonths.map(m => months[m].expense),
          backgroundColor: '#e53935',
        }
      ]
    };
  });

  // Trend line chart data
  trendChartData = computed<ChartData<'line'>>(() => {
    const sorted = [...this.transactions()].sort((a, b) => a.date.localeCompare(b.date));
    let runningBalance = 0;
    const labels: string[] = [];
    const data: number[] = [];

    sorted.forEach(t => {
      runningBalance += t.type === 'income' ? t.amount : -t.amount;
      labels.push(t.date);
      data.push(runningBalance);
    });

    return {
      labels,
      datasets: [{
        label: 'Balance Trend',
        data,
        borderColor: '#3949ab',
        backgroundColor: 'rgba(57,73,171,0.1)',
        fill: true,
        tension: 0.3,
      }]
    };
  });

  doughnutOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Spending by Category' }
    }
  };

  barOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Monthly Income vs Expense' }
    }
  };

  lineOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Balance Over Time' }
    }
  };

  constructor() {
    this.service.seedDefaultBudgets();
  }
}

