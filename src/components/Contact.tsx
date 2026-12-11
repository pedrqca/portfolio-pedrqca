import { useRef, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Check, Github, Linkedin, LoaderCircle, Mail, Send } from 'lucide-react';
import { personalInfo } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

interface FormStatus {
  success: boolean;
  message: string;
}

export function Contact() {
  const { t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setStatus({
        success: false,
        message: `${t.contact.notConfigured} ${personalInfo.email}`,
      });
      return;
    }

    setIsSending(true);
    setStatus(null);

    try {
      await emailjs.sendForm(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus({
        success: true,
        message: t.contact.success,
      });
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus({
        success: false,
        message: t.contact.failure,
      });
    } finally {
      setIsSending(false);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  }

  return (
    <section id="contact" className="border-y border-line bg-[#0d0d0d] py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-10 border-b border-line pb-7 sm:mb-12 sm:pb-9">
          <p className="section-kicker">{t.contact.kicker}</p>
          <h2 className="mt-7 max-w-[1050px] font-display text-5xl uppercase leading-[0.92] text-paper sm:text-7xl lg:text-8xl">{t.contact.title}</h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="max-w-xl text-sm leading-7 text-muted sm:text-base">
              {t.contact.introduction}
            </p>

            <div className="mt-8 space-y-5 font-mono text-[11px]">
              <a href={`mailto:${personalInfo.email}`} className="group flex w-fit items-center gap-3 text-paper transition-colors hover:text-acid">
                <Mail size={15} className="text-acid" /> {personalInfo.email} <ArrowUpRight size={12} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="group flex w-fit items-center gap-3 text-paper transition-colors hover:text-acid">
                <Linkedin size={15} className="text-acid" /> LINKEDIN <ArrowUpRight size={12} />
              </a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="group flex w-fit items-center gap-3 text-paper transition-colors hover:text-acid">
                <Github size={15} className="text-acid" /> GITHUB <ArrowUpRight size={12} />
              </a>
            </div>

            <button type="button" onClick={copyEmail} className="mt-8 inline-flex min-h-11 items-center gap-2 border border-acid px-4 py-3 font-mono text-[9px] font-semibold text-acid transition-colors hover:bg-acid hover:text-ink" aria-live="polite">
              {copied ? <Check size={14} /> : <Mail size={14} />}
              {copied ? t.contact.copied : t.contact.copyEmail}
            </button>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="border border-line bg-panel p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block font-mono text-[9px] text-muted">{t.contact.name}</label>
                <input
                  id="contact-name"
                  type="text"
                  name="user_name"
                  autoComplete="name"
                  required
                  placeholder={t.contact.namePlaceholder}
                  className="min-h-12 w-full border border-line bg-ink px-3 text-sm text-paper placeholder:text-muted/70 focus:border-acid focus:outline-none focus:ring-1 focus:ring-acid"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block font-mono text-[9px] text-muted">{t.contact.email}</label>
                <input
                  id="contact-email"
                  type="email"
                  name="user_email"
                  autoComplete="email"
                  required
                  placeholder={t.contact.emailPlaceholder}
                  className="min-h-12 w-full border border-line bg-ink px-3 text-sm text-paper placeholder:text-muted/70 focus:border-acid focus:outline-none focus:ring-1 focus:ring-acid"
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block font-mono text-[9px] text-muted">{t.contact.message}</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder={t.contact.messagePlaceholder}
                className="w-full resize-y border border-line bg-ink px-3 py-3 text-sm leading-6 text-paper placeholder:text-muted/70 focus:border-acid focus:outline-none focus:ring-1 focus:ring-acid"
              />
            </div>

            {status && (
              <div
                role={status.success ? 'status' : 'alert'}
                aria-live={status.success ? 'polite' : 'assertive'}
                aria-atomic="true"
                className={`mt-5 border px-3 py-3 text-xs leading-5 ${status.success ? 'border-acid/60 text-acid' : 'border-red-500/60 text-red-300'}`}
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSending}
              aria-busy={isSending}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-acid px-4 font-mono text-[10px] font-semibold text-ink transition-colors hover:bg-paper disabled:cursor-wait disabled:opacity-60"
            >
              {isSending ? <LoaderCircle size={15} className="animate-spin" /> : <Send size={14} />}
              {isSending ? t.contact.sending : t.contact.send}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}