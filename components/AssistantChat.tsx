"use client";

import { useState } from 'react';
import { Bot, Send, User } from 'lucide-react';
import clsx from 'clsx';

interface Message {
    role: 'assistant' | 'user';
    content: string;
}

export default function AssistantChat() {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: "Hi! I'm your Quantum Assistant. Stuck on a challenge? Ask me for a hint!" }
    ]);
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;

        const newMessages = [...messages, { role: 'user' as const, content: input }];
        setMessages(newMessages);
        setInput("");

        // Mock response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: "That's a great question! Try looking at the Qiskit documentation for `QuantumCircuit`. Remember, you need to initialize it with the number of qubits you want to use."
            }]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-800/50">
                <div className="p-1.5 rounded-lg bg-indigo-500/20">
                    <Bot className="w-4 h-4 text-indigo-400" />
                </div>
                <span className="text-sm font-medium text-slate-200">Quantum Assistant</span>
            </div>

            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                {messages.map((msg, idx) => (
                    <div key={idx} className={clsx(
                        "flex gap-3 max-w-[85%]",
                        msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                    )}>
                        <div className={clsx(
                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                            msg.role === 'assistant' ? "bg-indigo-500/20 text-indigo-400" : "bg-slate-700 text-slate-300"
                        )}>
                            {msg.role === 'assistant' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                        </div>
                        <div className={clsx(
                            "p-3 rounded-2xl text-sm",
                            msg.role === 'assistant'
                                ? "bg-slate-800 text-slate-300 rounded-tl-none"
                                : "bg-indigo-600 text-white rounded-tr-none"
                        )}>
                            {msg.content}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-3 border-t border-slate-800 bg-slate-900">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask for help..."
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600"
                    />
                    <button
                        onClick={handleSend}
                        className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
