export interface Response {
    id: number;
    surveyId: number;
    respondentName: string;
    respondentEmail: string;
    submittedAt: Date;
    ipAddress: string;
    answers: ResponseAnswer[];
  }
  
  export interface ResponseAnswer {
    questionId: number;
    questionText: string;
    answerText: string;
  }
  
  export interface ResponseStats {
    totalResponses: number;
    lastResponse?: Date;
    completionRate: number;
  }
  