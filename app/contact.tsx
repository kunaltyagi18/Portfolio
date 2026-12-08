'use client';

import { ArrowRight, ArrowUpRight, Check, ChevronDown, Copy, Mail } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { contactEmail } from './content';
import { ActionLink, AnimatedTitle, CardFinish, Eyebrow, FilmImage } from './portfolio-ui';
import styles from './contact.module.css';

const briefMinimum = 15;
const briefLimit = 800;
const requiredFields = ['name', 'email', 'brief'] as const;
type RequiredField = (typeof requiredFields)[number];
type Inquiry = Record<RequiredField | 'type', string>;
type Errors = Partial<Record<RequiredField, string>>;

function fieldError(field: RequiredField, value: string, typeMismatch = false) {
  const text = value.trim();
  switch (field) {
    case 'name':
      if (!text) return 'Enter your name.';
      return text.length > 100 ? 'Use 100 characters or fewer.' : '';
    case 'email':
      if (!text) return 'Enter your email address.';
      return !typeMismatch && text.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
        ? ''
        : 'Enter a valid email address, such as name@example.com.';
    case 'brief':
      if (!text) return 'Add a short description of your project.';
      if (text.length < briefMinimum) return `Use at least ${briefMinimum} characters.`;
      return text.length > briefLimit ? `Use ${briefLimit} characters or fewer.` : '';
  }
}

export function InquiryForm() {
  const id = useId();
  const [details, setDetails] = useState<Inquiry>({ name: '', email: '', type: '', brief: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const draftField = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (draft) draftHeading.current?.focus();
  }, [draft]);

  const fieldProps = (field: RequiredField) => ({
    id: `${id}-${field}`,
    name: field,
    required: true,
    value: details[field],
    'aria-invalid': !!errors[field],
    'aria-describedby': errors[field] ? `${id}-${field}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value, validity } = event.currentTarget;
      setDetails((previous) => ({ ...previous, [field]: value }));
      setErrors((previous) => previous[field]
        ? { ...previous, [field]: fieldError(field, value, validity.typeMismatch) }
        : previous);
    },
    onBlur: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value, validity } = event.currentTarget;
      setErrors((previous) => value.trim() || previous[field]
        ? { ...previous, [field]: fieldError(field, value, validity.typeMismatch) }
        : previous);
    },
  });

  const errorText = (field: RequiredField) => errors[field] && (
    <span id={`${id}-${field}-error`} className={styles.error}>{errors[field]}</span>
  );

  function prepareInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (field: keyof Inquiry) => String(data.get(field) ?? '').trim();
    const values = { name: read('name'), email: read('email'), type: read('type'), brief: read('brief') };
    const emailInput = form.elements.namedItem('email');
    const nextErrors = {
      name: fieldError('name', values.name),
      email: fieldError('email', values.email, emailInput instanceof HTMLInputElement && emailInput.validity.typeMismatch),
      brief: fieldError('brief', values.brief),
    };
    const firstError = requiredFields.find((field) => nextErrors[field]);
    setDetails(values);
    setErrors(nextErrors);

    if (firstError) {
      const input = form.elements.namedItem(firstError);
      if (input instanceof HTMLElement) requestAnimationFrame(() => input.focus());
      return;
    }

    setCopyStatus('');
    setDraft(`Name: ${values.name}\nEmail: ${values.email}${values.type ? `\nProject type: ${values.type}` : ''}\n\n${values.brief}`);
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus('Draft copied.');
    } catch {
      draftField.current?.focus();
      draftField.current?.select();
      setCopyStatus('Draft selected. Use your device’s Copy command.');
    }
  }

  if (draft) {
    return (
      <div className={styles.result}>
        <h4 ref={draftHeading} tabIndex={-1} className={styles.resultTitle}>
          <Check size={19} aria-hidden="true" /> Your draft is ready
        </h4>
        <label className={styles.field}>
          Email draft
          <textarea rows={6} ref={draftField} value={draft} readOnly />
        </label>
        <div className={styles.actions}>
          <ActionLink href={`mailto:${contactEmail}?subject=Project%20inquiry&body=${encodeURIComponent(draft)}`}>
            Open email draft
          </ActionLink>
          <button type="button" className="action action-ghost" onClick={copyDraft}>
            Copy draft <Copy size={16} aria-hidden="true" />
          </button>
          <button type="button" className={styles.edit} onClick={() => {
            setDraft('');
            requestAnimationFrame(() => document.getElementById(`${id}-name`)?.focus());
          }}>
            Edit details
          </button>
        </div>
        <div role="status" className={styles.help}>{copyStatus}</div>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={prepareInquiry} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={`${id}-name`}>Your name</label>
          <input {...fieldProps('name')} autoComplete="name" placeholder="Full name" maxLength={100} />
          {errorText('name')}
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-email`}>Email address</label>
          <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} />
          {errorText('email')}
        </div>
      </div>

      <label className={styles.field}>
        <span>Project type <span className={styles.optional}>(optional)</span></span>
        <span className={styles.select}>
          <select name="type" value={details.type} onChange={(event) => setDetails({ ...details, type: event.target.value })}>
            <option value="">Choose a project type</option>
            <option>Film direction</option>
            <option>Creative production</option>
            <option>Editing &amp; motion</option>
            <option>Other</option>
          </select>
          <ChevronDown size={17} aria-hidden="true" />
        </span>
      </label>

      <div className={styles.field}>
        <label htmlFor={`${id}-brief`}>What are you planning?</label>
        <textarea {...fieldProps('brief')} rows={4} maxLength={briefLimit} placeholder="The idea, what you need, and your rough timeline" />
        {errorText('brief')}
      </div>

      <div className={styles.submit}>
        <button type="submit" className="action">
          Prepare inquiry <ArrowRight size={18} aria-hidden="true" />
        </button>
        <span className={styles.help}>We’ll prepare a draft for your email app.</span>
      </div>
    </form>
  );
}

export function ContactSection() {
  return (
    <section className={styles.contact} aria-labelledby="contact-heading">
      <div className={styles.intro} data-entrance>
        <div className="section-title">
          <Eyebrow>Get in touch</Eyebrow>
          <AnimatedTitle id="contact-heading" text={'Have a story\nin mind?'} />
        </div>
        <p data-entrance-copy>Tell me what you’re making and where you need a hand, from the first concept to the final cut.</p>
        <div className={`${styles.photo} motion-card`} data-image-reveal="side">
          <FilmImage name="film-set" sizes="(max-width: 767px) 100vw, 44vw" />
          <a className={styles.email} href={`mailto:${contactEmail}`}>
            <span className={styles.emailIcon}><Mail size={21} aria-hidden="true" /></span>
            <span><strong>Email Vinayak</strong><span>{contactEmail}</span></span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <CardFinish />
        </div>
      </div>
      <div className={styles.panel} data-rise>
        <h3>Tell me about your project</h3>
        <InquiryForm />
      </div>
    </section>
  );
}
