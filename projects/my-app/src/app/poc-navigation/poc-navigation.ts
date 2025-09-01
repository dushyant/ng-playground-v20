import { Component, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PocSection {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'signals' | 'forms' | 'routing' | 'http' | 'animation' | 'other';
}

@Component({
  selector: 'app-poc-navigation',
  imports: [CommonModule],
  templateUrl: './poc-navigation.html',
  styleUrl: './poc-navigation.css'
})
export class PocNavigationComponent {
  // Signal for current active POC
  activePoc = signal<string>('contact-info');
  
  // Output to notify parent of POC changes
  pocChanged = output<string>();

  // Available POC sections
  pocSections: PocSection[] = [
    {
      id: 'contact-info',
      title: 'Contact Info with Signals',
      description: 'Parent-child communication using Angular signals with form validation',
      icon: '📞',
      category: 'signals'
    },
  ];

  // Categories for grouping
  categories = [
    { id: 'signals', name: 'Signals & Reactivity', color: '#6366f1' },
  ];

  // Get POCs by category
  getPocsByCategory(categoryId: string): PocSection[] {
    return this.pocSections.filter(poc => poc.category === categoryId);
  }

  // Select a POC
  selectPoc(pocId: string) {
    this.activePoc.set(pocId);
    this.pocChanged.emit(pocId);
  }

  // Check if POC is available
  isPocAvailable(pocId: string): boolean {
    return pocId === 'contact-info'; // Only contact-info is available for now
  }

  // Get category color
  getCategoryColor(categoryId: string): string {
    return this.categories.find(cat => cat.id === categoryId)?.color || '#6b7280';
  }
}