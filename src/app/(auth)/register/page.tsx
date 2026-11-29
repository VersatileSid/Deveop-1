'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BRANCHES, SECTIONS, SEMESTERS } from '@/lib/constants/branches';
import Link from 'next/link';

export default function RegisterPage() {
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [formData, setFormData] = useState({
    fullName: '',
    collegeId: '',
    collegeEmail: '',
    branch: 'CSE',
    section: 'A',
    semester: 1,
    password: '',
  });
  const [otpCode, setOtpCode] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          college_id: formData.collegeId,
          college_email: formData.collegeEmail,
          full_name: formData.fullName,
          branch: formData.branch,
          section: formData.section,
          semester: formData.semester,
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');

      if (data.dev_otp) {
        setDevOtpHint(data.dev_otp);
      }
      setStep('otp');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          college_id: formData.collegeId,
          college_email: formData.collegeEmail,
          full_name: formData.fullName,
          branch: formData.branch,
          section: formData.section,
          semester: formData.semester,
          password: formData.password,
          otp_code: otpCode,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Verification failed');

      router.push('/login?registered=success');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {step === 'form' ? (
        <form className="space-y-4" onSubmit={handleSendOtp}>
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500"
              placeholder="John Doe"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                College ID
              </label>
              <input
                type="text"
                required
                value={formData.collegeId}
                onChange={(e) => setFormData({ ...formData, collegeId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500"
                placeholder="2024-CSE-042"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                College Email
              </label>
              <input
                type="email"
                required
                value={formData.collegeEmail}
                onChange={(e) => setFormData({ ...formData, collegeEmail: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500"
                placeholder="student@college.edu"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Branch
              </label>
              <select
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 bg-white"
              >
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.id}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Section
              </label>
              <select
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 bg-white"
              >
                {SECTIONS.filter((s) => s !== 'ALL').map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Semester
              </label>
              <select
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 bg-white"
              >
                {SEMESTERS.map((sem) => (
                  <option key={sem} value={sem}>
                    Sem {sem}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-medium py-2.5 rounded-lg text-sm shadow-sm transition disabled:opacity-50 mt-2"
          >
            {loading ? 'Sending OTP...' : 'Send Verification OTP'}
          </button>

          <div className="text-center text-sm text-gray-600 pt-2">
            Already registered?{' '}
            <Link href="/login" className="text-brand-600 font-medium hover:underline">
              Sign In
            </Link>
          </div>
        </form>
      ) : (
        <form className="space-y-4" onSubmit={handleVerifyOtp}>
          <div className="bg-brand-50 border border-brand-200 p-4 rounded-xl text-sm text-brand-900 space-y-2">
            <p className="font-semibold">Verification Code Sent!</p>
            <p>We&apos;ve sent a 6-digit OTP to <strong>{formData.collegeEmail}</strong>.</p>
            {devOtpHint && (
              <p className="text-xs font-mono bg-white p-2 rounded border border-brand-300">
                [Dev Mode] OTP: <strong>{devOtpHint}</strong>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Enter 6-Digit OTP Code
            </label>
            <input
              type="text"
              required
              maxLength={6}
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              className="w-full text-center text-2xl font-mono tracking-widest px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500"
              placeholder="123456"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-medium py-2.5 rounded-lg text-sm shadow-sm transition disabled:opacity-50"
          >
            {loading ? 'Verifying & Creating Account...' : 'Verify & Complete Registration'}
          </button>

          <button
            type="button"
            onClick={() => setStep('form')}
            className="w-full text-center text-xs text-gray-500 hover:underline pt-2"
          >
            &larr; Back to registration form
          </button>
        </form>
      )}
    </div>
  );
}
