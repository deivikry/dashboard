export interface Student {
  STUDENT_ID: number;
  MAJOR_CATEGORY: string;
  YEAR_OF_STUDY: string;
  PRE_SEMESTER_GPA: number;
  WEEKLY_GENAI_HOURS: number;
  PRIMARY_USE_CASE: string;
  PROMPT_ENGINEERING_SKILL: string;
  TOOL_DIVERSITY: number;
  PAID_SUBSCRIPTION: boolean;
  TRADITIONAL_STUDY_HOURS: number;
  PERCEIVED_AI_DEPENDENCY: number;
  INSTITUTIONAL_POLICY: string;
  ANXIETY_LEVEL_DURING_EXAMS: number;
  POST_SEMESTER_GPA: number;
  SKILL_RETENTION_SCORE: number;
  BURNOUT_RISK_LEVEL: string;
}

export interface KPISummary {
  totalStudents: number;
  avgGPADelta: number;
  avgGenAIHours: number;
  burnoutHighPercent: number;
  avgSkillRetention: number;
  topUseCase: string;
}

export interface GPABymajor {
  MAJOR_CATEGORY: string;
  AVG_PRE_GPA: number;
  AVG_POST_GPA: number;
  AVG_GPA_DELTA: number;
  STUDENT_COUNT: number;
}

export interface BurnoutDistribution {
  BURNOUT_RISK_LEVEL: string;
  COUNT: number;
  PERCENTAGE: number;
}

export interface GenAIHoursDistribution {
  BUCKET: string;
  COUNT: number;
}

export interface StudentsResponse {
  data: Student[];
  total: number;
  page: number;
  pageSize: number;
}