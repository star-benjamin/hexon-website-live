import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { company } from './data/company';

const SERVICE_ID = 'hexon_gmail';
const TEMPLATE_ID = 'template_cpl2dnv';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const field =
  'min-h-11 w-full rounded border border-line border-b-muted bg-canvas px-3 py-2.5 text-[15px] focus:border-b-brand';
const label = 'mb-1.5 block text-sm font-semibold';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const ContactForm = () => {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');

    try {
      if (!PUBLIC_KEY) throw new Error('VITE_EMAILJS_PUBLIC_KEY is not set');
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-lg border border-line bg-card p-5 shadow-card md:p-9">
      <h2 className="text-2xl font-semibold tracking-tight">Request a quote</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="from_name" className={label}>Full name</label>
          <input id="from_name" name="from_name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="reply_to" className={label}>Email address</label>
          <input id="reply_to" name="reply_to" type="email" required autoComplete="email" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="service" className={label}>Service required</label>
        <select id="service" name="service" className={field}>
          <option>CCTV & Surveillance</option>
          <option>Biometric Access</option>
          <option>Solar System Installation</option>
          <option>General Inquiry</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className={label}>Your message</label>
        <textarea id="message" name="message" rows={6} required aria-describedby="message-hint" className={`${field} resize-y`} />
        <p id="message-hint" className="mt-1.5 text-[13px] text-muted">
          Location, size of the site and timing help us quote faster.
        </p>
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="min-h-11 rounded bg-brand px-6 text-[15px] font-semibold text-on-brand transition-colors hover:bg-brand-hover disabled:opacity-60 sm:self-start"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <div aria-live="polite" className="text-[15px]">
        {status === 'sent' && <p className="text-success">Your message has been sent. We’ll be in touch soon.</p>}
        {status === 'failed' && (
          <p className="text-danger">
            Your message wasn’t sent. Please try again, or email{' '}
            <a href={`mailto:${company.email}`} className="break-all underline">{company.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
