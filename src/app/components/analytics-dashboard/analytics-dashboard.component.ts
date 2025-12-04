import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SurveyService } from '../../services/survey.service';
import { AnalyticsService } from '../../services/analytics.service';
import { Survey, SurveyDetail } from '../../models/survey.model';
import { Response } from '../../models/response.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics-dashboard',
  templateUrl: './analytics-dashboard.component.html',
  styleUrls: ['./analytics-dashboard.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class AnalyticsDashboardComponent implements OnInit {
  survey: SurveyDetail | null = null;
  responses: Response[] = [];
  surveyId: number | null = null;
  loading = false;
  error: string | null = null;
  selectedResponse: Response | null = null;
  showResponseDetail = false;

  totalResponses = 0;
  completionRate = 100;
  lastResponseDate: Date | null = null;

  // store question stats
  questionStats: Map<number, any> = new Map();

  constructor(
    private surveyService: SurveyService,
    private analyticsService: AnalyticsService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.surveyId = params['id'];
      if (this.surveyId) {
        this.loadDashboard();
      }
    });
  }

  loadDashboard(): void {
    if (!this.surveyId) return;

    this.loading = true;
    this.error = null;

    this.surveyService.getSurvey(this.surveyId).subscribe({
      next: (survey) => {
        this.survey = survey;
        this.loadResponses();
      },
      error: () => {
        this.error = 'Failed to load survey';
        this.loading = false;
      }
    });
  }

  loadResponses(): void {
    if (!this.surveyId) return;

    this.analyticsService.getResponses(this.surveyId).subscribe({
      next: (responses) => {
        this.responses = responses;
        this.calculateStats();
        this.calculateQuestionStats();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load responses';
        this.loading = false;
      }
    });
  }

  calculateStats(): void {
    this.totalResponses = this.responses.length;
    if (this.responses.length > 0) {
      this.lastResponseDate = new Date(this.responses[0].submittedAt);
      this.completionRate = 100;
    }
  }

  // FIXED VERSION
  calculateQuestionStats(): void {
    if (!this.survey) return;

    this.survey.questions.forEach(question => {

      const distribution = this.calculateDistribution(
        question.id!,
        question.questionType
      );

      const stats = {
        questionId: question.id,
        questionText: question.questionText,
        type: question.questionType,
        responses: this.responses
          .map(r => r.answers.find(a => a.questionId === question.id)?.answerText || '')
          .filter(a => a),
        
        // Original Map
        distribution: distribution,

        // FIX: Convert Map → Array for Angular *ngFor
        distributionArray: Array.from(distribution.entries())
      };

      this.questionStats.set(question.id!, stats);
    });
  }

  calculateDistribution(questionId: number, type: string): Map<string, number> {
    const distribution = new Map<string, number>();

    this.responses.forEach(response => {
      const answer = response.answers.find(a => a.questionId === questionId);
      if (answer) {
        const count = distribution.get(answer.answerText) || 0;
        distribution.set(answer.answerText, count + 1);
      }
    });

    return distribution;
  }

  // FIX: Needed for *ngFor="let stat of questionStatsArray"
  get questionStatsArray() {
    return Array.from(this.questionStats.values());
  }

  viewResponseDetail(response: Response): void {
    this.selectedResponse = response;
    this.showResponseDetail = true;
  }

  closeResponseDetail(): void {
    this.showResponseDetail = false;
    this.selectedResponse = null;
  }

  getDistributionPercentage(count: number): number {
    return this.totalResponses > 0 ? (count / this.totalResponses) * 100 : 0;
  }

  exportToCsv(): void {
    if (!this.surveyId) return;

    const csv = this.generateCsv();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `survey-responses-${this.surveyId}.csv`;
    link.click();
  }

  generateCsv(): string {
    if (!this.survey) return '';

    const headers = ['Respondent Name', 'Email', 'Submitted At', ...this.survey.questions.map(q => q.questionText)];
    
    const rows = this.responses.map(response => {
      const row = [
        response.respondentName,
        response.respondentEmail,
        new Date(response.submittedAt).toLocaleString()
      ];
      this.survey?.questions.forEach(question => {
        const answer = response.answers.find(a => a.questionId === question.id);
        row.push(answer?.answerText || '');
      });
      return row;
    });

    const csv = [
      headers.map(h => `"${h}"`).join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csv;
  }
}
