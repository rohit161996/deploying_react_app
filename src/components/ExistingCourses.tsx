const testimonials = [
    { id: 't1', name: 'Maya', quote: 'This platform helped me land my first developer job.' },
    { id: 't2', name: 'Liam', quote: "Lessons are clear, practical and fun — love the projects." },
    { id: 't3', name: 'Sofia', quote: 'Great pacing and community support — highly recommend.' },
];

export const ExistingCourses = () => {
    return (
        <section id="features">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-semibold">Why Learnify?</h2>
                    <p className="mt-3 text-slate-600 max-w-xl">We blend short lessons, hands-on projects and mentorship. Learn by building real things and ship projects you can show on your portfolio.</p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 bg-white border rounded-lg">
                            <h4 className="font-medium">Project-based</h4>
                            <p className="mt-2 text-sm text-slate-500">Each course includes a real-world project you can add to your portfolio.</p>
                        </div>
                        <div className="p-4 bg-white border rounded-lg">
                            <h4 className="font-medium">Community</h4>
                            <p className="mt-2 text-sm text-slate-500">Active community channels and weekly office hours to help you stay on track.</p>
                        </div>
                    </div>
                </div>

                <aside className="space-y-4">
                    <div className="p-4 bg-white border rounded-lg">
                        <h4 className="font-medium">Trusted by learners</h4>
                        <p className="mt-2 text-sm text-slate-500">Over 20k students worldwide.</p>
                    </div>

                    <div className="p-4 bg-white border rounded-lg">
                        <h4 className="font-medium">What learners say</h4>
                        <div className="mt-3 space-y-3">
                            {testimonials.map(t => (
                                <div key={t.id} className="text-sm">
                                    <div className="text-slate-800 font-semibold">{t.name}</div>
                                    <div className="text-slate-500">"{t.quote}"</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};