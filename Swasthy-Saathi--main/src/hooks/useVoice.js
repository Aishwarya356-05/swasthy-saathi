import { useState, useCallback, useRef } from 'react';
import { isVoiceSupported, startListening, stopListening, speak, stopSpeaking } from '../services/voiceService';

export const useVoice = () => {
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState(null);
    const recognitionRef = useRef(null);

    const supported = isVoiceSupported();

    const listen = useCallback(() => {
        if (!supported) {
            setError('Speech recognition not supported');
            return;
        }

        setIsListening(true);
        setTranscript('');
        setError(null);

        recognitionRef.current = startListening(
            (text, isFinal) => {
                setTranscript(text);
                if (isFinal) {
                    setIsListening(false);
                }
            },
            (err) => {
                setError(err);
                setIsListening(false);
            }
        );
    }, [supported]);

    const stop = useCallback(() => {
        stopListening(recognitionRef.current);
        setIsListening(false);
    }, []);

    const sayText = useCallback((text, options = {}) => {
        setIsSpeaking(true);
        speak(text, {
            ...options,
            onEnd: () => setIsSpeaking(false),
            onError: () => setIsSpeaking(false)
        });
    }, []);

    const stopTalking = useCallback(() => {
        stopSpeaking();
        setIsSpeaking(false);
    }, []);

    return {
        isListening,
        isSpeaking,
        transcript,
        error,
        supported,
        listen,
        stop,
        sayText,
        stopTalking
    };
};

export default useVoice;
