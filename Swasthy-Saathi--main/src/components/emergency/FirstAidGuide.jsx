import React from 'react';

const firstAidData = [
    {
        situation: 'Chest Pain / Heart Attack',
        icon: '❤️',
        steps: [
            'Have the person sit down and rest',
            'Loosen any tight clothing',
            'If they take nitroglycerin, help them take it',
            'If aspirin is available and no allergy, have them chew one',
            'Call ambulance (108 in India, 911 in US) immediately',
            'If unconscious and not breathing, start CPR'
        ],
        severity: 'critical'
    },
    {
        situation: 'Severe Bleeding',
        icon: '🩸',
        steps: [
            'Apply firm pressure with a clean cloth',
            'Keep the injured area elevated above heart level',
            'Do NOT remove the cloth even if soaked — add more on top',
            'Call emergency services if bleeding doesn\'t stop in 10 minutes',
            'Keep the person warm and calm'
        ],
        severity: 'high'
    },
    {
        situation: 'Choking',
        icon: '😮',
        steps: [
            'Ask "Are you choking?" — if they can\'t speak, act immediately',
            'Stand behind them and wrap arms around waist',
            'Make a fist just above their navel',
            'Give quick upward thrusts (Heimlich maneuver)',
            'Repeat until object comes out or person becomes unconscious',
            'If unconscious, begin CPR and call emergency'
        ],
        severity: 'critical'
    },
    {
        situation: 'Burns',
        icon: '🔥',
        steps: [
            'Cool the burn under cool running water for 10-15 minutes',
            'Do NOT use ice, butter, or toothpaste',
            'Remove jewelry or tight items near burn area',
            'Cover loosely with sterile gauze',
            'Take over-the-counter pain reliever if needed',
            'Seek medical help for large or deep burns'
        ],
        severity: 'medium'
    },
    {
        situation: 'Seizure / Convulsion',
        icon: '⚡',
        steps: [
            'Clear the area of hard or sharp objects',
            'Do NOT hold the person down or put anything in their mouth',
            'Turn them on their side gently',
            'Put something soft under their head',
            'Time the seizure — call 108/911 if it lasts more than 5 minutes',
            'Stay with them until they recover'
        ],
        severity: 'high'
    },
    {
        situation: 'Fainting',
        icon: '💫',
        steps: [
            'Lay the person flat on their back',
            'Elevate their legs about 12 inches',
            'Check for breathing and pulse',
            'Loosen belts, collars, or other restrictive clothing',
            'Do NOT pour water on their face',
            'If they don\'t regain consciousness in 1 minute, call emergency'
        ],
        severity: 'medium'
    }
];

const FirstAidGuide = () => {
    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'critical': return 'border-danger bg-danger';
            case 'high': return 'border-warning bg-warning';
            case 'medium': return 'border-primary bg-primary';
            default: return 'border-success bg-success';
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-danger bg-opacity-10 p-4 rounded-xl">
                <p className="font-semibold text-danger mb-1">🚨 In a real emergency</p>
                <p className="text-sm text-text-secondary">
                    Call <strong>108</strong> (India) or <strong>911</strong> (US) immediately.
                    These guides are for basic first aid while waiting for help.
                </p>
            </div>

            {firstAidData.map((item, index) => (
                <div key={index} className="bg-card rounded-2xl overflow-hidden">
                    <div className={`${getSeverityColor(item.severity)} bg-opacity-10 p-4 border-l-4`}>
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">{item.icon}</span>
                            <div>
                                <h3 className="text-lg font-semibold">{item.situation}</h3>
                                <span className={`text-xs font-medium capitalize ${item.severity === 'critical' ? 'text-danger' :
                                        item.severity === 'high' ? 'text-warning' : 'text-primary'
                                    }`}>
                                    {item.severity} severity
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="p-4">
                        <ol className="space-y-2">
                            {item.steps.map((step, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm">
                                    <span className="w-6 h-6 bg-primary bg-opacity-10 text-primary rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                                        {i + 1}
                                    </span>
                                    <span className="text-text">{step}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FirstAidGuide;
