import { NavBar } from './components/NavBar';
import { Hero } from './components/Hero';
import { NewCourses } from './components/NewCourses';
import { ExistingCourses } from './components/ExistingCourses';

function App() {
  return (
  <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      <NavBar />

      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <Hero />

        <section className="mt-14">
          <NewCourses />
        </section>

        <section className="mt-14 mb-24">
          <ExistingCourses />
        </section>
      </main>

      <footer className="w-full border-t bg-white/60 border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-slate-600">
          © {new Date().getFullYear()} Learnify — Crafted with care. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
