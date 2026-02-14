// Voice service wrapping the Web Speech API

const SpeechRecognition = typeof window !== 'undefined'
    ? (window.SpeechRecognition || window.webkitSpeechRecognition)
    : null;

const SpeechSynthesis = typeof window !== 'undefined'
    ? window.speechSynthesis
    : null;

export const isVoiceSupported = () => {
    return !!SpeechRecognition;
};

export const isSpeechSynthesisSupported = () => {
    return !!SpeechSynthesis;
};

export const startListening = (onResult, onError, options = {}) => {
    if (!SpeechRecognition) {
        onError?.('Speech recognition not supported in this browser');
        return null;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = options.continuous || false;
    recognition.interimResults = options.interimResults || true;
    recognition.lang = options.lang || 'en-US';

    recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
            .map(result => result[0].transcript)
            .join('');
        const isFinal = event.results[event.results.length - 1].isFinal;
        onResult?.(transcript, isFinal);
    };

    recognition.onerror = (event) => {
        onError?.(event.error);
    };

    recognition.start();
    return recognition;
};

export const stopListening = (recognition) => {
    if (recognition) {
        recognition.stop();
    }
};

export const speak = (text, options = {}) => {
    if (!SpeechSynthesis) return;

    // Cancel any ongoing speech
    SpeechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || 0.9;
    utterance.pitch = options.pitch || 1;
    utterance.volume = options.volume || 1;
    utterance.lang = options.lang || 'en-US';

    // Try to use a natural-sounding voice
    const voices = SpeechSynthesis.getVoices();
    const preferredVoice = voices.find(v =>
        v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Natural')
    );
    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }

    utterance.onend = options.onEnd || null;
    utterance.onerror = options.onError || null;

    SpeechSynthesis.speak(utterance);
    return utterance;
};

export const stopSpeaking = () => {
    SpeechSynthesis?.cancel();
};

export default {
    isVoiceSupported,
    isSpeechSynthesisSupported,
    startListening,
    stopListening,
    speak,
    stopSpeaking
};
