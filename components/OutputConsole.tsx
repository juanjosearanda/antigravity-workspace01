import { Terminal, CheckCircle2, XCircle } from 'lucide-react';
import { ExecutionResult } from '@/lib/mockExecutor';
import clsx from 'clsx';

interface OutputConsoleProps {
    result: ExecutionResult | null;
    isRunning: boolean;
}

export default function OutputConsole({ result, isRunning }: OutputConsoleProps) {
    return (
        <div className="h-full flex flex-col bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-800 bg-slate-900/50">
                <Terminal className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Output Console</span>
            </div>

            <div className="flex-1 p-4 font-mono text-sm overflow-auto">
                {isRunning ? (
                    <div className="flex items-center gap-2 text-indigo-400 animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-indigo-400" />
                        Running code on quantum simulator...
                    </div>
                ) : result ? (
                    <div className="space-y-4">
                        <div className={clsx(
                            "flex items-center gap-2 text-sm font-medium",
                            result.success ? "text-emerald-400" : "text-red-400"
                        )}>
                            {result.success ? (
                                <CheckCircle2 className="w-4 h-4" />
                            ) : (
                                <XCircle className="w-4 h-4" />
                            )}
                            {result.success ? "Execution Successful" : "Execution Failed"}
                        </div>

                        <pre className={clsx(
                            "whitespace-pre-wrap",
                            result.success ? "text-slate-300" : "text-red-300"
                        )}>
                            {result.output}
                        </pre>
                    </div>
                ) : (
                    <div className="text-slate-600 italic">
                        Ready to execute. Press &quot;Run&quot; to simulate your quantum circuit.
                    </div>
                )}
            </div>
        </div>
    );
}
