import { Routes } from '@angular/router';
import { SurveyListComponent } from './components/survey-list/survey-list.component';
import { SurveyBuilderComponent } from './components/survey-builder/survey-builder.component';

export const routes: Routes = [
  { path: '', redirectTo: '/surveys', pathMatch: 'full' },
  { path: 'surveys', component: SurveyListComponent },
  { path: 'surveys/:id/edit', component: SurveyBuilderComponent },
  { path: '**', redirectTo: '/surveys' }
];
