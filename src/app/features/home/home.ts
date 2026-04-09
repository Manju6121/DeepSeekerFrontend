import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatItem {
  type: 'user' | 'bot';
  text: string;
  time: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  question = '';
  showChatScreen = false;

  messages: ChatItem[] = [];

  featureCards = [
    'Report Generation',
    'Export Formats',
    'Data Analysis',
    'AI Powered'
  ];

  private definitions: { [key: string]: string } = {
    variable: 'Allocate a space in a memory',
    namespace: 'Collection of class interface',
    class: 'Blueprint for creating objects',
    object: 'Instance of a class',
    method: 'Block of code that performs a task',
    array: 'Collection of similar data items',
    loop: 'Repeats a block of code multiple times',
    string: 'Sequence of characters',
    integer: 'Whole number data type',
    function: 'Reusable block of code'
  };

  send(): void {
    const value = this.question.trim();
    if (!value) return;

    const userText = this.toTitleCase(value);
    const answer = this.getDefinition(value);
    const time = this.getCurrentTime();

    this.showChatScreen = true;

    this.messages.push({
      type: 'user',
      text: userText,
      time
    });

    this.messages.push({
      type: 'bot',
      text: answer,
      time
    });

    this.question = '';
  }

  backToWelcome(): void {
    this.showChatScreen = false;
    this.question = '';
  }

  private getDefinition(word: string): string {
    const key = word.toLowerCase().trim();
    return this.definitions[key] || 'Question Not Found';
  }

  private getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }

  private toTitleCase(value: string): string {
    return value
      .toLowerCase()
      .split(' ')
      .map(x => x.charAt(0).toUpperCase() + x.slice(1))
      .join(' ');
  }
}