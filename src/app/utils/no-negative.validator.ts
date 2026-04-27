import { AbstractControl, ValidationErrors } from '@angular/forms';

export function noNegativeValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  // handle null / empty safely
  if (value === null || value === undefined) {
    return null;
  }

  // ensure number
  if (typeof value !== 'number') {
    return { notNumber: true };
  }

  // main validation
  if (value < 0) {
    return { negative: true };
  }

  return null;
}