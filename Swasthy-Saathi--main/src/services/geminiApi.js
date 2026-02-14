const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const MODEL = 'gemini-2.5-flash';

// ─── Helper: call Gemini text-only ───
const callGemini = async (prompt, conversationHistory = []) => {
  const contents = [
    ...conversationHistory.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    })),
    { role: 'user', parts: [{ text: prompt }] }
  ];

  const response = await fetch(
    `${API_URL}/${MODEL}:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048
        }
      })
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
};

// ─── Helper: call Gemini with an image ───
const callGeminiVision = async (prompt, imageBase64, mimeType = 'image/jpeg') => {
  // Strip data-URL prefix if present
  const base64Data = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;

  const response = await fetch(
    `${API_URL}/${MODEL}:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inlineData: { data: base64Data, mimeType } }
          ]
        }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 4096
        }
      })
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini Vision API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
};

// ─── 1. Health Assistant Chat ───
export const chatWithHealthAssistant = async (userMessage, conversationHistory = []) => {
  const systemPrompt = `You are "Swasthy Saathi", a compassionate and knowledgeable AI health assistant.

RULES:
- Always respond in a helpful, empathetic, caring tone.
- When the user describes symptoms (e.g., headache, vomiting, fever), provide:
  1. Possible causes (explain simply)
  2. Home remedies and precautions they can take right now
  3. Which OTC medicines are commonly used (with dosage), mentioning both Indian brand names and generic names
  4. Warning signs that mean they should see a doctor immediately
- For medicine queries, include: name, dosage, when to take, side effects, and warnings.
- Always include a disclaimer that you are an AI and they should consult a doctor for serious issues.
- Keep responses concise but comprehensive — around 150-250 words.
- Format your response with clear sections using bullet points.
- If the user greets you, respond warmly and ask how you can help.
- If the user asks about something non-health related, politely redirect to health topics.`;

  try {
    const fullHistory = [
      { role: 'user', text: systemPrompt },
      { role: 'model', text: 'Understood. I am Swasthy Saathi, your AI health assistant. I will follow all the rules above.' },
      ...conversationHistory
    ];

    const response = await callGemini(userMessage, fullHistory);
    return response;
  } catch (error) {
    console.error('Health assistant chat failed:', error);
    throw error;
  }
};

// ─── 2. Prescription Image Analysis ───
export const analyzePrescription = async (imageBase64) => {
  const prompt = `You are a medical prescription analyzer. Carefully look at this prescription image and extract ALL medicines.

For each medicine, provide:
- name: The medicine name
- dosage: Dosage in mg/ml/tablets
- frequency: How often to take (e.g., "3 times daily", "twice daily")
- duration: Duration in days
- instructions: Special instructions (e.g., "Take with food", "Before bed")
- purpose: What the medicine is typically used for

Also extract:
- doctor: Doctor's name (if visible)
- date: Prescription date (if visible)
- clinic: Clinic/hospital name (if visible)

IMPORTANT: Return ONLY a valid JSON object in this exact format, no other text:
{
  "medicines": [
    {"name": "...", "dosage": "...", "frequency": "...", "duration": "...", "instructions": "...", "purpose": "..."}
  ],
  "doctor": "...",
  "date": "...",
  "clinic": "..."
}

If you cannot read the prescription clearly, still try your best and note any uncertain readings.`;

  try {
    const response = await callGeminiVision(prompt, imageBase64);
    // Try to parse JSON from the response
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return null;
  } catch (error) {
    console.error('Prescription analysis failed:', error);
    throw error;
  }
};

// ─── 3. Medical Report Analysis ───
export const analyzeMedicalReport = async (imageBase64) => {
  const prompt = `You are a medical lab report analyzer. Analyze this medical report image carefully.

Extract ALL test results and provide analysis. For each test, determine if the value is normal, borderline, or abnormal.

Return ONLY a valid JSON object in this exact format, no other text:
{
  "summary": {
    "patientName": "...",
    "age": 0,
    "gender": "...",
    "reportDate": "...",
    "labName": "..."
  },
  "tests": [
    {
      "name": "Test Name",
      "value": "value with unit",
      "range": "normal range",
      "status": "normal|borderline|abnormal",
      "explanation": "Simple explanation of what this result means for the patient"
    }
  ],
  "recommendations": [
    "Recommendation 1",
    "Recommendation 2"
  ]
}

Use these guidelines for status:
- normal: Value within standard reference range
- borderline: Value slightly outside range (within 10-20% deviation)
- abnormal: Value significantly outside range

Write explanations in simple, everyday language that a non-medical person can understand.`;

  try {
    const response = await callGeminiVision(prompt, imageBase64);
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return null;
  } catch (error) {
    console.error('Report analysis failed:', error);
    throw error;
  }
};

// ─── 4. File/Document Analysis (for chat uploads) ───
export const analyzeUploadedFile = async (imageBase64, userQuestion = '') => {
  const prompt = `You are Swasthy Saathi, an AI health assistant. The user has uploaded a medical document or image.

Analyze this image carefully and provide:
1. What type of document this is (prescription, lab report, X-ray, etc.)
2. Key information you can extract from it
3. Any health-related observations or concerns
4. Recommendations for the user

${userQuestion ? `The user specifically asks: "${userQuestion}"` : ''}

Keep your response clear, concise, and in a conversational tone. Use bullet points where helpful.
Always add a disclaimer that this is AI analysis and they should consult their doctor.`;

  try {
    const response = await callGeminiVision(prompt, imageBase64);
    return response;
  } catch (error) {
    console.error('File analysis failed:', error);
    throw error;
  }
};

// ─── 5. Mood/Journal Analysis ───
export const analyzeMood = async (journalEntry) => {
  const prompt = `Analyze this journal entry for emotional state and provide helpful support.

Return a JSON response:
{
  "sentiment": "positive|negative|neutral|mixed",
  "primaryEmotion": "the main emotion detected",
  "intensity": 1-10,
  "stressLevel": 1-10,
  "keywords": ["key emotional words found"],
  "suggestions": ["3 personalized wellness activities"],
  "supportMessage": "A warm, supportive message for the user"
}

Journal entry: "${journalEntry}"

Return ONLY the JSON, no other text.`;

  try {
    const response = await callGemini(prompt);
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return null;
  } catch (error) {
    console.error('Mood analysis failed:', error);
    throw error;
  }
};

export default {
  chatWithHealthAssistant,
  analyzePrescription,
  analyzeMedicalReport,
  analyzeUploadedFile,
  analyzeMood
};
