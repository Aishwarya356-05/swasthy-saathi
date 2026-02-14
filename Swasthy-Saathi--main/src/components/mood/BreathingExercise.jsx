import React, { useState, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const BreathingExercise = ({ onClose }) => {
  const [phase, setPhase] = useState('inhale');
  const [count, setCount] = useState(4);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    let timer;
    if (isActive) {
      timer = setInterval(() => {
        setCount(prev => {
          if (prev === 1) {
            // Change phase
            setPhase(current => {
              switch(current) {
                case 'inhale': return 'hold';
                case 'hold': return 'exhale';
                case 'exhale': 
                  setCycles(c => c + 1);
                  return 'inhale';
                default: return 'inhale';
              }
            });
            return phase === 'exhale' ? 4 : 
                   phase === 'inhale' ? 4 : 
                   phase === 'hold' ? 4 : 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, phase]);

  const getPhaseText = () => {
    switch(phase) {
      case 'inhale': return 'Breathe In';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out';
      default: return 'Ready';
    }
  };

  const getPhaseColor = () => {
    switch(phase) {
      case 'inhale': return 'bg-primary';
      case 'hold': return 'bg-warning';
      case 'exhale': return 'bg-success';
      default: return 'bg-card';
    }
  };

  const getCircleSize = () => {
    switch(phase) {
      case 'inhale': return 'scale-110';
      case 'hold': return 'scale-100';
      case 'exhale': return 'scale-90';
      default: return 'scale-100';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-3xl max-w-md w-full p-6 relative animate-slideIn">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Breathing Exercise</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Breathing Circle */}
        <div className="flex flex-col items-center justify-center py-8">
          <div
            className={`w-48 h-48 rounded-full ${getPhaseColor()} bg-opacity-20 
              flex items-center justify-center transition-all duration-1000 ${getCircleSize()}`}
          >
            <div className="text-center">
              <p className="text-4xl font-bold mb-2">{count}</p>
              <p className="text-lg font-medium">{getPhaseText()}</p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="text-center mb-6">
          <p className="text-text-secondary">
            {phase === 'inhale' && "Breathe in slowly through your nose"}
            {phase === 'hold' && "Hold your breath"}
            {phase === 'exhale' && "Exhale gently through your mouth"}
          </p>
          <p className="text-sm text-text-secondary mt-2">Cycles completed: {cycles}</p>
        </div>

        {/* Controls */}
        <div className="flex gap-4">
          <button
            onClick={() => setIsActive(!isActive)}
            className="flex-1 bg-primary text-white py-3 rounded-full font-medium hover:bg-opacity-90"
          >
            {isActive ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => {
              setIsActive(false);
              setPhase('inhale');
              setCount(4);
              setCycles(0);
            }}
            className="flex-1 bg-card text-text py-3 rounded-full font-medium border border-gray-300 dark:border-gray-600"
          >
            Reset
          </button>
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 bg-primary bg-opacity-10 rounded-xl">
          <p className="text-sm">
            💡 Tip: Try to focus only on your breath. If your mind wanders, 
            gently bring it back to counting.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BreathingExercise;
