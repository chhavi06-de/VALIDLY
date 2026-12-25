// Starting assumptions, not validated numbers. Tune them with real campaign data.
const MIN_VIEWS = 100;
const MIN_INTENTS = 30;
const MIN_VARIANT_INTENTS = 10;

// target = the rate (per view) that earns full marks for that signal
const SIGNALS = {
  likes: { weight: 0.1, target: 0.2 },
  comments: { weight: 0.15, target: 0.05 },
  votes: { weight: 0.2, target: 0.3 },
  waitlist: { weight: 0.25, target: 0.05 },
};
const INTENT_WEIGHT = 0.3;
const INTENT_VALUE = { DEFINITELY: 1, PROBABLY: 0.6, MAYBE: 0.25, NO: 0 };

const countIntents = (intents) => Object.values(intents).reduce((a, b) => a + b, 0);

const intentScore = (intents) => {
  const n = countIntents(intents);
  if (!n) return 0;
  return Object.entries(intents).reduce((sum, [level, c]) => sum + INTENT_VALUE[level] * c, 0) / n;
};

export function scoreDemand({ totals, variants }) {
  const { views } = totals;
  const responses = variants.reduce((sum, v) => sum + countIntents(v.intents), 0);

  // Judge the best variant, so testing a high price doesn't drag the whole score down.
  const eligible = variants.filter((v) => countIntents(v.intents) >= MIN_VARIANT_INTENTS);
  const best = [...eligible].sort((a, b) => intentScore(b.intents) - intentScore(a.intents))[0];
  const pooled = variants.reduce(
    (sum, v) => sum + intentScore(v.intents) * countIntents(v.intents),
    0
  );
  const intent = best ? intentScore(best.intents) : responses ? pooled / responses : 0;

  let score = intent * INTENT_WEIGHT;
  for (const [key, { weight, target }] of Object.entries(SIGNALS)) {
    const rate = views ? totals[key] / views : 0;
    score += Math.min(rate / target, 1) * weight;
  }
  score = Math.round(score * 100);

  const sample = { views, minViews: MIN_VIEWS, responses, minResponses: MIN_INTENTS };

  if (views < MIN_VIEWS || responses < MIN_INTENTS) {
    return { verdict: 'INCONCLUSIVE', score: null, confidence: 'Low', warning: null, sample };
  }

  const likedNotWanted = totals.likes / views >= 0.1 && totals.waitlist / views < 0.01;
  let verdict = score >= 65 ? 'STRONG' : score >= 40 ? 'MODERATE' : 'WEAK';
  if (likedNotWanted && verdict === 'STRONG') verdict = 'MODERATE';

  return {
    verdict,
    score,
    confidence: responses >= 100 ? 'High' : 'Medium',
    warning: likedNotWanted ? 'People like it, but very few joined the waitlist.' : null,
    sample,
  };
}