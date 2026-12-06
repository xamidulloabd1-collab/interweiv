import Dexie, { type Table } from 'dexie';
import type { CandidateProfile, InterviewSession } from '@/types';

export interface AudioRecord {
  id: string;
  sessionId: string;
  questionId: string;
  blob: Blob;
  mimeType: string;
  durationMs: number;
  createdAt: number;
}

class InterviewAIDB extends Dexie {
  sessions!: Table<InterviewSession, string>;
  profiles!: Table<CandidateProfile, string>;
  audio!: Table<AudioRecord, string>;

  constructor() {
    super('interview-ai');
    this.version(1).stores({
      sessions: 'id, updatedAt, state',
      profiles: 'id, updatedAt',
      audio: 'id, sessionId, questionId, createdAt'
    });
  }
}

export const db = new InterviewAIDB();
