import React, { useState } from 'react';
import { XMarkIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';

const JournalEntry = ({ onClose, currentMood }) => {
  const [entry, setEntry] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleSubmit = () => {
    if (!entry.trim()) {
      toast.error('Please write something');
      return;
    }

    setIsAnalyzing(true);

    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = {
        sentiment: 'anxious',
        intensity: 7,
        keywords: ['stress', 'work', 'deadline'],
        suggestions: [
          'Take a 5-minute break',
          'Try the breathing exercise',
          'Drink some water',
          'Talk to a friend'
        ],
        quote: "This too shall pass. You're doing your best."
      };
      
      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
      toast.success('Journal entry analyzed!');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-3xl max-w-2xl w-full p-6 relative animate-slideIn">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold">Journal Entry</h2>
            {currentMood && (
              <p className="text-text-secondary">
                Feeling {currentMood.label} {currentMood.emoji}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {!analysis ? (
          <>
            {/* Entry Input */}
            <textarea
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
              placeholder="How are you feeling? What's on your mind?"
              className="w-full h-48 p-4 bg-background rounded-2xl border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />

            {/* Prompts */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                "I feel...",
                "Today I'm worried about...",
                "Something that made me smile...",
                "I need help with..."
              ].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => setEntry(prompt + " ")}
                  className="px-3 py-1 bg-background rounded-full text-sm text-text-secondary hover:bg-opacity-80"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={isAnalyzing}
              className="w-full mt-6 bg-primary text-white py-3 rounded-full font-medium hover:bg-opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <div className="wave-animation">
                    <span></span><span></span><span></span>
                  </div>
                  Analyzing...
                </>
              ) : (
                <>
                  <PaperAirplaneIcon className="w-5 h-5" />
                  Analyze Entry
                </>
              )}
            </button>
          </>
        ) : (
          /* Analysis Results */
          <div className="space-y-6">
            {/* Sentiment */}
            <div className="bg-background rounded-2xl p-6 text-center">
              <div className="text-6xl mb-4">
                {analysis.sentiment === 'anxious' ? '😰' : 
                 analysis.sentiment === 'sad' ? '😔' : 
                 analysis.sentiment === 'happy' ? '😊' : '😐'}
              </div>
              <p className="text-2xl font-bold mb-2 capitalize">{analysis.sentiment}</p>
              <p className="text-text-secondary">Intensity: {analysis.intensity}/10</p>
            </div>

            {/* Keywords */}
            <div>
              <h3 className="font-semibold mb-2">Key themes</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.keywords.map((word, i) => (
                  <span key={i} className="px-3 py-1 bg-primary bg-opacity-10 rounded-full text-sm">
                    #{word}
                  </span>
                ))}
              </div>
            </div>

            {/* Suggestions */}
            <div>
              <h3 className="font-semibold mb-2">Suggestions for you</h3>
              <ul className="space-y-2">
                {analysis.suggestions.map((suggestion, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote */}
            <div className="p-4 bg-primary bg-opacity-10 rounded-xl italic">
              "{analysis.quote}"
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setAnalysis(null);
                  setEntry('');
                }}
                className="flex-1 bg-primary text-white py-2 rounded-full"
              >
                Write More
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-card text-text py-2 rounded-full border border-gray-300 dark:border-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JournalEntry;
