'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  FileCheck2,
  MessageSquareQuote,
  Printer,
  Copy,
  Check,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

type ToolType = 'lesson_note' | 'exam' | 'report_remark';

export default function Home() {
  const [activeTool, setActiveTool] = useState<ToolType>('lesson_note');
  const [schoolName, setSchoolName] = useState('');
  const [classLevel, setClassLevel] = useState('Basic 4');
  const [subject, setSubject] = useState('Basic Science');
  const [term, setTerm] = useState('First Term • Week 1');
  const [duration, setDuration] = useState('40 Minutes');
  const [topic, setTopic] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setOutput('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: activeTool,
          schoolName,
          classLevel,
          subject,
          term,
          duration,
          topic,
          additionalNotes,
        }),
      });
      const data = await res.json();
      if (data.content) {
        setOutput(data.content);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const tools = [
    {
      id: 'lesson_note' as ToolType,
      label: 'Lesson Note',
      desc: 'Structured weekly note',
      icon: BookOpen,
    },
    {
      id: 'exam' as ToolType,
      label: 'Exam & Guide',
      desc: 'Paper + marking scheme',
      icon: FileCheck2,
    },
    {
      id: 'report_remark' as ToolType,
      label: 'Report Remarks',
      desc: 'End-of-term comments',
      icon: MessageSquareQuote,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Formal Sidebar */}
      <aside className="w-full md:w-72 bg-slate-950 text-slate-100 p-6 flex flex-col justify-between shrink-0 print:hidden">
        <div>
          <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
            <div className="w-10 h-10 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-semibold tracking-tight text-white">
                PedagogyDesk
              </h1>
              <p className="text-[11px] uppercase tracking-widest text-slate-400">
                For Teachers
              </p>
            </div>
          </div>

          <nav className="mt-6 space-y-2">
            <p className="px-3 text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-3">
              Teaching Tools
            </p>
            {tools.map((item) => {
              const Icon = item.icon;
              const isActive = activeTool === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTool(item.id)}
                  className={`w-full flex items-start gap-3 px-3 py-3 rounded-lg text-left transition-all ${
                    isActive
                      ? 'bg-slate-800/90 text-white border border-slate-700'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      isActive ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  />
                  <div>
                    <div className="text-sm font-medium">{item.label}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-500">
          PedagogyDesk • Built for Teachers. Ready for formal review &amp; print.
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Form Card */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-sm h-fit print:hidden">
          <h2 className="font-serif text-xl font-semibold text-slate-900 mb-1">
            {activeTool === 'lesson_note' && 'Draft Lesson Note'}
            {activeTool === 'exam' && 'Build Exam & Marking Guide'}
            {activeTool === 'report_remark' && 'Generate Report Remarks'}
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Provide your curriculum parameters for a formatted academic document.
          </p>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-slate-600 mb-1.5">
                School / Institution Name
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="e.g., Crestview Academy"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-slate-600 mb-1.5">
                  Class Level
                </label>
                <input
                  type="text"
                  value={classLevel}
                  onChange={(e) => setClassLevel(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-slate-600 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
                />
              </div>
            </div>

            {activeTool !== 'report_remark' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-slate-600 mb-1.5">
                    Term / Week
                  </label>
                  <input
                    type="text"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-slate-600 mb-1.5">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-slate-600 mb-1.5">
                {activeTool === 'report_remark'
                  ? 'Student Score & Behavior Notes'
                  : 'Topic / Syllabus Focus'}
              </label>
              <textarea
                rows={3}
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={
                  activeTool === 'report_remark'
                    ? 'e.g., 82% average, polite, strong in Math, needs to improve handwriting neatness.'
                    : 'e.g., Photosynthesis and the role of chlorophyll in plants'
                }
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-slate-600 mb-1.5">
                Special Instructions (Optional)
              </label>
              <input
                type="text"
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="e.g., Include simple diagrams description"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white text-sm font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              {loading ? 'Preparing Document...' : 'Generate Document'}
            </button>
          </form>
        </section>

        {/* Formal Document Preview Sheet */}
        <section className="lg:col-span-7 flex flex-col">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm flex-1 flex flex-col min-h-[540px]">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between print:hidden">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Document Preview
              </span>
              {output && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print / PDF
                  </button>
                </div>
              )}
            </div>

            <div className="p-8 flex-1 overflow-y-auto">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
                  <div className="w-6 h-6 border-2 border-slate-300 border-t-slate-900 rounded-full animate-spin" />
                  <p className="text-sm">Drafting formal academic document...</p>
                </div>
              ) : output ? (
                <article className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800 font-serif">
                  {output}
                </article>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 max-w-xs mx-auto">
                  <BookOpen className="w-8 h-8 mb-3 stroke-[1.5]" />
                  <p className="text-sm font-medium text-slate-600">
                    No document generated yet
                  </p>
                  <p className="text-xs mt-1">
                    Fill in your class details and topic on the left to generate a ready-to-submit academic sheet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
