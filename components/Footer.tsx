export default function Footer() {
    return (
        <footer className="border-t border-slate-800 bg-slate-950 py-8 mt-auto">
            <div className="container mx-auto px-4 text-center">
                <p className="text-slate-500 text-sm">
                    © {new Date().getFullYear()} Qiskit Learn. Built for quantum enthusiasts.
                </p>
            </div>
        </footer>
    );
}
