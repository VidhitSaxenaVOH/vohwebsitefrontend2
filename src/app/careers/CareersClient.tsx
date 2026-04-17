'use client';

import { useState } from 'react';

const openings = [
  {
    id: 1,
    title: 'Healthcare Journalist',
    department: 'Editorial',
    location: 'Mumbai / Remote',
    type: 'Full-time',
  },
  {
    id: 2,
    title: 'Video Producer',
    department: 'VOH TV',
    location: 'Mumbai',
    type: 'Full-time',
  },
  {
    id: 3,
    title: 'Digital Marketing Executive',
    department: 'Marketing',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    id: 4,
    title: 'Frontend Developer',
    department: 'Technology',
    location: 'Remote',
    type: 'Contract',
  },
];

const departments = ['All', 'Editorial', 'VOH TV', 'Marketing', 'Technology'];

export default function CareersClient() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    linkedin: '',
    message: '',
  });

  const filtered =
    selectedDept === 'All'
      ? openings
      : openings.filter((o) => o.department === selectedDept);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form integration to be added later
    setSubmitted(true);
  };

  return (
    <main className="bg-[#EBF2F3] min-h-screen" style={{ fontFamily: 'var(--font-poppins)' }}>

      {/* ── Hero ── */}
      <section className="bg-white rounded-b-[30px] md:rounded-b-[50px] py-16 md:py-24 px-4 text-center shadow-sm">
        <span className="inline-block px-4 py-1.5 bg-[#E6F7F9] text-[#00A7B5] text-xs font-bold rounded-full mb-4 tracking-widest uppercase">
          We&apos;re Hiring
        </span>
        <h1
          className="text-3xl md:text-5xl font-black text-[#363030] mb-4 leading-tight"
          style={{ fontFamily: 'var(--font-ibm)' }}
        >
          Join the Voice of <span className="text-[#00A7B5]">Healthcare</span>
        </h1>
        <p className="text-[#5D5D5D] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Be part of a mission-driven platform that connects ideas, amplifies voices, and advances healthcare across India and beyond.
        </p>
      </section>

      {/* ── Why VOH ── */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-black text-[#363030] text-center mb-10" style={{ fontFamily: 'var(--font-ibm)' }}>
          Why Work With Us?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: '🎯',
              title: 'Mission-Driven',
              desc: 'Work on content that genuinely impacts healthcare professionals and patients across India.',
            },
            {
              icon: '🌐',
              title: 'Remote-Friendly',
              desc: 'We embrace flexible and remote working arrangements for most roles.',
            },
            {
              icon: '📈',
              title: 'Grow Fast',
              desc: 'A fast-growing media platform means rapid career growth and diverse opportunities.',
            },
            {
              icon: '🤝',
              title: 'Collaborative Culture',
              desc: 'Small teams, big impact. Your voice matters and your ideas get heard.',
            },
            {
              icon: '🏥',
              title: 'Healthcare Focus',
              desc: 'Deep specialisation in the healthcare sector gives your work real-world relevance.',
            },
            {
              icon: '🎙️',
              title: 'Creative Freedom',
              desc: 'From podcasts to video to editorial — work across dynamic content formats.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-[#00A7B5]/40 hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-[#363030] text-base mb-1" style={{ fontFamily: 'var(--font-ibm)' }}>
                {item.title}
              </h3>
              <p className="text-[#5D5D5D] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Open Positions ── */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 pb-12 md:pb-16">
        <h2 className="text-2xl md:text-3xl font-black text-[#363030] text-center mb-6" style={{ fontFamily: 'var(--font-ibm)' }}>
          Open Positions
        </h2>

        {/* Department filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                selectedDept === dept
                  ? 'bg-[#00A7B5] text-white border-[#00A7B5]'
                  : 'bg-white text-[#5D5D5D] border-gray-200 hover:border-[#00A7B5] hover:text-[#00A7B5]'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#00A7B5]/50 hover:shadow-md transition-all flex items-start justify-between gap-4"
            >
              <div>
                <h3 className="font-bold text-[#363030] text-base mb-1" style={{ fontFamily: 'var(--font-ibm)' }}>
                  {job.title}
                </h3>
                <p className="text-[#5D5D5D] text-sm mb-3">
                  {job.department} · {job.location}
                </p>
                <span className="inline-block px-3 py-1 bg-[#E6F7F9] text-[#00A7B5] text-xs font-semibold rounded-full">
                  {job.type}
                </span>
              </div>
              <a
                href="#apply"
                className="shrink-0 mt-1 px-4 py-2 bg-[#00A7B5] text-white text-sm font-bold rounded-lg hover:bg-[#008a96] transition-colors"
              >
                Apply
              </a>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[#5D5D5D] text-base py-10">
            No openings in this department right now. Check back soon!
          </p>
        )}
      </section>

      {/* ── Application Form ── */}
      <section id="apply" className="bg-white rounded-t-[30px] md:rounded-t-[50px] py-14 md:py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black text-[#363030] text-center mb-2" style={{ fontFamily: 'var(--font-ibm)' }}>
            Apply Now
          </h2>
          <p className="text-[#5D5D5D] text-sm text-center mb-10">
            Fill in the form below and we&apos;ll get back to you within 5 business days.
          </p>

          {submitted ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold text-[#363030] mb-2" style={{ fontFamily: 'var(--font-ibm)' }}>
                Application Received!
              </h3>
              <p className="text-[#5D5D5D]">Thank you for your interest. Our team will review your application and reach out soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#363030] mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#363030] placeholder-gray-400 focus:outline-none focus:border-[#00A7B5] focus:ring-1 focus:ring-[#00A7B5] transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#363030] mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#363030] placeholder-gray-400 focus:outline-none focus:border-[#00A7B5] focus:ring-1 focus:ring-[#00A7B5] transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-[#363030] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#363030] placeholder-gray-400 focus:outline-none focus:border-[#00A7B5] focus:ring-1 focus:ring-[#00A7B5] transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#363030] mb-1.5">
                    Position Applying For <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="position"
                    required
                    value={form.position}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#363030] focus:outline-none focus:border-[#00A7B5] focus:ring-1 focus:ring-[#00A7B5] transition bg-white"
                  >
                    <option value="" disabled>Select a position</option>
                    {openings.map((o) => (
                      <option key={o.id} value={o.title}>{o.title}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#363030] mb-1.5">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  name="linkedin"
                  value={form.linkedin}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/your-profile"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#363030] placeholder-gray-400 focus:outline-none focus:border-[#00A7B5] focus:ring-1 focus:ring-[#00A7B5] transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#363030] mb-1.5">
                  Cover Note <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us a bit about yourself and why you want to join VOH..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#363030] placeholder-gray-400 focus:outline-none focus:border-[#00A7B5] focus:ring-1 focus:ring-[#00A7B5] transition resize-none"
                />
              </div>

              <p className="text-xs text-[#5D5D5D]">
                * Please email your resume to{' '}
                <a href="mailto:careers@vohnetwork.com" className="text-[#00A7B5] font-semibold hover:underline">
                  careers@vohnetwork.com
                </a>{' '}
                along with this form submission.
              </p>

              <button
                type="submit"
                className="w-full py-4 bg-[#00A7B5] text-white font-bold text-base rounded-xl hover:bg-[#008a96] transition-colors shadow-md hover:shadow-lg"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
