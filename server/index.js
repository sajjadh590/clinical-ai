import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(path.join(__filename, '..'));

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, '/')));


const getAIAnalysis = async (patientData) => {
    const prompt = `
    You are an expert medical assistant AI. Analyze the following patient data and return ONLY a JSON object.
    Do NOT include any explanations, markdown formatting, or any text outside of the JSON object.
    The language of the output inside the JSON should be in Persian (Farsi).
    The JSON object must have this exact structure:
    {"clinical_summary": "...", "problem_list": ["..."], "differential_diagnosis": [{"diagnosis": "...", "reasoning": "..."}], "recommended_plan": {"labs": ["..."], "imaging": ["..."], "consults": ["..."]}}

    Patient Data:
    ${JSON.stringify(patientData, null, 2)}
    `;

    let aiResponseText;

    if (process.env.PROVIDER === 'HF') {
        const model = process.env.HF_MODEL || 'google/flan-t5-xl';
        const hfRes = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${process.env.HF_TOKEN}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 1024 } })
        });
        if (!hfRes.ok) throw new Error(`Hugging Face API error: ${hfRes.status} - ${await hfRes.text()}`);
        const hfData = await hfRes.json();
        aiResponseText = hfData[0]?.generated_text || '{}';

    } else if (process.env.PROVIDER === 'OPENAI') {
        const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${process.env.OPENAI_KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], temperature: 0.7, response_format: { "type": "json_object" } })
        });
        if (!openaiRes.ok) throw new Error(`OpenAI API error: ${openaiRes.status} - ${JSON.stringify(await openaiRes.json())}`);
        const openaiData = await openaiRes.json();
        aiResponseText = openaiData.choices?.[0]?.message?.content || '{}';
    } else {
        throw new Error('AI provider not specified in .env file');
    }
    
    try {
        const cleanedText = aiResponseText.replace(/```json\n|```/g, '').trim();
        return JSON.parse(cleanedText);
    } catch (parseError) {
        console.error("Failed to parse AI response:", aiResponseText);
        throw new Error("AI returned a non-JSON response.");
    }
};

const getAISuggestedQuestions = async (chiefComplaint) => {
    const prompt = `
    Based on the following chief complaint in a medical context, generate a list of 5-7 key follow-up questions a doctor should ask the patient.
    The questions should be in Persian.
    Return ONLY a JSON object with a single key "questions" which is an array of strings.
    Example: { "questions": ["سوال اول؟", "سوال دوم؟"] }
    Do NOT include any other text, explanations or markdown.

    Chief Complaint: "${chiefComplaint}"
    `;

    let responseText;

    try {
        if (process.env.PROVIDER === 'HF') {
            const model = process.env.HF_MODEL || 'google/flan-t5-xl';
            const hfRes = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${process.env.HF_TOKEN}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 256 } })
            });
            if (!hfRes.ok) throw new Error(`Hugging Face API error for questions: ${hfRes.status} - ${await hfRes.text()}`);
            const hfData = await hfRes.json();
            responseText = hfData[0]?.generated_text || '';

        } else if (process.env.PROVIDER === 'OPENAI') {
            const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${process.env.OPENAI_KEY}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], temperature: 0.5, response_format: { "type": "json_object" } })
            });
            if (!openaiRes.ok) throw new Error(`OpenAI API error for questions: ${openaiRes.status} - ${JSON.stringify(await openaiRes.json())}`);
            const openaiData = await openaiRes.json();
            responseText = openaiData.choices?.[0]?.message?.content || '{"questions": []}';
        } else {
            throw new Error('AI provider not specified in .env file');
        }
        
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        const questions = responseText.split('\n').map(q => q.replace(/^- /, '').trim()).filter(q => q.length > 5 && q.includes('?'));
        return { questions };

    } catch (e) {
        console.error("Error in getAISuggestedQuestions:", e);
        // Return an empty list or a specific error message if anything fails
        return { questions: ["خطا در دریافت سوالات از سرویس هوش مصنوعی."] };
    }
};


app.post('/api/analyze', async (req, res) => {
    try {
        const analysis = await getAIAnalysis(req.body);
        res.json(analysis);
    } catch (err) {
        console.error('Error in /api/analyze:', err);
        res.status(500).json({ error: 'AI analysis request failed', details: err.message });
    }
});

app.post('/api/suggest-questions', async (req, res) => {
    try {
        const { chiefComplaint } = req.body;
        if (!chiefComplaint) {
            return res.status(400).json({ error: 'Chief complaint is required' });
        }
        const questions = await getAISuggestedQuestions(chiefComplaint);
        res.json(questions);
    } catch (err) {
        console.error('Error in /api/suggest-questions:', err);
        res.status(500).json({ error: 'AI questions request failed', details: err.message });
    }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));