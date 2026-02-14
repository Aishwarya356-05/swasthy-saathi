import { EMERGENCY_KEYWORDS, URGENT_KEYWORDS } from '../utils/emergencyKeywords';

export const HELPLINES = {
    india: [
        { name: 'Ambulance', number: '108', type: 'emergency' },
        { name: 'Police', number: '100', type: 'emergency' },
        { name: 'Fire', number: '101', type: 'emergency' },
        { name: 'Suicide Prevention (iCall)', number: '022-25521111', type: 'mental_health' },
        { name: 'Vandrevala Foundation', number: '1860-2662-345', type: 'mental_health' },
        { name: 'Women Helpline', number: '1091', type: 'safety' }
    ],
    us: [
        { name: 'Emergency', number: '911', type: 'emergency' },
        { name: 'Suicide & Crisis Lifeline', number: '988', type: 'mental_health' },
        { name: 'Poison Control', number: '1-800-222-1222', type: 'emergency' },
        { name: 'SAMHSA Helpline', number: '1-800-662-4357', type: 'mental_health' }
    ]
};

export const detectEmergency = (text) => {
    if (!text) return { isEmergency: false, isUrgent: false, keywords: [] };

    const lower = text.toLowerCase();
    const foundEmergency = EMERGENCY_KEYWORDS.filter(kw => lower.includes(kw.toLowerCase()));
    const foundUrgent = URGENT_KEYWORDS.filter(kw => lower.includes(kw.toLowerCase()));

    return {
        isEmergency: foundEmergency.length > 0,
        isUrgent: foundUrgent.length > 0,
        keywords: [...foundEmergency, ...foundUrgent]
    };
};

export const getEmergencyResponse = (keywords) => {
    const responses = {
        'chest pain': 'If you have chest pain, sit down, loosen clothing, and call 108/911 immediately.',
        'heart attack': 'Call emergency services (108/911) NOW. Chew an aspirin if available and not allergic.',
        'suicide': 'You are not alone. Please call the Suicide & Crisis Lifeline at 988 or iCall at 022-25521111 right now.',
        'kill myself': 'I\'m here for you. Please reach out to the Suicide & Crisis Lifeline at 988. You matter.',
        'can\'t breathe': 'Sit upright. Try to stay calm. Call 108/911. If you have an inhaler, use it now.',
        'severe pain': 'Severe pain needs medical attention. Please call your doctor or go to the nearest emergency room.',
        'bleeding heavily': 'Apply firm pressure with a clean cloth. Elevate the area. Call 108/911 if it doesn\'t stop.'
    };

    for (const keyword of keywords) {
        if (responses[keyword]) return responses[keyword];
    }

    return 'This may be a medical emergency. Please call 108 (India) or 911 (US) immediately. Stay calm and get help.';
};

export const shareLocation = async () => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported'));
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    accuracy: position.coords.accuracy
                });
            },
            (error) => reject(error),
            { enableHighAccuracy: true, timeout: 10000 }
        );
    });
};

export default {
    detectEmergency,
    getEmergencyResponse,
    shareLocation,
    HELPLINES
};
