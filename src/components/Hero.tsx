export const Hero = () => {
    return (
        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
            <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
                    Learn the skills that move your career forward
                </h1>
                <p className="mt-4 text-lg text-slate-600 max-w-xl">
                    Interactive video-based courses, hands-on projects, and community support — everything you need to master modern web development.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <a href="#courses" className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700">
                        Get started — It's free
                    </a>
                    <a href="#pricing" className="inline-flex items-center gap-2 px-4 py-3 rounded-md bg-white border border-slate-200 text-slate-700 hover:bg-slate-50">
                        See pricing
                    </a>
                </div>

                <div className="mt-8 flex items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-400 text-white flex items-center justify-center font-semibold">A</div>
                        <div className="text-sm">
                            <div className="text-slate-900 font-semibold">20k+</div>
                            <div className="text-slate-500">Students enrolled</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold">4.8</div>
                        <div className="text-sm">
                            <div className="text-slate-900 font-semibold">Average rating</div>
                            <div className="text-slate-500">across 3k+ reviews</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="order-first md:order-last">
            <div className="w-full rounded-2xl shadow-lg overflow-hidden bg-linear-to-tr from-white to-slate-50 border border-slate-100 p-6">
                    {/* Simple illustrative SVG */}
                    <svg viewBox="0 0 600 400" className="w-full h-56 sm:h-72">
                        <defs>
                            <linearGradient id="g1" x1="0" x2="1">
                                <stop offset="0%" stopColor="#7c3aed"/>
                                <stop offset="100%" stopColor="#10b981"/>
                            </linearGradient>
                        </defs>
                        <rect rx="16" width="100%" height="100%" fill="url(#g1)" opacity="0.08" />
                        <g fill="white" opacity="0.9">
                            <rect x="40" y="40" width="220" height="40" rx="8" />
                            <rect x="40" y="100" width="420" height="18" rx="8" />
                            <rect x="40" y="130" width="340" height="18" rx="8" />
                            <rect x="40" y="160" width="300" height="18" rx="8" />
                            <rect x="40" y="200" width="520" height="10" rx="6" />
                        </g>
                    </svg>
                </div>
            </div>
        </section>
    );
};