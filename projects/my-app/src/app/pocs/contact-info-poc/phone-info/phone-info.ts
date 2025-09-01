import { Component, input, output, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-phone-info',
  imports: [CommonModule, FormsModule],
  templateUrl: './phone-info.html',
  styleUrl: './phone-info.css'
})
export class PhoneInfoComponent {
  // Input signals to receive values from parent
  phoneValue = input<string>('');
  phoneTypeValue = input<'mobile' | 'home' | 'work'>('mobile');
  countryCodeValue = input<string>('+1');
  
  // Output signals to emit changes back to parent
  phoneChange = output<string>();
  phoneTypeChange = output<'mobile' | 'home' | 'work'>();
  countryCodeChange = output<string>();

  // Local signal for managing the input field
  private localPhoneInput = signal<string>('');

  // Computed signal that determines what phone to display (without country code)
  displayPhone = computed(() => {
    // If we have local input, show that, otherwise show cleaned parent value
    const local = this.localPhoneInput();
    if (local !== '') {
      return local;
    }
    return this.removeCountryCode(this.phoneValue());
  });

  // Helper method to remove country code from phone number
  private removeCountryCode(phone: string): string {
    if (!phone) return '';
    // Remove any country code pattern (+1, +44, etc.) from the beginning
    return phone.replace(/^\+\d{1,3}[-\s]?/, '').trim();
  }

  // Validation signals
  isValid = signal<boolean>(true);
  validationMessage = signal<string>('');



  // Available country codes for POC
  countryCodes = [
    { code: '+1', name: '🇺🇸 United States', flag: '🇺🇸' },
    { code: '+44', name: '🇬🇧 United Kingdom', flag: '🇬🇧' },
    { code: '+49', name: '🇩🇪 Germany', flag: '🇩🇪' },
    { code: '+91', name: '🇮🇳 India', flag: '🇮🇳' }
  ];

  // Handle input changes
  onPhoneInput(event: Event) {
    const target = event.target as HTMLInputElement;
    const localPhone = target.value;
    
    // Update local input state
    this.localPhoneInput.set(localPhone);
    
    this.validatePhone(localPhone);
    
    // Combine with country code and emit to parent
    const fullPhone = this.combineCountryCodeAndPhone(localPhone);
    this.phoneChange.emit(fullPhone);
  }

  // Helper method to combine country code with phone number
  private combineCountryCodeAndPhone(localPhone: string): string {
    if (!localPhone) return '';
    // Don't add country code if phone already starts with +
    if (localPhone.startsWith('+')) return localPhone;
    
    // Clean the local phone number (remove all non-digits)
    const cleanLocalPhone = localPhone.replace(/\D/g, '');
    const cleanCountryCode = this.countryCodeValue().replace(/\D/g, '');
    
    // Return clean format: +countrycode+localnumber
    return '+' + cleanCountryCode + cleanLocalPhone;
  }



  // Phone validation
  validatePhone(phone: string) {
    if (!phone) {
      this.isValid.set(true);
      this.validationMessage.set('');
      return;
    }

    // Basic phone validation (allows various formats)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    const isValidPhone = phoneRegex.test(cleanPhone) && cleanPhone.length >= 10;
    
    this.isValid.set(isValidPhone);
    this.validationMessage.set(
      isValidPhone ? '' : 'Please enter a valid phone number (at least 10 digits)'
    );
  }

  // Clear phone
  clearPhone() {
    this.localPhoneInput.set('');
    this.isValid.set(true);
    this.validationMessage.set('');
    this.phoneChange.emit('');
  }



  // Handle phone type change
  onPhoneTypeChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const newPhoneType = target.value as 'mobile' | 'home' | 'work';
    this.phoneTypeChange.emit(newPhoneType);
  }

  // Handle country code change
  onCountryCodeChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    const newCountryCode = target.value;
    this.countryCodeChange.emit(newCountryCode);
    
    // Clear phone number when country code changes
    this.clearPhoneOnCountryChange();
  }

  // Clear phone number when country code changes
  clearPhoneOnCountryChange() {
    this.localPhoneInput.set('');
    this.isValid.set(true);
    this.validationMessage.set('');
    this.phoneChange.emit(''); // Clear the phone number in parent
  }



  // Get country-specific placeholder text
  getPhonePlaceholder(): string {
    switch (this.countryCodeValue()) {
      case '+1':
        return '(555) 123-4567';
      case '+44':
        return '20 7946 0958';
      case '+49':
        return '30 12345678';
      case '+91':
        return '98765 43210';
      default:
        return 'Enter phone number';
    }
  }
}