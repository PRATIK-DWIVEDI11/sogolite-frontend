import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Survey {
  id: number;
  title: string;
  description: string;
  questionCount: number;
  isPublished: boolean;
  createdAt: Date;
}

@Component({
  selector: 'app-survey-list',
  templateUrl: './survey-list.component.html',
  styleUrls: ['./survey-list.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule]
})
export class SurveyListComponent implements OnInit {
  surveys: Survey[] = [];
  newSurveyTitle = '';
  newSurveyDescription = '';
  showCreateForm = false;
  nextId = 4;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.loadMockData();
  }

  loadMockData(): void {
    this.surveys = [
      {
        id: 1,
        title: 'Customer Satisfaction Survey',
        description: 'Help us improve our service',
        questionCount: 3,
        isPublished: true,
        createdAt: new Date('2025-12-01')
      },
      {
        id: 2,
        title: 'Product Feedback',
        description: 'Tell us what you think about our product',
        questionCount: 2,
        isPublished: false,
        createdAt: new Date('2025-12-02')
      },
      {
        id: 3,
        title: 'Employee Engagement',
        description: 'Internal survey for employees',
        questionCount: 5,
        isPublished: true,
        createdAt: new Date('2025-12-03')
      }
    ];
  }

  createSurvey(): void {
    if (!this.newSurveyTitle.trim()) {
      alert('Survey title is required');
      return;
    }

    const newSurvey: Survey = {
      id: this.nextId++,
      title: this.newSurveyTitle,
      description: this.newSurveyDescription,
      questionCount: 0,
      isPublished: false,
      createdAt: new Date()
    };

    this.surveys.push(newSurvey);
    this.newSurveyTitle = '';
    this.newSurveyDescription = '';
    this.showCreateForm = false;
  }

  editSurvey(id: number): void {
    this.router.navigate(['/surveys', id, 'edit']);
  }

  deleteSurvey(id: number): void {
    if (confirm('Are you sure you want to delete this survey?')) {
      this.surveys = this.surveys.filter(s => s.id !== id);
    }
  }

  publishSurvey(id: number): void {
    const survey = this.surveys.find(s => s.id === id);
    if (survey) {
      survey.isPublished = !survey.isPublished;
    }
  }
}
