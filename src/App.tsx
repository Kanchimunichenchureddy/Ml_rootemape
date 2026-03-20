import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  ChevronDown, 
  Code2, 
  BrainCircuit, 
  LayoutDashboard,
  GraduationCap,
  ArrowRight,
  Terminal,
  Lightbulb,
  Send,
  Sparkles,
  User,
  Bot
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { GoogleGenAI } from "@google/genai";
import { roadmapData as initialData } from './constants';
import { SubTopic } from './types';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export default function App() {
  const [roadmap, setRoadmap] = useState(initialData);
  const [activeSubTopic, setActiveSubTopic] = useState<SubTopic | null>(null);
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    'intro': true,
    'sidebar': false
  });
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [quizState, setQuizState] = useState<{ selectedOption: number | null, isCorrect: boolean | null }>({ selectedOption: null, isCorrect: null });
  const [practiceInput, setPracticeInput] = useState('');
  const [isPracticeEvaluating, setIsPracticeEvaluating] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    setQuizState({ selectedOption: null, isCorrect: null });
    setPracticeInput('');
  }, [activeSubTopic]);

  const handleSendMessage = async () => {
    if (!userInput.trim() || !activeSubTopic) return;

    const newMessages = [...chatMessages, { role: 'user' as const, text: userInput }];
    setChatMessages(newMessages);
    setUserInput('');
    setIsTyping(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Context: Learning about "${activeSubTopic.title}" in Machine Learning.\n\nUser Question: ${userInput}`,
        config: {
          systemInstruction: "You are a Senior ML Engineer mentor. Answer the student's question concisely and provide practical examples if possible. Keep the tone encouraging and professional."
        }
      });

      setChatMessages([...newMessages, { role: 'bot' as const, text: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error("AI Error:", error);
      setChatMessages([...newMessages, { role: 'bot' as const, text: "Error connecting to AI mentor. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleTopic = (topicId: string) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topicId]: !prev[topicId]
    }));
  };

  const toggleComplete = (topicId: string, subTopicId: string) => {
    setRoadmap(prev => ({
      ...prev,
      topics: prev.topics.map(topic => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subTopics: topic.subTopics.map(st => {
              if (st.id === subTopicId) {
                return { ...st, completed: !st.completed };
              }
              return st;
            })
          };
        }
        return topic;
      })
    }));
  };

  const toggleTaskComplete = (topicId: string, subTopicId: string, taskId: string) => {
    setRoadmap(prev => ({
      ...prev,
      topics: prev.topics.map(topic => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subTopics: topic.subTopics.map(st => {
              if (st.id === subTopicId) {
                return {
                  ...st,
                  tasks: st.tasks?.map(task => {
                    if (task.id === taskId) {
                      return { ...task, completed: !task.completed };
                    }
                    return task;
                  })
                };
              }
              return st;
            })
          };
        }
        return topic;
      })
    }));
  };

  const handleQuizSelect = (optionIndex: number) => {
    if (!activeSubTopic?.quiz) return;
    const isCorrect = optionIndex === activeSubTopic.quiz.correctAnswer;
    setQuizState({ selectedOption: optionIndex, isCorrect });
  };

  const handlePracticeSubmit = async () => {
    if (!practiceInput.trim() || !activeSubTopic) return;
    setIsPracticeEvaluating(true);
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Context: Practicing "${activeSubTopic.title}" in Machine Learning.\n\nUser's Practice Work: ${practiceInput}`,
        config: {
          systemInstruction: "You are a Senior ML Engineer mentor. Evaluate the user's practice work or code. Provide constructive feedback, point out any errors, and suggest improvements. Keep it encouraging."
        }
      });

      const feedback = response.text || "I'm sorry, I couldn't evaluate that.";
      setChatMessages(prev => [...prev, 
        { role: 'user', text: `Practice Submission: ${practiceInput}` },
        { role: 'bot', text: feedback }
      ]);
      setPracticeInput('');
    } catch (error) {
      console.error("Practice AI Error:", error);
    } finally {
      setIsPracticeEvaluating(false);
    }
  };

  const totalSubTopics = roadmap.topics.reduce((acc, t) => acc + t.subTopics.length, 0);
  const completedSubTopics = roadmap.topics.reduce((acc, t) => 
    acc + t.subTopics.filter(st => st.completed).length, 0
  );
  const progress = Math.round((completedSubTopics / totalSubTopics) * 100);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-emerald-100">
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-full w-80 bg-white border-r border-gray-200 overflow-y-auto z-30 transition-transform duration-300 lg:translate-x-0",
        expandedTopics['sidebar'] ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-6 border-b border-gray-100 relative">
          <button 
            onClick={() => setExpandedTopics(prev => ({ ...prev, sidebar: false }))}
            className="lg:hidden absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight size={20} className="rotate-180 text-gray-400" />
          </button>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">ML Mastery</h1>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Roadmap 2026</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm font-medium mb-1">
              <span className="text-gray-600">Overall Progress</span>
              <span className="text-emerald-600 font-bold">{progress}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {roadmap.topics.map((topic) => (
            <div key={topic.id} className="mb-2">
              <button 
                onClick={() => toggleTopic(topic.id)}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 group",
                  expandedTopics[topic.id] ? "bg-emerald-50 text-emerald-900" : "hover:bg-gray-50"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                    expandedTopics[topic.id] ? "bg-emerald-200 text-emerald-700" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                  )}>
                    <BookOpen size={16} />
                  </div>
                  <span className="font-semibold text-sm">{topic.title}</span>
                </div>
                {expandedTopics[topic.id] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>

              <AnimatePresence>
                {expandedTopics[topic.id] && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden ml-4 mt-1 border-l-2 border-emerald-100 pl-2"
                  >
                    {topic.subTopics.map((subTopic) => (
                      <button
                        key={subTopic.id}
                        onClick={() => {
                          setActiveSubTopic(subTopic);
                          setChatMessages([]);
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 p-2.5 rounded-md text-sm transition-all duration-200 text-left group",
                          activeSubTopic?.id === subTopic.id 
                            ? "bg-white shadow-sm text-emerald-700 font-medium ring-1 ring-emerald-100" 
                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                        )}
                      >
                        <div className={cn(
                          "flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                          subTopic.completed 
                            ? "bg-emerald-500 border-emerald-500 text-white" 
                            : "border-gray-300 group-hover:border-emerald-400"
                        )}>
                          {subTopic.completed && <CheckCircle2 size={12} />}
                        </div>
                        <span className="truncate">{subTopic.title}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-80 p-4 md:p-10 max-w-6xl mx-auto w-full">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between mb-6 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
              <BrainCircuit size={18} />
            </div>
            <span className="font-bold text-sm">ML Mastery</span>
          </div>
          <button 
            onClick={() => setExpandedTopics(prev => ({ ...prev, sidebar: !prev.sidebar }))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LayoutDashboard size={20} className="text-gray-600" />
          </button>
        </div>

        {!activeSubTopic ? (
          <div className="space-y-12 py-12">
            <header className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest"
              >
                <GraduationCap size={14} />
                Student Dashboard
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl font-extrabold tracking-tight text-gray-900"
              >
                Welcome back, <span className="text-emerald-600">Learner</span>.
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-500 max-w-2xl leading-relaxed"
              >
                Your journey to becoming a Senior ML Engineer starts here. 
                Spend 1-2 hours a week following this structured path.
              </motion.p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {roadmap.topics.map((topic, idx) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                  className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300 group cursor-pointer"
                  onClick={() => toggleTopic(topic.id)}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                      <LayoutDashboard size={28} />
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {topic.subTopics.filter(st => st.completed).length} / {topic.subTopics.length} Done
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-emerald-600 transition-colors">{topic.title}</h3>
                  <p className="text-gray-500 mb-6 line-clamp-2">{topic.description}</p>
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                    View Modules <ArrowRight size={16} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <motion.div 
            key={activeSubTopic.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8 pb-20"
          >
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setActiveSubTopic(null)}
                className="text-sm font-bold text-gray-400 hover:text-gray-900 flex items-center gap-2 transition-colors"
              >
                <ChevronRight size={16} className="rotate-180" /> Back to Dashboard
              </button>
              <button
                onClick={() => {
                  const topic = roadmap.topics.find(t => t.subTopics.some(st => st.id === activeSubTopic.id));
                  if (topic) toggleComplete(topic.id, activeSubTopic.id);
                }}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 shadow-lg",
                  activeSubTopic.completed 
                    ? "bg-emerald-500 text-white shadow-emerald-200" 
                    : "bg-white text-gray-900 border border-gray-200 hover:border-emerald-500 hover:text-emerald-600"
                )}
              >
                {activeSubTopic.completed ? <CheckCircle2 size={18} /> : null}
                {activeSubTopic.completed ? "Completed" : "Mark as Complete"}
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl font-black tracking-tight text-gray-900">{activeSubTopic.title}</h2>
              <p className="text-xl text-gray-500 leading-relaxed">{activeSubTopic.description}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-8">
                <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-6 text-emerald-600">
                    <BookOpen size={20} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Concept Explanation</h3>
                  </div>
                  <div className="prose prose-emerald max-w-none prose-headings:font-black prose-headings:tracking-tight prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600">
                    <ReactMarkdown>{activeSubTopic.content || "Content coming soon..."}</ReactMarkdown>
                  </div>
                </section>

                {activeSubTopic.codeExample && (
                  <section className="bg-[#1E1E1E] rounded-3xl overflow-hidden shadow-2xl">
                    <div className="flex items-center justify-between px-6 py-4 bg-[#2D2D2D] border-b border-[#3D3D3D]">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Terminal size={16} />
                        <span className="text-xs font-mono font-bold uppercase tracking-widest">Python Example</span>
                      </div>
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                        <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                        <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                      </div>
                    </div>
                    <div className="p-8">
                      <pre className="text-emerald-400 font-mono text-sm leading-relaxed overflow-x-auto">
                        <code>{activeSubTopic.codeExample}</code>
                      </pre>
                    </div>
                  </section>
                )}

                {/* Mini Project Section */}
                {activeSubTopic.project && (
                  <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-2 text-emerald-600">
                      <LayoutDashboard size={20} />
                      <h3 className="font-bold uppercase tracking-widest text-xs">Mini Understanding Project</h3>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-xl font-bold text-gray-900">{activeSubTopic.project.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{activeSubTopic.project.description}</p>
                    </div>
                    
                    <div className="bg-[#1E1E1E] rounded-2xl overflow-hidden">
                      <div className="px-4 py-2 bg-[#2D2D2D] border-b border-[#3D3D3D] flex items-center gap-2">
                        <Code2 size={14} className="text-gray-400" />
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Project Source Code</span>
                      </div>
                      <div className="p-6">
                        <pre className="text-emerald-400 font-mono text-sm leading-relaxed overflow-x-auto">
                          <code>{activeSubTopic.project.code}</code>
                        </pre>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                        <Lightbulb size={16} className="text-emerald-500" />
                        Line-by-Line Explanation
                      </h5>
                      <div className="space-y-3">
                        {activeSubTopic.project.explanation.map((line, i) => (
                          <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 items-start group hover:border-emerald-200 transition-all">
                            <div className="w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                              {i + 1}
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">{line}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* Practice Workbench */}
                <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-6 text-emerald-600">
                    <Code2 size={20} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Practice Workbench</h3>
                  </div>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                      Try writing some code or explaining a concept related to <strong>{activeSubTopic.title}</strong>. 
                      Our AI Mentor will give you feedback!
                    </p>
                    <textarea 
                      value={practiceInput}
                      onChange={(e) => setPracticeInput(e.target.value)}
                      placeholder="Type your code or explanation here..."
                      className="w-full h-40 p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-mono focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
                    />
                    <button 
                      onClick={handlePracticeSubmit}
                      disabled={!practiceInput.trim() || isPracticeEvaluating}
                      className="w-full py-3 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-gray-800 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                    >
                      {isPracticeEvaluating ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Evaluating...
                        </>
                      ) : (
                        <>
                          <Sparkles size={16} />
                          Submit for Feedback
                        </>
                      )}
                    </button>
                  </div>
                </section>

                {/* Tasks Section */}
                {activeSubTopic.tasks && activeSubTopic.tasks.length > 0 && (
                  <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-6 text-emerald-600">
                      <CheckCircle2 size={20} />
                      <h3 className="font-bold uppercase tracking-widest text-xs">Learning Tasks</h3>
                    </div>
                    <div className="space-y-3">
                      {activeSubTopic.tasks.map((task) => (
                        <div 
                          key={task.id}
                          className={cn(
                            "flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer",
                            task.completed ? "bg-emerald-50 border-emerald-100" : "bg-white border-gray-100 hover:border-emerald-200"
                          )}
                          onClick={() => {
                            const topic = roadmap.topics.find(t => t.subTopics.some(st => st.id === activeSubTopic.id));
                            if (topic) toggleTaskComplete(topic.id, activeSubTopic.id, task.id);
                          }}
                        >
                          <div className={cn(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                            task.completed ? "bg-emerald-500 border-emerald-500 text-white" : "border-gray-300"
                          )}>
                            {task.completed && <CheckCircle2 size={14} />}
                          </div>
                          <div>
                            <h4 className={cn("text-sm font-bold", task.completed ? "text-emerald-900" : "text-gray-900")}>{task.title}</h4>
                            <p className="text-xs text-gray-500">{task.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <div className="lg:col-span-4 space-y-6">
                {/* AI Assistant Chat */}
                <section className="bg-white rounded-3xl border border-gray-100 shadow-xl flex flex-col h-[600px]">
                  <div className="p-4 border-b border-gray-50 flex items-center gap-3 bg-emerald-50/50">
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
                      <Sparkles size={16} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">AI Mentor</h3>
                      <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Online</p>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {chatMessages.length === 0 && (
                      <div className="text-center py-8 space-y-3">
                        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                          <Bot size={24} />
                        </div>
                        <p className="text-xs text-gray-400 font-medium px-4">
                          Ask me anything about {activeSubTopic.title}! I'm here to help you understand the concepts.
                        </p>
                      </div>
                    )}
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={cn(
                        "flex gap-3",
                        msg.role === 'user' ? "flex-row-reverse" : ""
                      )}>
                        <div className={cn(
                          "w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0",
                          msg.role === 'user' ? "bg-gray-100 text-gray-600" : "bg-emerald-100 text-emerald-600"
                        )}>
                          {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                        </div>
                        <div className={cn(
                          "p-3 rounded-2xl text-sm max-w-[85%]",
                          msg.role === 'user' ? "bg-gray-900 text-white rounded-tr-none" : "bg-gray-50 text-gray-700 rounded-tl-none"
                        )}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex gap-3">
                        <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                          <Bot size={14} />
                        </div>
                        <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-none flex gap-1">
                          <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                          <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  <div className="p-4 border-t border-gray-50">
                    <div className="relative">
                      <input 
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask a question..."
                        className="w-full pl-4 pr-12 py-3 bg-gray-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
                      />
                      <button 
                        onClick={handleSendMessage}
                        disabled={!userInput.trim() || isTyping}
                        className="absolute right-2 top-1.5 w-9 h-9 bg-emerald-500 text-white rounded-xl flex items-center justify-center hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-emerald-500 transition-all"
                      >
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                </section>

                <section className="bg-emerald-600 text-white p-8 rounded-3xl shadow-xl shadow-emerald-200 relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4 opacity-80">
                      <Lightbulb size={20} />
                      <h3 className="font-bold uppercase tracking-widest text-xs">Quick Quiz</h3>
                    </div>
                    {activeSubTopic.quiz ? (
                      <>
                        <p className="font-bold text-lg mb-6">{activeSubTopic.quiz.question}</p>
                        <div className="space-y-3">
                          {activeSubTopic.quiz.options.map((opt, i) => (
                            <button 
                              key={i}
                              onClick={() => handleQuizSelect(i)}
                              disabled={quizState.selectedOption !== null}
                              className={cn(
                                "w-full p-4 rounded-2xl text-left text-sm font-medium transition-all border",
                                quizState.selectedOption === i 
                                  ? (quizState.isCorrect ? "bg-white text-emerald-700 border-white" : "bg-red-500 text-white border-red-400")
                                  : "bg-white/10 hover:bg-white/20 text-white border-white/10"
                              )}
                            >
                              <div className="flex items-center justify-between">
                                <span>{opt}</span>
                                {quizState.selectedOption === i && (
                                  quizState.isCorrect ? <CheckCircle2 size={16} /> : <Sparkles size={16} className="rotate-45" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                        {quizState.selectedOption !== null && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6 p-4 bg-white/10 rounded-2xl text-xs leading-relaxed border border-white/10"
                          >
                            <p className="font-bold mb-1">{quizState.isCorrect ? "Correct!" : "Not quite..."}</p>
                            <p className="opacity-90">{activeSubTopic.quiz.explanation}</p>
                            <button 
                              onClick={() => setQuizState({ selectedOption: null, isCorrect: null })}
                              className="mt-3 text-white font-bold underline"
                            >
                              Try again
                            </button>
                          </motion.div>
                        )}
                      </>
                    ) : (
                      <div className="py-8 text-center opacity-60">
                        <p className="text-sm">Quiz coming soon for this topic!</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
                </section>
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-gray-100 pb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-gray-400">
              <BrainCircuit size={18} />
              <span className="text-sm font-bold tracking-tight">ML Mastery Roadmap</span>
            </div>
            <div className="flex gap-8">
              <a href="#" className="text-xs font-bold text-gray-400 hover:text-emerald-600 transition-colors uppercase tracking-widest">Documentation</a>
              <a href="#" className="text-xs font-bold text-gray-400 hover:text-emerald-600 transition-colors uppercase tracking-widest">Community</a>
              <a href="#" className="text-xs font-bold text-gray-400 hover:text-emerald-600 transition-colors uppercase tracking-widest">Support</a>
            </div>
            <p className="text-xs text-gray-400 font-medium">© 2026 ML Mastery. Built for future engineers.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
