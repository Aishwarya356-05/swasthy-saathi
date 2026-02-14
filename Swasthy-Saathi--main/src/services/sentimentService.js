// Simple keyword-based sentiment analysis for journal entries
const POSITIVE_WORDS = [
    'happy', 'joy', 'grateful', 'thankful', 'excited', 'love', 'wonderful',
    'great', 'amazing', 'blessed', 'calm', 'peaceful', 'content', 'smile',
    'laugh', 'hope', 'confident', 'proud', 'motivated', 'energized'
];

const NEGATIVE_WORDS = [
    'sad', 'depressed', 'anxious', 'worried', 'stressed', 'tired', 'exhausted',
    'angry', 'frustrated', 'lonely', 'hopeless', 'overwhelmed', 'pain', 'fear',
    'cry', 'hate', 'terrible', 'awful', 'miserable', 'empty'
];

const CRISIS_WORDS = [
    'suicide', 'kill myself', 'die', 'end it all', 'can\'t go on',
    'self harm', 'hurt myself', 'worthless', 'no point', 'give up'
];

export const analyzeSentiment = (text) => {
    if (!text) return { sentiment: 'neutral', score: 0, intensity: 0 };

    const lower = text.toLowerCase();
    const words = lower.split(/\s+/);

    // Check for crisis keywords first
    const isCrisis = CRISIS_WORDS.some(kw => lower.includes(kw));
    if (isCrisis) {
        return {
            sentiment: 'crisis',
            score: -10,
            intensity: 10,
            isCrisis: true,
            message: 'I\'m worried about you. Please reach out to the Suicide & Crisis Lifeline at 988.'
        };
    }

    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
        if (POSITIVE_WORDS.includes(word)) positiveCount++;
        if (NEGATIVE_WORDS.includes(word)) negativeCount++;
    });

    const totalEmotionWords = positiveCount + negativeCount;
    const score = positiveCount - negativeCount;

    let sentiment = 'neutral';
    if (score > 1) sentiment = 'positive';
    else if (score > 0) sentiment = 'slightly_positive';
    else if (score < -1) sentiment = 'negative';
    else if (score < 0) sentiment = 'slightly_negative';

    const intensity = totalEmotionWords > 0
        ? Math.min(Math.round((totalEmotionWords / words.length) * 20), 10)
        : 1;

    return {
        sentiment,
        score,
        intensity,
        isCrisis: false,
        positiveWords: positiveCount,
        negativeWords: negativeCount,
        keywords: words.filter(w => POSITIVE_WORDS.includes(w) || NEGATIVE_WORDS.includes(w))
    };
};

export const getSuggestions = (sentiment) => {
    const suggestions = {
        positive: [
            'Keep up the positive energy!',
            'Consider journaling what made your day good',
            'Share your positivity with someone you care about'
        ],
        slightly_positive: [
            'You\'re on the right track!',
            'Try a gratitude exercise to boost your mood',
            'A short walk can amplify good feelings'
        ],
        neutral: [
            'Try a 2-minute breathing exercise',
            'Listen to some calming music',
            'Write down 3 things you\'re grateful for'
        ],
        slightly_negative: [
            'It\'s okay to have tough days',
            'Try the breathing exercise in the app',
            'Talking to a friend can help lighten your mood',
            'Consider a 10-minute walk outdoors'
        ],
        negative: [
            'I\'m sorry you\'re feeling this way',
            'Try the guided breathing exercise',
            'Consider talking to a counselor or trusted person',
            'Remember: this feeling is temporary',
            'Take it one step at a time'
        ],
        crisis: [
            'You are not alone',
            'Please call the Suicide & Crisis Lifeline: 988',
            'iCall helpline (India): 022-25521111',
            'Reach out to someone you trust right now'
        ]
    };

    return suggestions[sentiment] || suggestions.neutral;
};

export default {
    analyzeSentiment,
    getSuggestions
};
