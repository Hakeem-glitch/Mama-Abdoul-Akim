import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { CollaborationModel, ExpertisePole, LocaleContent } from '../data/kirooData';

interface ContactSectionProps {
  content: LocaleContent['contact'];
  poles: ExpertisePole[];
  plans: CollaborationModel[];
  selectedPoles: string[];
  selectedPlanId: string;
  onTogglePole: (poleId: string) => void;
  onSelectPlan: (planId: string) => void;
}

interface FormErrors {
  name?: string;
  org?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  content,
  poles,
  plans,
  selectedPoles,
  selectedPlanId,
  onTogglePole,
  onSelectPlan,
}) => {
  const [orgTypeIdx, setOrgTypeIdx] = useState(0);
  const orgType = content.form.orgTypes[orgTypeIdx] ?? content.form.orgTypes[0];
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedPlan = plans.find((p) => p.id === selectedPlanId) ?? plans[0];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = content.form.errors.name;
    }
    if (!org.trim()) {
      nextErrors.org = content.form.errors.org;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = content.form.errors.email;
    }
    if (message.trim().length < 10) {
      nextErrors.message = content.form.errors.message;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setOrg('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  const selectedPoleTitles = poles
    .filter((p) => selectedPoles.includes(p.id))
    .map((p) => p.title);

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#000000] text-white">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Bold Top Statement matching DYRA dark footer/contact */}
        <h2
          className="font-display font-bold text-white tracking-tight leading-[1.05] max-w-4xl"
          style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4rem)', textWrap: 'balance' }}
        >
          {content.title}
          <span className="text-[#E52D2B]">.</span>
        </h2>

        <div className="mt-10 pt-12 border-t border-white/30 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Clean DYRA-style conversion lead */}
          <div className="lg:col-span-5">
            <p
              className="font-display font-bold text-white leading-[1.08]"
              style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.6rem)' }}
            >
              {content.leadLine1}
              <br />
              <span className="underline decoration-white decoration-2 underline-offset-8">
                {content.leadLine2}
              </span>
            </p>

            <div className="mt-12 space-y-6">
              {content.nextSteps.map((step) => (
                <div key={step.num} className="flex items-start gap-4">
                  <span className="font-display text-2xl font-bold text-[#E52D2B] tabular-nums shrink-0 leading-none pt-0.5">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-normal text-base sm:text-lg text-white/75">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: High-contrast white rounded-3xl Form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#111111] kiroo-shape-lg p-7 sm:p-10 pl-9 sm:pl-12 pb-10 sm:pb-12 shadow-[0_24px_65px_rgba(0,0,0,0.4)]">
              {submitted ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2 text-[#111111] font-display text-xl sm:text-2xl font-bold">
                    <CheckCircle2 className="w-6 h-6 text-[#E52D2B] shrink-0" aria-hidden="true" />
                    <span>{content.form.successTitle}</span>
                  </div>
                  <p className="mt-3 text-base text-[#4A4A48] leading-relaxed">
                    {content.form.successBody}
                  </p>

                  <div className="mt-6 bg-[#F6F6F6] kiroo-shape-sm p-6 space-y-2.5 text-base">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="font-semibold text-[#111111]">{org}</span>
                      <span className="text-[#4A4A48]">{orgType} · {selectedPlan.title}</span>
                    </div>
                    <p className="text-[#111111]">{name} ({email})</p>
                    {selectedPoleTitles.length > 0 && (
                      <p className="text-[#4A4A48]">
                        {selectedPoleTitles.join(' · ')}
                      </p>
                    )}
                    <p className="text-[#4A4A48] italic">“{message}”</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#111111] hover:bg-[#E52D2B] rounded-full transition-colors min-h-[52px]"
                  >
                    {content.form.resetCta}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2.5">
                      {content.form.orgTypeLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {content.form.orgTypes.map((type, idx) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrgTypeIdx(idx)}
                          className={`px-4 py-2.5 text-center text-sm sm:text-[15px] font-medium rounded-full transition-colors min-h-[46px] ${
                            orgTypeIdx === idx
                              ? 'bg-[#111111] text-white'
                              : 'bg-[#F6F6F6] text-[#4A4A48] hover:text-[#111111]'
                          }`}
                          aria-pressed={orgTypeIdx === idx}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2.5">
                      {content.form.planLabel}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {plans.map((plan) => (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => onSelectPlan(plan.id)}
                          className={`px-4 py-2.5 text-center text-sm sm:text-[15px] font-medium rounded-full transition-colors min-h-[46px] ${
                            selectedPlanId === plan.id
                              ? 'bg-[#111111] text-white'
                              : 'bg-[#F6F6F6] text-[#4A4A48] hover:text-[#111111]'
                          }`}
                          aria-pressed={selectedPlanId === plan.id}
                        >
                          {plan.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2.5">
                      {content.form.polesLabel}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {poles.map((pole) => {
                        const checked = selectedPoles.includes(pole.id);
                        return (
                          <label
                            key={pole.id}
                            className={`flex items-center gap-3 px-4 py-3 kiroo-shape-sm cursor-pointer text-sm sm:text-base transition-colors min-h-[48px] ${
                              checked
                                ? 'bg-[#111111] text-white font-medium'
                                : 'bg-[#F6F6F6] text-[#4A4A48] hover:text-[#111111]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onTogglePole(pole.id)}
                              className="w-4 h-4 accent-[#E52D2B] rounded shrink-0"
                            />
                            <span className="truncate">{pole.number}. {pole.title}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="kiroo-name" className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2">
                        {content.form.nameLabel} *
                      </label>
                      <input
                        id="kiroo-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={content.form.namePlaceholder}
                        className="w-full px-4 py-3 text-base bg-[#F6F6F6] border border-transparent focus:border-[#111111] focus:bg-white rounded-xl text-[#111111] placeholder:text-[#4A4A48]/60 focus:outline-none min-h-[50px]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#C82220]">
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="kiroo-org" className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2">
                        {content.form.orgLabel} *
                      </label>
                      <input
                        id="kiroo-org"
                        type="text"
                        value={org}
                        onChange={(e) => {
                          setOrg(e.target.value);
                          if (errors.org) setErrors((prev) => ({ ...prev, org: undefined }));
                        }}
                        placeholder={content.form.orgPlaceholder}
                        className="w-full px-4 py-3 text-base bg-[#F6F6F6] border border-transparent focus:border-[#111111] focus:bg-white rounded-xl text-[#111111] placeholder:text-[#4A4A48]/60 focus:outline-none min-h-[50px]"
                      />
                      {errors.org && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#C82220]">
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{errors.org}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="kiroo-email" className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2">
                        {content.form.emailLabel} *
                      </label>
                      <input
                        id="kiroo-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={content.form.emailPlaceholder}
                        className="w-full px-4 py-3 text-base bg-[#F6F6F6] border border-transparent focus:border-[#111111] focus:bg-white rounded-xl text-[#111111] placeholder:text-[#4A4A48]/60 focus:outline-none min-h-[50px]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#C82220]">
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="kiroo-phone" className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2">
                        {content.form.phoneLabel}
                      </label>
                      <input
                        id="kiroo-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={content.form.phonePlaceholder}
                        className="w-full px-4 py-3 text-base bg-[#F6F6F6] border border-transparent focus:border-[#111111] focus:bg-white rounded-xl text-[#111111] placeholder:text-[#4A4A48]/60 focus:outline-none min-h-[50px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="kiroo-message" className="block text-sm sm:text-[15px] font-semibold text-[#111111] mb-2">
                      {content.form.messageLabel} *
                    </label>
                    <textarea
                      id="kiroo-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={content.form.messagePlaceholder}
                      className="w-full px-5 py-3.5 text-base bg-[#F6F6F6] border border-transparent focus:border-[#111111] focus:bg-white kiroo-shape-sm text-[#111111] placeholder:text-[#4A4A48]/60 focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#C82220]">
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-sm text-[#4A4A48]">
                      {content.form.requiredNote}
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-[#111111] hover:bg-[#E52D2B] rounded-full transition-colors duration-150 whitespace-nowrap min-h-[52px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E52D2B]"
                    >
                      <span>{content.form.submitCta}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
