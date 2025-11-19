import Layout from '@/components/Layout';
import ChallengeCard from '@/components/ChallengeCard';
import { challenges } from '@/lib/challenges';
import { Sparkles } from 'lucide-react';

export default function Home() {
    return (
        <Layout>
            <div className="relative overflow-hidden">
                {/* Hero Section */}
                <div className="container mx-auto px-4 py-20 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>Master Quantum Computing</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                        Learn Qiskit by Doing
                    </h1>

                    <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
                        Interactive coding challenges to help you understand quantum circuits, gates, and algorithms using IBM&apos;s Qiskit framework.
                    </p>
                </div>

                {/* Background Gradients */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
                    <div className="absolute top-20 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
                </div>
            </div>

            {/* Challenges Grid */}
            <div className="container mx-auto px-4 pb-20">
                <h2 className="text-2xl font-bold text-slate-200 mb-8">Available Challenges</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {challenges.map((challenge) => (
                        <ChallengeCard key={challenge.id} challenge={challenge} />
                    ))}
                </div>
            </div>
        </Layout>
    );
}
