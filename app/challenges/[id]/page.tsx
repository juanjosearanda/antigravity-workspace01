"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Play, CheckCircle2 } from 'lucide-react';
import Layout from '@/components/Layout';
import CodeEditor from '@/components/CodeEditor';
import OutputConsole from '@/components/OutputConsole';
import AssistantChat from '@/components/AssistantChat';
import { challenges } from '@/lib/challenges';
import { executeCode, ExecutionResult } from '@/lib/mockExecutor';

export default function ChallengePage() {
    const params = useParams();
    const [code, setCode] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState<ExecutionResult | null>(null);

    // Find challenge based on ID
    const challenge = challenges.find(c => c.id === params.id);

    useEffect(() => {
        if (challenge) {
            setCode(challenge.starterCode);
        }
    }, [challenge]);

    if (!challenge) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center h-[50vh]">
                    <h1 className="text-2xl font-bold text-slate-200 mb-4">Challenge not found</h1>
                    <Link href="/" className="text-indigo-400 hover:text-indigo-300 flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Challenges
                    </Link>
                </div>
            </Layout>
        );
    }

    const handleRun = async () => {
        setIsRunning(true);
        setResult(null);

        try {
            const res = await executeCode(code, challenge);
            setResult(res);
        } catch (error) {
            console.error("Execution error:", error);
            setResult({
                success: false,
                output: "An unexpected error occurred during execution.",
                error: "System Error"
            });
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <Layout>
            <div className="flex-1 flex flex-col h-[calc(100vh-4rem)]">
                {/* Header */}
                <div className="h-14 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-4 shrink-0">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-slate-200 transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <h1 className="font-bold text-slate-200">{challenge.title}</h1>
                    </div>

                    <button
                        onClick={handleRun}
                        disabled={isRunning}
                        className="flex items-center gap-2 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
                    >
                        {isRunning ? (
                            <>Running...</>
                        ) : (
                            <>
                                <Play className="w-4 h-4 fill-current" /> Run Code
                            </>
                        )}
                    </button>
                </div>

                {/* Main Workspace */}
                <div className="flex-1 flex overflow-hidden">
                    {/* Left Panel: Instructions & Assistant */}
                    <div className="w-1/3 border-r border-slate-800 flex flex-col bg-slate-950">
                        <div className="flex-1 overflow-y-auto p-6 border-b border-slate-800">
                            <h2 className="text-lg font-bold text-slate-200 mb-4">Instructions</h2>
                            <div className="prose prose-invert prose-sm max-w-none">
                                <p className="whitespace-pre-wrap text-slate-400">{challenge.description}</p>
                            </div>

                            {result?.success && (
                                <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                    <div>
                                        <h3 className="font-bold text-emerald-400 text-sm">Challenge Completed!</h3>
                                        <p className="text-emerald-400/80 text-xs mt-1">Great job! You&apos;ve successfully implemented the circuit.</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="h-1/3 min-h-[300px] border-t border-slate-800 flex flex-col">
                            <AssistantChat />
                        </div>
                    </div>

                    {/* Right Panel: Editor & Output */}
                    <div className="flex-1 flex flex-col min-w-0 bg-[#1e1e1e]">
                        <div className="flex-1 relative">
                            <CodeEditor code={code} onChange={(val) => setCode(val || "")} />
                        </div>

                        <div className="h-1/3 min-h-[250px] border-t border-slate-800 bg-slate-950">
                            <OutputConsole result={result} isRunning={isRunning} />
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
