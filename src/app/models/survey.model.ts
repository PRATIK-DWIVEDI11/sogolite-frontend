export interface Survey {
    id: number;
    title: string;
    description: string;
    createdAt: Date;
    isPublished: boolean;
    shareToken: string;
    totalResponses: number;
    questionCount: number;
  }
  
  export interface Question {
    id?: number;
    questionText: string;
    questionType: 'ShortText' | 'LongText' | 'MultipleChoice' | 'Checkbox' | 'Rating' | 'Dropdown';
    order: number;
    isRequired: boolean;
    options?: string; // JSON array for multiple choice
  }
  
  export interface SurveyDetail extends Survey {
    questions: Question[];
  }
  
  export interface CreateSurveyRequest {
    title: string;
    description: string;
  }
  
  export interface CreateQuestionRequest {
    questionText: string;
    questionType: string;
    order: number;
    isRequired: boolean;
    options?: string;
  }
  