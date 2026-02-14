import React from 'react';

const VoiceWave = ({ isActive, color = 'text-primary' }) => {
    if (!isActive) return null;

    return (
        <div className={`wave-animation ${color}`}>
            <span></span>
            <span></span>
            <span></span>
        </div>
    );
};

export default VoiceWave;
