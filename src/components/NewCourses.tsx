type Course = {
    id: string;
    title: string;
    desc: string;
    level: string;
};

const sample: Course[] = [
    { id: '1', title: 'React + TypeScript Bootcamp', desc: 'Build modern apps with React, Vite and TypeScript.', level: 'Intermediate' },
    { id: '2', title: 'Full-stack with Node & Postgres', desc: 'API design, auth, and deployment best practices.', level: 'Advanced' },
    { id: '3', title: 'CSS for Developers', desc: 'Master layouts, animations and responsive design.', level: 'Beginner' },
];

export const NewCourses = () => {
    return (
        <section id="courses">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">New & Featured courses</h2>
                <a href="#courses" className="text-sm text-indigo-600 hover:underline">Browse all</a>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sample.map((c) => (
                    <article key={c.id} className="rounded-xl p-5 bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-lg">{c.title}</h3>
                            <span className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-600">{c.level}</span>
                        </div>
                        <p className="mt-3 text-sm text-slate-600">{c.desc}</p>

                        <div className="mt-4 flex items-center justify-between">
                            <div className="text-sm text-slate-500">4 modules</div>
                            <button className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm">Start</button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};