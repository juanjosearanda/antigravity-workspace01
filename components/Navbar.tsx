import Link from 'next/link';
import { Atom } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 rounded-lg bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors">
                        <Atom className="w-6 h-6 text-indigo-400" />
                    </div>
                    <span className="font-bold text-lg bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                        Qiskit Learn
                    </span>
                </Link>

                <div className="flex items-center gap-6">
                    <Link href="/" className="text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors">
                        Challenges
                    </Link>
                    <Link href="#" className="text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors">
                        Documentation
                    </Link>
                    <button className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                        Sign In
                    </button>
                </div>
            </div>
        </nav>
    );
}
