import Link from 'next/link';
import { ArrowRight, Code2, Trophy } from 'lucide-react';
import { Challenge } from '@/lib/challenges';

interface ChallengeCardProps {
    challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
    return (
        <div className="group relative bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-slate-800 group-hover:bg-indigo-500/20 transition-colors">
                        <Code2 className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                        <Trophy className="w-3 h-3" />
                        <span>Beginner</span>
                    </div>
                </div>

                <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-indigo-400 transition-colors">
                    {challenge.title}
                </h3>

                <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                    {challenge.description}
                </p>

                <Link
                    href={`/challenges/${challenge.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 group-hover:text-indigo-300 transition-colors"
                >
                    Start Challenge <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
