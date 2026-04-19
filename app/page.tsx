import Link from 'next/link';
import { LucideGraduationCap, LucideSearch, LucideCalendar } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-2">
            <LucideGraduationCap className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">TutorPlatform</h1>
          </div>
          <nav className="space-x-4">
            <Link href="/login" className="px-4 py-2 text-gray-600 hover:text-gray-900">Sign In</Link>
            <Link href="/signup" className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700">Get Started</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="px-6 py-20 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight sm:text-6xl">
              Master any subject with expert tutors.
            </h2>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
              Find the perfect tutor for your learning style and schedule. Or become a tutor and share your knowledge.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link href="/search" className="flex items-center px-8 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/20">
                <LucideSearch className="w-5 h-5 mr-2" /> Find a Tutor
              </Link>
              <Link href="/teach" className="flex items-center px-8 py-3 text-lg font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 border border-blue-200">
                Start Teaching
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <LucideSearch className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Search</h3>
              <p className="text-gray-600">Filter by subject, price, and availability to find your match.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <LucideCalendar className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Book</h3>
              <p className="text-gray-600">Securely book sessions with integrated calendar and payments.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <LucideGraduationCap className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Learn</h3>
              <p className="text-gray-600">Connect via video, chat, and interactive whiteboard tools.</p>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="px-6 py-8 bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} TutorPlatform. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
