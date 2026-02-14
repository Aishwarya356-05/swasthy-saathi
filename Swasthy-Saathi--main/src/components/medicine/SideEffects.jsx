import React from 'react';

const SideEffects = ({ effects }) => {
    if (!effects || effects.length === 0) return null;

    const getSeverityInfo = (effect) => {
        const lowerEffect = effect.toLowerCase();
        if (lowerEffect.includes('rare') || lowerEffect.includes('severe') || lowerEffect.includes('liver') || lowerEffect.includes('allergic')) {
            return { level: 'serious', color: 'text-danger', bg: 'bg-danger', icon: '🔴' };
        }
        if (lowerEffect.includes('diarrhea') || lowerEffect.includes('rash') || lowerEffect.includes('dizziness')) {
            return { level: 'moderate', color: 'text-warning', bg: 'bg-warning', icon: '🟡' };
        }
        return { level: 'mild', color: 'text-success', bg: 'bg-success', icon: '🟢' };
    };

    return (
        <div>
            <h3 className="font-semibold mb-3">Possible Side Effects</h3>
            <div className="space-y-2">
                {(Array.isArray(effects) ? effects : [effects]).map((effect, i) => {
                    const severity = getSeverityInfo(effect);
                    return (
                        <div
                            key={i}
                            className={`flex items-center gap-3 p-3 ${severity.bg} bg-opacity-5 rounded-xl`}
                        >
                            <span>{severity.icon}</span>
                            <div className="flex-1">
                                <p className="text-sm">{effect}</p>
                            </div>
                            <span className={`text-xs font-medium ${severity.color} capitalize`}>
                                {severity.level}
                            </span>
                        </div>
                    );
                })}
            </div>
            <p className="text-xs text-text-secondary mt-3">
                If you experience any severe or unusual side effects, contact your doctor immediately.
            </p>
        </div>
    );
};

export default SideEffects;
