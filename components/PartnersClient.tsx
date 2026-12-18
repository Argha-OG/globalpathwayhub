'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaChalkboardUser,
  FaCheck,
  FaChevronDown,
  FaEnvelope,
  FaPaperPlane,
  FaShieldHalved,
  FaWhatsapp,
} from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CountryFlag from '@/components/CountryFlag';
import { BANGLADESH_DISTRICTS } from '@/lib/bangladesh';
import {
  TEACHER_PARTNER_FAQS,
  TEACHER_PARTNER_STEPS,
  TEACHER_REWARD_TIERS,
  CONTACT_CHANNELS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '@/lib/partner-program';

export default function PartnersClient() {
  const [studentsCount, setStudentsCount] = useState(4);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    institution: '',
    district: 'Dhaka',
    phone: '',
    email: '',
    designation: 'High School / College Teacher',
  });

  const minTotal = studentsCount * 25000;
  const maxTotal = studentsCount * 60000;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const toastId = toast.loading('Registering your teacher partner request...');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.name,
          email: form.email,
          phone: form.phone,
          city: form.district,
          leadSource: 'teacher_partner',
          notes: `Teacher Partnership Application\nInstitution: ${form.institution}\nDesignation: ${form.designation}\nDistrict: ${form.district}\nExpected referrals/year: ${studentsCount}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Submission failed');
      }
      toast.success('Application received! Our partner desk will message you on WhatsApp.', {
        id: toastId,
      });
      setSubmitted(true);
    } catch (err: any) {
      toast.error(err.message || 'Could not submit. Please use WhatsApp below.', { id: toastId });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full pb-20 text-[#111827]">
      {/* Hero */}
      <section className="w-full bg-[#064E3B] text-white border-b border-[#10B981]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#FBBF24] text-[#111827] text-xs font-black uppercase tracking-wider">
              <FaChalkboardUser className="h-3.5 w-3.5" />
              All 64 Districts · Bangladesh Educator Network
            </span>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.06]">
              High School &amp; College Teachers: Earn{' '}
              <span className="text-[#FBBF24] tabular-nums">৳25,000 – ৳60,000</span>{' '}
              Per Successful Student
            </h1>

            <p className="text-base text-white/85 leading-relaxed max-w-2xl">
              Turn your students’ trust into meaningful extra income alongside your teaching salary. Refer SSC, HSC, or Honours students who dream of studying abroad — Global Pathway Hub handles every admission, scholarship, and visa step cleanly.
            </p>

            <p className="text-sm sm:text-base font-semibold text-[#10B981]">
              স্কুল, কলেজ, মাদ্রাসা ও কোচিংয়ের শিক্ষকরা কোনো বিনিয়োগ ছাড়াই বাংলাদেশের যেকোনো জেলা থেকে পার্টনার হয়ে প্রতি সফল শিক্ষার্থীতে ২৫,০০০ থেকে ৬০,০০০ টাকা আয় করুন।
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#partner-form">
                <button
                  type="button"
                  className="relative overflow-hidden h-12 px-6 rounded-lg bg-[#FBBF24] hover:bg-[#F59E0B] text-[#111827] font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 shadow-md"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 animate-shine"
                    style={{
                      background:
                        'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)',
                      width: '55%',
                    }}
                  />
                  <span>Register Free Now</span>
                  <FaArrowRight className="h-3.5 w-3.5" />
                </button>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Global Pathway Hub, I am a teacher interested in partnering (25K–60K BDT per student).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-5 rounded-lg text-white font-black text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 border-2 border-[#128C3E] animate-heartbeat"
                style={{ background: '#25D366' }}
              >
                <FaWhatsapp className="h-5 w-5" />
                <span>WhatsApp Partner Desk</span>
              </a>
            </div>
          </div>

          {/* Interactive Earnings Calculator */}
          <div className="lg:col-span-5 bg-[#064E3B] border border-[#10B981]/35 rounded-lg p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-lg font-black text-white">Interactive Income Calculator</h2>
              <p className="text-xs text-white/75 mt-1">
                Slide to see how much you can earn alongside your teaching salary.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-white/80">Students Enrolled Per Year</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#FBBF24] text-[#111827] font-black tabular-nums">
                  {studentsCount} {studentsCount === 1 ? 'student' : 'students'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                value={studentsCount}
                onChange={(e) => setStudentsCount(Number(e.target.value))}
                aria-label="Students enrolled per year"
                className="w-full accent-[#FBBF24] cursor-pointer"
              />
            </div>

            <div className="rounded-lg bg-white/10 border border-[#FBBF24]/40 p-5 text-center space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
                Potential Annual Honorarium
              </p>
              <p className="text-3xl font-black text-[#FBBF24] tabular-nums">
                ৳{minTotal.toLocaleString()} – ৳{maxTotal.toLocaleString()}
              </p>
              <p className="text-[11px] text-white/75">
                Direct payout via Bank Transfer, bKash, or Nagad
              </p>
            </div>

            <ul className="space-y-2 text-xs text-white/90">
              {[
                'No registration fee or monthly target',
                'Written partner agreement for complete trust',
                'Dedicated WhatsApp coordinator for your district',
                'Free Bangla & English brochures for parents',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <FaCheck className="h-3.5 w-3.5 text-[#10B981] mt-0.5 flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-16">
        {/* 4 Steps */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight border-b border-[#111827]/15 pb-3">
            How the Teacher Partnership Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEACHER_PARTNER_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#111827]/15 rounded-lg p-5 space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#111827] text-[#FBBF24] font-black text-xs tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-base font-black text-[#111827]">{item.title}</h3>
                <p className="text-xs font-semibold text-[#047857]">{item.bnTitle}</p>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Payout Tiers Table */}
        <section className="space-y-5">
          <div className="border-b border-[#111827]/15 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight">
              Partner Reward Tiers by Destination (BDT)
            </h2>
            <p className="text-sm text-[#57534E] mt-1">
              Transparent per-student honorarium issued once visa is approved and enrollment is confirmed.
            </p>
          </div>
          <div className="overflow-x-auto bg-white border border-[#111827]/15 rounded-lg">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="bg-[#111827] text-white text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4 font-black">Destination</th>
                  <th className="py-3 px-4 font-black">Teacher Reward / Student</th>
                  <th className="py-3 px-4 font-black">Typical Timeline</th>
                  <th className="py-3 px-4 font-black">Student Demand</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111827]/10 text-xs sm:text-sm tabular-nums">
                {TEACHER_REWARD_TIERS.map((tier) => (
                  <tr key={tier.code} className="hover:bg-[#FAFAF9]">
                    <td className="py-3.5 px-4 font-black text-[#111827]">
                      <div className="flex items-center gap-2.5">
                        <CountryFlag country={tier.destination} size="sm" />
                        <span>{tier.destination}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-[#FBBF24]/35 text-[#111827] font-black">
                        {tier.displayRange}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#57534E] font-medium">{tier.typicalTimeline}</td>
                    <td className="py-3.5 px-4 text-[#047857] font-bold">{tier.studentDemand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Registration Form + Direct Desk */}
        <section id="partner-form" className="grid grid-cols-1 lg:grid-cols-12 gap-6 scroll-mt-24">
          <div className="lg:col-span-7 bg-white border border-[#111827]/15 rounded-lg p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-2xl font-black text-[#111827]">
                Free Teacher Partner Registration
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] mt-1">
                Submit your details below — our coordinator will send your partner guide via WhatsApp &amp; Email within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-lg bg-[#F5F5F4] border border-[#10B981] p-6 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-lg bg-[#25D366] text-white flex items-center justify-center">
                  <FaCheck className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-black text-[#111827]">Thank You, Partner!</h3>
                <p className="text-sm text-[#57534E]">
                  Your registration has been recorded. For immediate onboarding, message our CEO desk directly on WhatsApp.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Global Pathway Hub, I just submitted my Teacher Partner registration.\nName: ${form.name}\nInstitution: ${form.institution}\nDistrict: ${form.district}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-lg text-white font-bold text-xs uppercase tracking-wider border border-[#128C3E]"
                  style={{ background: '#25D366' }}
                >
                  <FaWhatsapp className="h-4 w-4" />
                  Confirm on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="t-name" className="text-xs font-bold text-[#111827]">
                      Full Name *
                    </label>
                    <Input
                      id="t-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Md. Rafiqul Islam"
                      className="rounded-lg border-[#111827]/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="t-phone" className="text-xs font-bold text-[#111827]">
                      WhatsApp / Mobile Number *
                    </label>
                    <Input
                      id="t-phone"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="01XXXXXXXXX"
                      className="rounded-lg border-[#111827]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="t-inst" className="text-xs font-bold text-[#111827]">
                      School / College / Coaching Name *
                    </label>
                    <Input
                      id="t-inst"
                      required
                      value={form.institution}
                      onChange={(e) => setForm({ ...form, institution: e.target.value })}
                      placeholder="e.g. Rajshahi Collegiate School"
                      className="rounded-lg border-[#111827]/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="t-district" className="text-xs font-bold text-[#111827]">
                      District (All 64 Districts) *
                    </label>
                    <select
                      id="t-district"
                      value={form.district}
                      onChange={(e) => setForm({ ...form, district: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-[#111827]/20 bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    >
                      {BANGLADESH_DISTRICTS.map((d) => (
                        <option key={d.slug} value={d.name}>
                          {d.name} ({d.division})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="t-email" className="text-xs font-bold text-[#111827]">
                      Email Address (Optional)
                    </label>
                    <Input
                      id="t-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="teacher@email.com"
                      className="rounded-lg border-[#111827]/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="t-role" className="text-xs font-bold text-[#111827]">
                      Designation
                    </label>
                    <Input
                      id="t-role"
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      placeholder="Lecturer / Assistant Teacher"
                      className="rounded-lg border-[#111827]/20"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 rounded-lg bg-[#111827] hover:bg-[#064E3B] text-[#FBBF24] font-black text-xs uppercase tracking-wider gap-2"
                >
                  <FaPaperPlane className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Submitting...' : 'Submit Free Partner Registration'}</span>
                </Button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#064E3B] text-white rounded-lg p-6 space-y-4 border border-[#10B981]/30">
              <div className="flex items-center gap-2 text-[#FBBF24]">
                <FaShieldHalved className="h-5 w-5" />
                <h3 className="text-base font-black">Why Teachers Trust Us</h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/85 leading-relaxed">
                <li>• Zero false promises — students see official university tuition before applying.</li>
                <li>• Transparent written honorarium terms (৳25,000–৳60,000 BDT per enrolled student).</li>
                <li>• Real Mirpur-10 Dhaka headquarters where parents &amp; students can verify us in person.</li>
                <li>• Full status updates shared with you via WhatsApp at every step.</li>
              </ul>
            </div>

            <div className="bg-white border border-[#111827]/15 rounded-lg p-6 space-y-3">
              <h3 className="text-sm font-black text-[#111827] uppercase tracking-wider">
                Direct Partner Onboarding
              </h3>
              <a
                href={buildWhatsAppUrl(
                  'Hello Global Pathway Hub, I am a teacher looking to join as a partner from Bangladesh.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-10 rounded-lg text-white font-black text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 border border-[#128C3E]"
                style={{ background: '#25D366' }}
              >
                <FaWhatsapp className="h-4 w-4" />
                <span>WhatsApp: {CONTACT_CHANNELS.phoneDisplay}</span>
              </a>
              <a
                href={buildMailtoUrl(
                  'Teacher Partnership Inquiry — Global Pathway Hub',
                  'Hello Global Pathway Hub,\n\nI would like to register as a Teacher Partner.\nName:\nSchool/College:\nDistrict:\nPhone:'
                )}
                className="w-full h-10 rounded-lg bg-[#F5F5F4] hover:bg-[#111827] text-[#111827] hover:text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors border border-[#111827]/15"
              >
                <FaEnvelope className="h-3.5 w-3.5" />
                <span>{CONTACT_CHANNELS.email}</span>
              </a>
              <Link
                href="/bangladesh"
                className="block text-center text-xs font-bold text-[#047857] hover:underline pt-1"
              >
                View All 64 Bangladesh District Pages →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight border-b border-[#111827]/15 pb-3">
            Teacher Partnership FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TEACHER_PARTNER_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#111827]/15 rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-black text-[#111827]">{faq.question}</span>
                    <FaChevronDown
                      className={`h-3.5 w-3.5 text-[#047857] flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#57534E] leading-relaxed border-t border-[#111827]/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
