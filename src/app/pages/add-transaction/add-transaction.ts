import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../services/transaction';
import { noNegativeValidator } from '../../utils/no-negative.validator';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-transaction.html',
  styleUrl: './add-transaction.css',
})
export class AddTransactionComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(TransactionService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isEditMode = false;
  editId: number | null = null;
  pageTitle = 'Add Transaction';

  expenseCategories = ['Food', 'Rent', 'Entertainment', 'Transport', 'Utilities', 'Healthcare', 'Shopping', 'Other'];
  incomeCategories = ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'];

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    amount: [0, [Validators.required, noNegativeValidator]],
    type: ['expense' as 'income' | 'expense', Validators.required],
    category: ['', Validators.required],
    date: ['', Validators.required]
  });

  get categories(): string[] {
    return this.form.value.type === 'income' ? this.incomeCategories : this.expenseCategories;
  }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.editId = Number(idParam);
      this.pageTitle = 'Edit Transaction';
      const tx = this.service.getTransactionById(this.editId);
      if (tx) {
        this.form.patchValue({
          title: tx.title,
          amount: tx.amount,
          type: tx.type,
          category: tx.category,
          date: tx.date
        });
      } else {
        this.router.navigate(['/dashboard']);
      }
    }

    // Update category when type changes
    this.form.get('type')?.valueChanges.subscribe(() => {
      this.form.get('category')?.setValue('');
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.value;
    const tx = {
      id: this.isEditMode ? this.editId! : Date.now(),
      title: values.title!,
      amount: values.amount!,
      type: values.type!,
      category: values.category!,
      date: values.date!
    };

    if (this.isEditMode) {
      this.service.updateTransaction(tx);
    } else {
      this.service.addTransaction(tx);
    }

    this.router.navigate(['/dashboard']);
  }

  cancel() {
    this.router.navigate(['/dashboard']);
  }
}

