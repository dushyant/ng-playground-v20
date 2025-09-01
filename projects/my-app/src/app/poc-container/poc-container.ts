import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PocNavigationComponent } from '../poc-navigation/poc-navigation';
import { ContactInfoComponent } from '../pocs/contact-info-poc/contact-info/contact-info';

@Component({
  selector: 'app-poc-container',
  imports: [CommonModule, PocNavigationComponent, ContactInfoComponent],
  templateUrl: './poc-container.html',
  styleUrl: './poc-container.css'
})
export class PocContainerComponent {
  // Signal to track current active POC
  currentPoc = signal<string>('contact-info');

  // Handle POC navigation changes
  onPocChanged(pocId: string) {
    this.currentPoc.set(pocId);
    console.log('Switched to POC:', pocId);
  }

  // Get POC display information
  getPocInfo(pocId: string) {
    const pocInfoMap: Record<string, {title: string, description: string}> = {
      'contact-info': {
        title: 'Contact Info with Signals',
        description: 'Demonstrates parent-child communication using Angular signals with real-time validation and country code selection.'
      },
    };

    return pocInfoMap[pocId] || { title: 'Unknown POC', description: 'POC not found' };
  }

  // Check if POC is available
  isPocAvailable(pocId: string): boolean {
    return pocId === 'contact-info'; // Only contact-info is implemented
  }
}