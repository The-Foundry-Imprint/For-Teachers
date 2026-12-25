import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      tool,
      schoolName,
      classLevel,
      subject,
      term,
      topic,
      duration,
      additionalNotes,
    } = body;

    const systemInstruction = `You are PedagogyDesk, an expert senior educator and curriculum specialist built exclusively for teachers.
Write in a formal, structured, academic tone ready for official school submission and printing.
Use clean Markdown headings, bullet points, and tables where appropriate.`;

    let prompt = '';

    if (tool === 'lesson_note') {
      prompt = `Generate a comprehensive, formal Lesson Note with the following header details:
- School: ${schoolName || 'Faculty Submission'}
- Class: ${classLevel}
- Subject: ${subject}
- Term / Week: ${term}
- Topic: ${topic}
- Duration: ${duration || '40 Minutes'}

Strictly include these sections:
1. Instructional / Behavioral Objectives
2. Instructional Materials
3. Previous Knowledge (Entry Behavior)
4. Presentation (Step 1: Introduction, Step 2: Content Explanation, Step 3: Examples/Demonstration, Step 4: Summary)
5. Evaluation Questions (with brief expected answers)
6. Assignment / Homework

Additional context from teacher: ${additionalNotes || 'None'}`;
    } else if (tool === 'exam') {
      prompt = `Generate a formal Examination Paper AND a separate Marking Scheme.
- School: ${schoolName || 'Faculty Submission'}
- Class: ${classLevel}
- Subject: ${subject}
- Term: ${term}
- Topic(s) Covered: ${topic}
- Time Allowed: ${duration || '1 Hour 30 Minutes'}

Structure:
- Section A: 10 Multiple Choice Objectives (A–D)
- Section B: 4 Theory / Structured Questions
- Marking Scheme: Provide exact answers for Section A and clear mark allocation breakdown for Section B.

Additional teacher instructions: ${additionalNotes || 'None'}`;
    } else if (tool === 'report_remark') {
      prompt = `Write 3 formal, empathetic, and constructive end-of-term Report Card Remarks tailored for a ${classLevel} student.
Student details / scores / behavior tags: ${topic}
${additionalNotes ? `Extra note: ${additionalNotes}` : ''}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.4,
      },
    });

    return NextResponse.json({ content: response.text });
  } catch (error) {
    console.error('Generation Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate academic document.' },
      { status: 500 }
    );
  }
}
