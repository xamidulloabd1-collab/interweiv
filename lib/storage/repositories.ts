import { db, type AudioRecord } from './db';
import type { CandidateProfile, InterviewSession } from '@/types';

export const sessionRepo = {
  async save(session: InterviewSession): Promise<void> {
    await db.sessions.put(session);
  },
  async get(id: string): Promise<InterviewSession | undefined> {
    return db.sessions.get(id);
  },
  async list(): Promise<InterviewSession[]> {
    return db.sessions.orderBy('updatedAt').reverse().toArray();
  },
  async remove(id: string): Promise<void> {
    await db.transaction('rw', db.sessions, db.audio, async () => {
      await db.sessions.delete(id);
      await db.audio.where('sessionId').equals(id).delete();
    });
  }
};

export const profileRepo = {
  async save(profile: CandidateProfile): Promise<void> {
    await db.profiles.put(profile);
  },
  async get(id: string): Promise<CandidateProfile | undefined> {
    return db.profiles.get(id);
  },
  async list(): Promise<CandidateProfile[]> {
    return db.profiles.toArray();
  }
};

export const audioRepo = {
  async save(record: AudioRecord): Promise<void> {
    await db.audio.put(record);
  },
  async get(id: string): Promise<AudioRecord | undefined> {
    return db.audio.get(id);
  },
  async remove(id: string): Promise<void> {
    await db.audio.delete(id);
  }
};
