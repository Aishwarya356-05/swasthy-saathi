import React, { useState, useRef, useEffect } from 'react';
import { MicrophoneIcon, PaperAirplaneIcon, DocumentIcon } from '@heroicons/react/24/solid';
import { toast } from 'react-toastify';
import { chatWithHealthAssistant, analyzeUploadedFile } from '../../services/geminiApi';
import { isVoiceSupported, startListening, stopListening } from '../../services/voiceService';

const VoiceAssistant = () => {
  const [messages, setMessages] = useState([
    {
      type: 'ai',
      text: "Hello! I'm Swasthy Saathi, your AI health assistant. 🏥\n\nYou can ask me about:\n• Symptoms & precautions\n• Medicine information & dosages\n• Home remedies\n• When to see a doctor\n\nType, speak, or upload a medical document!"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const fileInputRef = useRef(null);

  // Build conversation history for context
  const getConversationHistory = () => {
    return messages
      .filter((_, i) => i > 0) // skip the greeting
      .map(msg => ({
        role: msg.type === 'user' ? 'user' : 'model',
        text: msg.text
      }));
  };

  // Auto-scroll
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // ─── Real voice recognition ───
  const toggleListening = () => {
    if (isListening) {
      // Stop
      stopListening(recognitionRef.current);
      setIsListening(false);
      return;
    }

    if (!isVoiceSupported()) {
      toast.error('Voice recognition not supported. Try Chrome or Edge.');
      return;
    }

    setIsListening(true);
    toast.info('🎙️ Listening... Speak now');

    recognitionRef.current = startListening(
      (transcript, isFinal) => {
        if (isFinal) {
          setIsListening(false);
          if (transcript.trim()) {
            handleSendMessage(transcript.trim());
          }
        } else {
          // Show interim results in input
          setInputText(transcript);
        }
      },
      (error) => {
        console.error('Voice error:', error);
        setIsListening(false);
        if (error === 'no-speech') {
          toast.warning('No speech detected. Try again.');
        } else {
          toast.error('Voice recognition error. Please type instead.');
        }
      },
      { continuous: false, interimResults: true, lang: 'en-US' }
    );
  };

  // ─── Send message with real Gemini AI ───
  const handleSendMessage = async (text) => {
    if (!text.trim() || isProcessing) return;

    const userMessage = { type: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsProcessing(true);

    try {
      const conversationHistory = getConversationHistory();
      const aiResponse = await chatWithHealthAssistant(text, conversationHistory);

      setMessages(prev => [...prev, { type: 'ai', text: aiResponse }]);
    } catch (error) {
      console.error('AI response error:', error);
      // Fallback: provide a helpful response even if API fails
      const fallbackResponse = getFallbackResponse(text);
      setMessages(prev => [...prev, { type: 'ai', text: fallbackResponse }]);
    } finally {
      setIsProcessing(false);
    }
  };

  // ─── Fallback response when API fails ───
  const getFallbackResponse = (text) => {
    const lower = text.toLowerCase();

    if (lower.includes('headache') && (lower.includes('vomit') || lower.includes('nausea'))) {
      return `I understand you have a headache with vomiting. Here's what may help:

**Possible Causes:**
• Migraine, food poisoning, viral infection, or dehydration

**Immediate Precautions:**
• Rest in a dark, quiet room
• Stay hydrated — sip water or ORS slowly
• Avoid heavy/oily food
• Apply a cold compress on your forehead

**Commonly Used Medicines:**
• **Paracetamol (Dolo 650 / Crocin)** — 1 tablet for headache, every 6 hours
• **Domperidone (Domstal 10mg)** — 1 tablet before meals for vomiting
• **ORS solution** — for rehydration

**⚠️ See a doctor immediately if:**
• Severe or sudden worst headache of your life
• High fever (>103°F) with stiff neck
• Vomiting blood or continuous vomiting >24 hours
• Blurred vision or confusion

*Disclaimer: I'm an AI assistant. Please consult a doctor for proper diagnosis.*`;
    }

    if (lower.includes('headache')) {
      return `For headaches, here are some tips:

**Immediate Relief:**
• Rest in a quiet, dark room
• Stay hydrated — drink water
• Apply cold/warm compress on forehead or neck

**Common Medicines:**
• **Paracetamol (Dolo 650)** — 1 tablet every 6 hours
• **Ibuprofen (Brufen 400mg)** — 1 tablet with food, every 8 hours

**⚠️ See a doctor if:**
• Headache is severe or doesn't improve in 24 hours
• Accompanied by fever, neck stiffness, or vision changes

*Disclaimer: I'm an AI assistant. Always consult a doctor for persistent symptoms.*`;
    }

    if (lower.includes('fever')) {
      return `For fever, here's what you can do:

**Home Remedies:**
• Rest well and stay hydrated
• Use a damp cloth on your forehead
• Wear light, comfortable clothing

**Common Medicines:**
• **Paracetamol (Crocin/Dolo 650)** — 1 tablet every 6 hours
• Do NOT exceed 4 tablets in 24 hours

**⚠️ See a doctor if:**
• Fever exceeds 103°F (39.4°C)
• Lasts more than 3 days
• Accompanied by rash, difficulty breathing, or confusion

*Disclaimer: I'm an AI. Please consult your doctor for proper treatment.*`;
    }

    if (lower.includes('stomach') || lower.includes('digestion') || lower.includes('acidity')) {
      return `For stomach/digestion issues:

**Home Remedies:**
• Drink warm water or ginger tea
• Eat light, bland food (rice, toast, bananas)
• Avoid spicy, oily, and fried food

**Common Medicines:**
• **Antacid (Gelusil MPS / Digene)** — chew 1-2 tablets after meals
• **Pantoprazole (Pan 40)** — 1 tablet before breakfast for acidity
• **ORS** if there's diarrhea and dehydration

**⚠️ See a doctor if:**
• Severe abdominal pain or blood in stool
• Symptoms persist beyond 48 hours

*Disclaimer: I'm an AI. Consult your doctor for proper diagnosis.*`;
    }

    if (lower.includes('cold') || lower.includes('cough') || lower.includes('sore throat')) {
      return `For cold/cough/sore throat:

**Home Remedies:**
• Warm saltwater gargle (sore throat)
• Honey with warm water or tulsi tea
• Steam inhalation for congestion
• Rest and stay hydrated

**Common Medicines:**
• **Cetirizine (Alerid/Cetzine)** — 1 tablet at night for runny nose
• **Paracetamol** — if there's fever
• **Cough syrup (Benadryl/Honitus)** — as directed

**⚠️ See a doctor if:**
• Difficulty breathing or wheezing
• High fever lasting >3 days
• Coughing blood

*Disclaimer: I'm an AI. Consult a doctor for persistent symptoms.*`;
    }

    // Generic fallback
    return `Thank you for reaching out. I'd like to help you with your health concern.

Could you provide more details about:
• What symptoms are you experiencing?
• How long have you had them?
• Any medicines you're currently taking?

This will help me give you better advice.

*Note: For emergencies, please call 108 (India) or 911 (US) immediately.*
*Disclaimer: I'm an AI and not a substitute for professional medical advice.*`;
  };

  // ─── File upload with real Gemini analysis ───
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      toast.error('File too large. Maximum 10MB.');
      return;
    }

    setMessages(prev => [...prev, {
      type: 'user',
      text: `📎 Uploaded: ${file.name}`,
      file: true
    }]);

    setIsProcessing(true);

    try {
      // Read file as base64
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const aiResponse = await analyzeUploadedFile(base64);
      setMessages(prev => [...prev, { type: 'ai', text: aiResponse }]);
    } catch (error) {
      console.error('File analysis error:', error);
      setMessages(prev => [...prev, {
        type: 'ai',
        text: "I received your document but had trouble analyzing it. This could be due to image quality or a temporary API issue.\n\n**What you can try:**\n• Make sure the image is clear and well-lit\n• Try uploading a higher resolution image\n• Or describe what's in the document and I'll help!\n\nFor prescriptions, you can also use the **Prescription Scanner** feature for dedicated analysis."
      }]);
    } finally {
      setIsProcessing(false);
      // Reset file input so same file can be uploaded again
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col h-[600px] glass overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <span className="text-xl">🏥</span>
        </div>
        <div>
          <h3 className="font-semibold">Swasthy Saathi AI</h3>
          <p className="text-sm opacity-90">
            {isProcessing ? 'Thinking...' : isListening ? '🎙️ Listening...' : 'Ask me about your health'}
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-4 ${msg.type === 'user'
                ? 'bg-primary text-white rounded-tr-sm shadow-lg'
                : 'glass-morphism text-text rounded-tl-sm'
                }`}
            >
              <p className="whitespace-pre-line text-sm leading-relaxed">{msg.text}</p>
              <span className="text-xs opacity-50 mt-1 block">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="glass-morphism text-text rounded-2xl rounded-tl-sm p-4">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-glass-border">
        <div className="flex items-center gap-2">
          {/* File Upload */}
          <label className="cursor-pointer p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition">
            <DocumentIcon className="w-6 h-6 text-text-secondary" />
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
            />
          </label>

          {/* Voice Button */}
          <button
            onClick={toggleListening}
            className={`p-3 rounded-full transition ${isListening
              ? 'bg-danger text-white animate-pulse'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary'
              }`}
          >
            <MicrophoneIcon className="w-6 h-6" />
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            placeholder={isListening ? 'Listening...' : 'Describe your symptoms...'}
            className="flex-1 p-3 bg-background bg-opacity-50 rounded-full border border-glass-border focus:outline-none focus:ring-2 focus:ring-primary text-sm backdrop-blur-sm"
            disabled={isProcessing}
          />

          {/* Send Button */}
          <button
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim() || isProcessing}
            className="p-3 bg-primary text-white rounded-full hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <PaperAirplaneIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Voice Wave Animation */}
        {isListening && (
          <div className="flex justify-center mt-4">
            <div className="wave-animation text-primary">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="ml-2 text-text-secondary text-sm">Listening... speak now</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceAssistant;
