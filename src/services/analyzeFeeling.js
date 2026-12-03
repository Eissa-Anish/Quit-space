import { FORCE_ERROR } from '../config/ai.js';

const CRISIS_KEYWORDS = [
  'suicide',
  'kill myself',
  'end it all',
  'self harm',
  'self-harm',
];

const MOOD_RESPONSES = {
  anxious: {
    message:
      'It sounds like your mind has been carrying a lot of tension lately. Take a slow breath right here—you do not have to solve everything at once.',
    reflection:
      'What is one small thing in this moment that feels steady and safe?',
  },
  lonely: {
    message:
      'Feeling disconnected can weigh heavily on the heart, even when the world is busy around you. Give yourself the same warmth you would offer a dear friend.',
    reflection:
      'What is one gentle way you can be kind to your own company today?',
  },
  sad: {
    message:
      'Heavy feelings deserve space rather than being rushed away. Let yourself soften into this moment without needing to pretend everything is fine.',
    reflection:
      'What quiet comfort would feel most supportive to you right now?',
  },
  happy: {
    message:
      'There is a bright lightness in your words today, and it is worth savoring. Let yourself enjoy this warmth without worrying about how long it will last.',
    reflection:
      'What small detail from today do you want to remember later this week?',
  },
  lost: {
    message:
      'Not having clear answers right now does not mean you are failing; it simply means you are in between chapters. Clarity often arrives one small step at a time.',
    reflection:
      'If you set aside outside expectations for a minute, what feels most honest to you?',
  },
  curious: {
    message:
      'There is a thoughtful openness in what you shared, like standing at the edge of something new. Stay with that quiet sense of wonder and see where it leads.',
    reflection:
      'What question or idea is gently tugging at your attention today?',
  },
};

const KEYWORD_RULES = [
  { mood: 'anxious', keywords: ['tired', 'worried', 'scared'] },
  { mood: 'lonely', keywords: ['alone'] },
  { mood: 'sad', keywords: ['sad', 'cry'] },
  { mood: 'happy', keywords: ['excited', 'great'] },
  { mood: 'lost', keywords: ['stuck', 'confused', "don't know", 'dont know'] },
];

/**
 * Temporary fake mood-detection service.
 * Resolves after 1 second with { mood, message, reflection, crisis }.
 */
export function analyzeFeeling(text) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (FORCE_ERROR) {
        reject(new Error('Simulated error'));
        return;
      }

      const normalized = String(text || '').toLowerCase();

      const isCrisis = CRISIS_KEYWORDS.some((kw) => normalized.includes(kw));
      if (isCrisis) {
        resolve({
          mood: null,
          message: '',
          reflection: '',
          crisis: true,
        });
        return;
      }

      let detectedMood = 'curious';
      for (const rule of KEYWORD_RULES) {
        if (rule.keywords.some((kw) => normalized.includes(kw))) {
          detectedMood = rule.mood;
          break;
        }
      }

      const content = MOOD_RESPONSES[detectedMood] || MOOD_RESPONSES.curious;
      resolve({
        mood: detectedMood,
        message: content.message,
        reflection: content.reflection,
        crisis: false,
      });
    }, 1000);
  });
}
