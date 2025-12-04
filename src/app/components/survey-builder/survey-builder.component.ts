import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';

interface Question {
  id: number;
  questionText: string;
  questionType: string;
  order: number;
  isRequired: boolean;
}

interface Survey {
  id: number;
  title: string;
  description: string;
  questions: Question[];
}

@Component({
  selector: 'app-survey-builder',
  templateUrl: './survey-builder.component.html',
  styleUrls: ['./survey-builder.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule]
})
export class SurveyBuilderComponent implements OnInit {
  survey: Survey | null = null;
  surveyId: number | null = null;
  newQuestion = '';
  questionType = 'ShortText';
  isRequired = false;
  editingId: number | null = null;

  questionTypes = [
    'ShortText',
    'LongText',
    'MultipleChoice',
    'Rating'
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.surveyId = params['id'];
      this.loadSurvey();
    });
  }

  loadSurvey(): void {
    // Mock data
    this.survey = {
      id: this.surveyId || 1,
      title: 'Sample Survey',
      description: 'This is a sample survey',
      questions: [
        { id: 1, questionText: 'How satisfied are you?', questionType: 'Rating', order: 0, isRequired: true },
        { id: 2, questionText: 'What is your name?', questionType: 'ShortText', order: 1, isRequired: false }
      ]
    };
  }

  addQuestion(): void {
    if (!this.newQuestion.trim() || !this.survey) return;

    const question: Question = {
      id: Date.now(),
      questionText: this.newQuestion,
      questionType: this.questionType,
      order: this.survey.questions.length,
      isRequired: this.isRequired
    };

    this.survey.questions.push(question);
    this.newQuestion = '';
    this.questionType = 'ShortText';
    this.isRequired = false;
  }

  deleteQuestion(id: number): void {
    if (this.survey) {
      this.survey.questions = this.survey.questions.filter(q => q.id !== id);
    }
  }

  drop(event: CdkDragDrop<Question[]>): void {
    if (this.survey) {
      moveItemInArray(this.survey.questions, event.previousIndex, event.currentIndex);
    }
  }

  back(): void {
    this.router.navigate(['/surveys']);
  }
}
