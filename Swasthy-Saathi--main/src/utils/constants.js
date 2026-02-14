// Mood options used by MoodTracker component
export const MOOD_OPTIONS = [
    { label: 'Happy', emoji: '😊', color: '#34C759', value: 5 },
    { label: 'Neutral', emoji: '😐', color: '#8E8E93', value: 3 },
    { label: 'Sad', emoji: '😢', color: '#007AFF', value: 2 },
    { label: 'Stressed', emoji: '😰', color: '#FF9500', value: 1 },
    { label: 'Anxious', emoji: '😟', color: '#FF3B30', value: 1 },
    { label: 'Tired', emoji: '😴', color: '#AF52DE', value: 2 }
];

// App configuration
export const APP_CONFIG = {
    name: 'Swasthy Saathi',
    tagline: 'Your AI Health Companion',
    version: '1.0.0'
};

// Emergency numbers
export const EMERGENCY_NUMBERS = {
    india: {
        ambulance: '108',
        police: '100',
        fire: '101',
        suicideHelpline: '988',
        womenHelpline: '1091'
    },
    us: {
        emergency: '911',
        suicideCrisis: '988',
        poisonControl: '1-800-222-1222'
    }
};

// Report status types
export const REPORT_STATUS = {
    NORMAL: 'normal',
    BORDERLINE: 'borderline',
    ABNORMAL: 'abnormal'
};

// Severity levels
export const SEVERITY_LEVELS = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
    CRITICAL: 'critical'
};
