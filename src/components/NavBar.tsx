import { useState } from 'react';

export const NavBar = () => {
    const [open, setOpen] = useState(false);

    return (
        <header className="w-full bg-white/60 backdrop-blur sticky top-0 z-30 border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-linear-to-r from-indigo-500 to-emerald-400 flex items-center justify-center text-white font-bold">L</div>
                    <span className="font-semibold text-lg">Learnify</span>
                </div>

                <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
                    <a className="hover:text-slate-900" href="#courses">Courses</a>
                    <a className="hover:text-slate-900" href="#features">Features</a>
                    <a className="hover:text-slate-900" href="#pricing">Pricing</a>
                    <a className="hover:text-slate-900" href="#about">About</a>
                </nav>

                <div className="hidden md:flex items-center gap-3">
                    <button className="px-4 py-2 rounded-md text-sm font-medium border border-slate-200 hover:bg-slate-50">Log in</button>
                    <button className="px-4 py-2 rounded-md text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700">Get started</button>
                </div>

                {/* mobile */}
                <div className="md:hidden">
                    <button onClick={() => setOpen(p => !p)} aria-label="menu" className="p-2 rounded-md bg-white border">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
                        </svg>
                    </button>
                </div>
            </div>

            {open && (
                <div className="md:hidden border-t border-slate-100 bg-white">
                    <div className="px-6 py-4 flex flex-col gap-3">
                        <a href="#courses" onClick={() => setOpen(false)} className="py-2">Courses</a>
                        <a href="#features" onClick={() => setOpen(false)} className="py-2">Features</a>
                        <a href="#pricing" onClick={() => setOpen(false)} className="py-2">Pricing</a>
                        <a href="#about" onClick={() => setOpen(false)} className="py-2">About</a>
                        <div className="pt-2 border-t border-slate-100">
                            <button className="w-full py-2 text-sm">Log in</button>
                            <button className="w-full mt-2 py-2 bg-indigo-600 text-white rounded-md">Get started</button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};