import type { Mood } from '../types';

export interface AnalyzeFeelingResult {
  mood: Mood | null;
  message: string;
  reflection: string;
  crisis: boolean;
}

export declare function analyzeFeeling(text: string): Promise<AnalyzeFeelingResult>;
