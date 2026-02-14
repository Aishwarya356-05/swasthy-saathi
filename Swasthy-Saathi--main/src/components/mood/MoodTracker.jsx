import React, { useState } from 'react';
import { FaceSmileIcon, FaceFrownIcon, HeartIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { MOOD_OPTIONS } from '../../utils/constants';
import MoodChart from './MoodChart';
import BreathingExercise from './BreathingExercise';
import JournalEntry from './JournalEntry';
import { toast } from 'react-toastify';

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]);
  const [showBreathing, setShowBreathing] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    
    const newMoodEntry = {
      ...mood,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    
    setMoodHistory([...moodHistory, newMoodEntry]);
    
    // Analyze mood pattern
    analyzeMood(newMoodEntry);
    
    toast.success(`Mood logged: ${mood.label}`);
  };

  const analyzeMood = (currentMood) => {
    // Simulate AI mood analysis
    setTimeout(() => {
      const recentMoods = moodHistory.slice(-5);
      const stressLevel = recentMoods.filter(m => 
        m.label === 'Stressed' || m.label === 'Anxious'
      ).length;
      
      if (stressLevel >= 3) {
        setAnalysis({
          message: "I notice you've been feeling stressed lately. Would you like to try a breathing exercise?",
          suggestion: "breathing",
          emoji: "😮‍💨"
        });
        toast.info('High stress detected. Try a breathing exercise!');
      } else if (currentMood.label === 'Sad' || currentMood.label === 'Anxious') {
        setAnalysis({
          message: "I'm here for you. Sometimes talking about it helps. Want to journal?",
          suggestion: "journal",
          emoji: "📝"
        });
      } else if (currentMood.label === 'Happy') {
        setAnalysis({
          message: "That's great to hear! Keep up the positive energy!",
          suggestion: "celebrate",
          emoji: "🎉"
        });
      }
    }, 500);
  };

  const getMoodColor = (mood) => {
    const colors = {
      'Happy': 'bg-success',
      'Neutral': 'bg-text-secondary',
      'Sad': 'bg-primary',
      'Stressed': 'bg-warning',
      'Anxious': 'bg-danger',
      'Tired': 'bg-purple-500'
    };
    return colors[mood.label] || 'bg-primary';
  };

  return (
    <div className="space-y-6">
      {/* Mood Selection */}
      <div className="bg-card rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4">How are you feeling right now?</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOOD_OPTIONS.map((mood) => (
            <button
              key={mood.label}
              onClick={() => handleMoodSelect(mood)}
              className={`p-4 rounded-2xl transition transform hover:scale-105 ${
                selectedMood?.label === mood.label
                  ? 'ring-2 ring-primary scale-105'
                  : 'bg-background hover:bg-opacity-80'
              }`}
              style={{ backgroundColor: `${mood.color}20` }}
            >
              <div className="text-4xl mb-2">{mood.emoji}</div>
              <p className="font-medium" style={{ color: mood.color }}>{mood.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* AI Analysis */}
      {analysis && (
        <div className="bg-gradient-to-r from-primary to-purple-500 text-white rounded-2xl p-6 animate-slideIn">
          <div className="flex items-start gap-4">
            <div className="text-4xl">{analysis.emoji}</div>
            <div className="flex-1">
              <p className="text-lg mb-3">{analysis.message}</p>
              {analysis.suggestion === 'breathing' && (
                <button
                  onClick={() => setShowBreathing(true)}
                  className="bg-white text-primary px-6 py-2 rounded-full font-medium hover:bg-opacity-90"
                >
                  Start Breathing Exercise
                </button>
              )}
              {analysis.suggestion === 'journal' && (
                <button
                  onClick={() => setShowJournal(true)}
                  className="bg-white text-primary px-6 py-2 rounded-full font-medium hover:bg-opacity-90"
                >
                  Write in Journal
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => setShowBreathing(true)}
          className="p-6 bg-card rounded-2xl hover:shadow-lg transition group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-opacity-20">
              <SparklesIcon className="w-6 h-6 text-primary" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Breathing Exercise</h3>
              <p className="text-sm text-text-secondary">Calm your mind in 2 minutes</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setShowJournal(true)}
          className="p-6 bg-card rounded-2xl hover:shadow-lg transition group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-success bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-opacity-20">
              <HeartIcon className="w-6 h-6 text-success" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold">Journal Entry</h3>
              <p className="text-sm text-text-secondary">Express your thoughts</p>
            </div>
          </div>
        </button>
      </div>

      {/* Mood Chart */}
      {moodHistory.length > 0 && (
        <MoodChart data={moodHistory} />
      )}

      {/* Modals */}
      {showBreathing && (
        <BreathingExercise onClose={() => setShowBreathing(false)} />
      )}
      
      {showJournal && (
        <JournalEntry 
          onClose={() => setShowJournal(false)}
          currentMood={selectedMood}
        />
      )}
    </div>
  );
};

export default MoodTracker;
