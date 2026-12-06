import type { InterviewQuestion, PracticeAssessment } from '@/types';

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function assessAnswer(question: InterviewQuestion, answerText: string): PracticeAssessment {
  const normalized = normalize(answerText);
  const matched: string[] = [];
  const missing: string[] = [];

  for (const concept of question.expectedConcepts) {
    const tokens = normalize(concept).split(' ').filter(Boolean);
    const hit = tokens.every((t) => normalized.includes(t));
    if (hit) matched.push(concept);
    else missing.push(concept);
  }

  const conceptCoverage = question.expectedConcepts.length ? matched.length / question.expectedConcepts.length : 0;
  const wordCount = answerText.trim().split(/\s+/).filter(Boolean).length;
  const completeness = Math.min(1, wordCount / 60);
  const hasExample = /\b(for example|masalan|например|e\.g\.|instance)\b/i.test(answerText);
  const organized = /\b(first|second|finally|because|therefore|shuning uchun|во-первых|во-вторых)\b/i.test(answerText);

  const score = Math.round(
    (conceptCoverage * 0.4 + completeness * 0.3 + (hasExample ? 1 : 0) * 0.2 + (organized ? 1 : 0) * 0.1) * 100
  );

  const suggestions: string[] = [];
  if (conceptCoverage < 0.5) suggestions.push('Cover more of the expected concepts listed below.');
  if (wordCount < 40) suggestions.push('Elaborate further — aim for 60+ words.');
  if (!hasExample) suggestions.push('Include a concrete example to strengthen your answer.');
  if (!organized) suggestions.push('Use a clear structure (first / second / finally).');

  return {
    mode: 'demo-local',
    score,
    matchedConcepts: matched,
    missingConcepts: missing,
    suggestions: suggestions.length ? suggestions : ['Good coverage of the expected concepts.'],
    limitations: 'Scores are computed by local keyword matching for practice only — not a hiring decision.'
  };
}
