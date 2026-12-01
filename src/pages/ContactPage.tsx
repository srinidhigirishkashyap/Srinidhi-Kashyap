import React, { useState } from 'react';
import {
  Mail,
  Linkedin,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { SEOHead } from '../components/common/SEOHead';
import { profileData } from '../data/profile';
import { CloserLookSection } from '../components/common/CloserLookSection';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please provide a subject for your inquiry.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 15) {
      newErrors.message = 'Your message must be at least 15 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API delivery handoff with transparent notice
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      subject: '',
      message: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-ivory">
      <SEOHead
        title="Contact &amp; Professional Inquiries"
        description="Connect with Srinidhi Girish Kashyap in Bengaluru, India. Reach out regarding marketing strategy, corporate partnerships, business development, or academic collaboration."
      />

      <PageHeader
        eyebrow="Direct Inquiries &amp; Collaboration"
        title="Let's Connect"
        subtitle="Have an opportunity, corporate partnership idea, or career discussion? I welcome thoughtful inquiries from business leaders, recruiters, and collaborators."
        badge="Bengaluru, India"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Information & Channels (5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-gold-dark text-xs font-semibold tracking-widest uppercase block">
                Direct Channels
              </span>
              <h2 className="text-3xl font-serif font-bold text-navy">
                Open to Meaningful Conversations
              </h2>
              <div className="w-12 h-0.5 bg-gold" />
              <p className="text-sm text-slate-muted leading-relaxed">
                Whether you represent a corporate CSR team, an enterprise technology organization, a marketing consultancy, or an academic institution, I look forward to connecting with you.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-4">
              {/* Location Card */}
              <div className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-5 flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center text-gold flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-navy">
                    Location &amp; Base
                  </h3>
                  <p className="text-xs text-slate-muted mt-0.5">
                    {profileData.location}
                  </p>
                  <span className="text-[11px] text-gold-dark font-medium block mt-1">
                    Available for in-person meetings across Bengaluru &amp; virtual calls worldwide.
                  </span>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-5 flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center text-gold flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-navy">
                    Direct Email
                  </h3>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-xs text-navy font-semibold hover:text-gold-dark hover:underline break-all mt-0.5 block"
                  >
                    {profileData.email}
                  </a>
                  <span className="text-[11px] text-slate-muted block mt-1">
                    Direct inbox for professional inquiries.
                  </span>
                </div>
              </div>

              {/* LinkedIn Card */}
              <div className="bg-ivory-soft rounded-lg border border-slate-muted/20 p-5 flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center text-gold flex-shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-navy">
                    LinkedIn Profile
                  </h3>
                  <a
                    href={profileData.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-navy font-semibold hover:text-gold-dark hover:underline break-all mt-0.5 block"
                  >
                    linkedin.com/in/srinidhi-girish-kashyap
                  </a>
                  <span className="text-[11px] text-slate-muted block mt-1">
                    Primary professional network for industry updates and connections.
                  </span>
                </div>
              </div>
            </div>

            {/* Response Time Policy */}
            <div className="p-4 bg-ivory rounded border border-slate-muted/20 flex items-start space-x-3 text-xs text-slate-muted">
              <Clock className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
              <p>
                <strong>Typical Response Time:</strong> I regularly check inquiries and aim to reply within 24 to 48 hours on business days.
              </p>
            </div>
          </div>

          {/* Contact Form (7 Columns) */}
          <div className="lg:col-span-7 bg-ivory-soft rounded-lg border border-slate-muted/25 p-8 sm:p-10 shadow-card">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-gold/20 text-gold-dark flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-gold-dark" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-navy">
                  Thank You for Reaching Out
                </h3>
                <p className="text-sm text-slate-muted max-w-md mx-auto leading-relaxed">
                  Your message draft has been recorded. For urgent matters, you may also write directly to{' '}
                  <a
                    href={`mailto:${profileData.email}`}
                    className="font-semibold text-navy hover:underline"
                  >
                    {profileData.email}
                  </a>{' '}
                  or connect via LinkedIn.
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-navy text-ivory rounded hover:bg-navy-surface transition-colors"
                  >
                    Send Another Message
                  </button>
                  <a
                    href={`mailto:${profileData.email}?subject=${encodeURIComponent(
                      formData.subject || 'Inquiry'
                    )}&body=${encodeURIComponent(
                      `From: ${formData.fullName} (${formData.email})\n\n${formData.message}`
                    )}`}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-gold text-navy rounded hover:bg-gold-hover transition-colors flex items-center space-x-1.5"
                  >
                    <span>Open in Email App</span>
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="text-xl font-serif font-bold text-navy mb-1">
                    Send a Message
                  </h3>
                  <p className="text-xs text-slate-muted">
                    Fill out the fields below. All fields are required.
                  </p>
                </div>

                {/* Full Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="e.g. Alex Morgan"
                    className={`w-full px-4 py-3 rounded bg-ivory border text-sm text-navy placeholder:text-slate-muted/60 focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                      errors.fullName
                        ? 'border-red-500 bg-red-50/20'
                        : 'border-slate-muted/30 focus:border-gold'
                    }`}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    aria-invalid={!!errors.fullName}
                  />
                  {errors.fullName && (
                    <p
                      id="fullName-error"
                      className="text-xs text-red-600 flex items-center space-x-1 mt-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="e.g. alex.morgan@company.com"
                    className={`w-full px-4 py-3 rounded bg-ivory border text-sm text-navy placeholder:text-slate-muted/60 focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                      errors.email
                        ? 'border-red-500 bg-red-50/20'
                        : 'border-slate-muted/30 focus:border-gold'
                    }`}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="text-xs text-red-600 flex items-center space-x-1 mt-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy"
                  >
                    Subject / Discussion Topic <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="e.g. CSR Partnership Inquiry / Marketing Strategy Role"
                    className={`w-full px-4 py-3 rounded bg-ivory border text-sm text-navy placeholder:text-slate-muted/60 focus:outline-none focus:ring-2 focus:ring-gold transition-colors ${
                      errors.subject
                        ? 'border-red-500 bg-red-50/20'
                        : 'border-slate-muted/30 focus:border-gold'
                    }`}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    aria-invalid={!!errors.subject}
                  />
                  {errors.subject && (
                    <p
                      id="subject-error"
                      className="text-xs text-red-600 flex items-center space-x-1 mt-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Please outline the nature of your inquiry, opportunity, or idea..."
                    className={`w-full px-4 py-3 rounded bg-ivory border text-sm text-navy placeholder:text-slate-muted/60 focus:outline-none focus:ring-2 focus:ring-gold transition-colors resize-y ${
                      errors.message
                        ? 'border-red-500 bg-red-50/20'
                        : 'border-slate-muted/30 focus:border-gold'
                    }`}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="text-xs text-red-600 flex items-center space-x-1 mt-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Integration Transparency Note */}
                <div className="p-3 bg-ivory rounded border border-slate-muted/20 text-[11px] text-slate-muted flex items-start space-x-2">
                  <ShieldCheck className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                  <p>
                    <strong>Delivery Transparency:</strong> Submitting this form displays confirmation and prepares an instant mailto handoff to ensure your inquiry is directly transmitted to <span className="font-semibold text-navy">srinidhi.g.kashyap@gmail.com</span> without third-party data leakage.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 text-xs sm:text-sm font-semibold uppercase tracking-widest bg-gold text-navy rounded hover:bg-gold-hover transition-colors shadow-subtle flex items-center justify-center space-x-2 focus:ring-2 focus:ring-gold disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Processing Submission...</span>
                  ) : (
                    <>
                      <span>Submit Inquiries</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <CloserLookSection />
    </div>
  );
};
