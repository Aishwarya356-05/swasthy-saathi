import React from 'react';
import { MicrophoneIcon } from '@heroicons/react/24/solid';

const VoiceButton = ({ isListening, onClick, size = 'md' }) => {
    const sizeClasses = {
        sm: 'w-10 h-10',
        md: 'w-14 h-14',
        lg: 'w-20 h-20'
    };

    const iconSizes = {
        sm: 'w-5 h-5',
        md: 'w-6 h-6',
        lg: 'w-8 h-8'
    };

    return (
        <button
            onClick={onClick}
            className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-all shadow-lg ${isListening
                    ? 'bg-danger text-white animate-pulse scale-110'
                    : 'bg-primary text-white hover:scale-105 hover:shadow-xl'
                }`}
            aria-label={isListening ? 'Stop listening' : 'Start listening'}
        >
            <MicrophoneIcon className={iconSizes[size]} />
        </button>
    );
};

export default VoiceButton;
