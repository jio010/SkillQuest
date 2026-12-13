export type VerificationStatus = 'not_submitted' | 'pending' | 'approved' | 'revision';

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  role: string;
}

export interface PersonalData {
  fullName: string;
  birthPlace: string;
  birthDate: string;
  nik: string;
  address: string;
  phone: string;
  education: string;
  email: string;
}

export interface UploadedDocument {
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export interface SkillQuestState {
  user: UserProfile;
  isLoggedIn: boolean;
  simulationRegistered: boolean;
  completedTasks: string[];
  assignmentFile: UploadedDocument | null;
  writtenAnswer: string;
  assignmentSubmitted: boolean;
  personalData: PersonalData;
  documents: Record<string, UploadedDocument | null>;
  administrationSubmitted: boolean;
  verificationStatus: VerificationStatus;
}
