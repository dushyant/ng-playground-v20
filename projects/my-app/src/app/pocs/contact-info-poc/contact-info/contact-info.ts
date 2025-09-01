import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailInfoComponent } from '../email-info/email-info';
import { PhoneInfoComponent } from '../phone-info/phone-info';

export interface ContactData {
  email: string;
  phone: string;
  phoneType: 'mobile' | 'home' | 'work';
  countryCode: string;
}

@Component({
  selector: 'app-contact-info',
  imports: [CommonModule, EmailInfoComponent, PhoneInfoComponent],
  templateUrl: './contact-info.html',
  styleUrl: './contact-info.css'
})
export class ContactInfoComponent {
  // Parent signals for managing contact data
  emailData = signal<string>('');
  phoneData = signal<string>('');
  phoneTypeData = signal<'mobile' | 'home' | 'work'>('mobile');
  countryCodeData = signal<string>('+1');

  // Computed signal for combined contact data (for API payload)
  contactPayload = computed<ContactData>(() => ({
    email: this.emailData(),
    phone: this.phoneData(),
    phoneType: this.phoneTypeData(),
    countryCode: this.countryCodeData()
  }));

  // Method to simulate loading data from API
  loadContactData() {
    // Simulate API data with different country/type
    this.emailData.set('john.doe@example.com');
    this.phoneData.set('+44-2079460958');
    this.phoneTypeData.set('work');
    this.countryCodeData.set('+44');
  }

  // Method to handle email changes from child component
  onEmailChange(newEmail: string) {
    this.emailData.set(newEmail);
  }

  // Method to handle phone changes from child component
  onPhoneChange(newPhone: string) {
    this.phoneData.set(newPhone);
  }

  // Method to handle phone type changes from child component
  onPhoneTypeChange(newPhoneType: 'mobile' | 'home' | 'work') {
    this.phoneTypeData.set(newPhoneType);
  }

  // Method to handle country code changes from child component
  onCountryCodeChange(newCountryCode: string) {
    this.countryCodeData.set(newCountryCode);
  }

  // Method to simulate API call with combined data
  saveContact() {
    const payload = this.contactPayload();
    console.log('Saving contact data:', payload);
    // Here you would make your API call
    alert(`Saving contact:\nEmail: ${payload.email}\nPhone: ${payload.phone}\nPhone Type: ${payload.phoneType}\nCountry Code: ${payload.countryCode}`);
  }

  // Method to clear all data
  clearData() {
    this.emailData.set('');
    this.phoneData.set('');
    this.phoneTypeData.set('mobile');
    this.countryCodeData.set('+1');
  }
}