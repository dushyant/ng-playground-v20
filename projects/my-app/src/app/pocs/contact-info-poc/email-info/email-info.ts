import { Component, input, output, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-email-info',
  imports: [CommonModule, FormsModule],
  templateUrl: './email-info.html',
  styleUrl: './email-info.css'
})
export class EmailInfoComponent {
  // Input signal to receive email value from parent
  emailValue = input<string>('');
  
  // Output signal to emit changes back to parent
  emailChange = output<string>();

  // Computed signal that determines what email to display
  displayEmail = computed(() => {
    return this.emailValue();
  });

  // Validation signals
  isValid = signal<boolean>(true);
  validationMessage = signal<string>('');
  // Handle input changes
  onEmailInput(event: Event) {
    const target = event.target as HTMLInputElement;
    const newEmail = target.value;
    
    this.validateEmail(newEmail);
    this.emailChange.emit(newEmail);
  }

  // Email validation
  validateEmail(email: string) {
    if (!email) {
      this.isValid.set(true);
      this.validationMessage.set('');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValidEmail = emailRegex.test(email);
    
    this.isValid.set(isValidEmail);
    this.validationMessage.set(
      isValidEmail ? '' : 'Please enter a valid email address'
    );
  }

  // Clear email
  clearEmail() {
    this.isValid.set(true);
    this.validationMessage.set('');
    this.emailChange.emit('');
  }

  // Method to format email (example of child-specific logic)
  formatEmail() {
    const email = this.displayEmail();
    if (email) {
      const formattedEmail = email.toLowerCase().trim();
      this.emailChange.emit(formattedEmail);
    }
  }
}