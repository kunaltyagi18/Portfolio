import { Plus } from 'lucide-react';
import { AnimatedTitle, Eyebrow } from './portfolio-ui';
import styles from './home-additions.module.css';

const faq = [
  {
    question: 'What kinds of projects can we work on together?',
    answer:
      'Vinayak works on short films, music videos, brand and fashion campaigns, and digital content. Project support can span creative development, direction, production, editing and motion graphics.',
  },
  {
    question: 'Can I enquire about editing or motion graphics only?',
    answer:
      'Yes. Editing and motion graphics are available for projects with existing footage. Share what has been shot, what you need delivered and any visual references you already have.',
  },
  {
    question: 'How early should I get in touch?',
    answer:
      'Share your target shoot or delivery date in the first enquiry. The scope, shoot requirements and amount of post-production will help determine the schedule.',
  },
  {
    question: 'What should I include in a project enquiry?',
    answer:
      'A short brief, the formats you need and any deadlines you know are a good starting point. Include a budget range or references if they are already available.',
    enquiry: true,
  },
];

export function ProductionFAQ() {
  return (
    <section
      id="faq"
      className={`${styles.faq} section light-surface`}
      aria-labelledby="faq-heading"
    >
      <div className={`${styles.faqLayout} shell`}>
        <div className="section-title" data-entrance>
          <Eyebrow>Frequently asked questions</Eyebrow>
          <AnimatedTitle id="faq-heading" text={'Planning\nyour production'} />
        </div>
        <div className={styles.questions} data-stagger="compact">
          {faq.map(({ question, answer, enquiry }) => (
            <details
              name="production-faq"
              className={styles.question}
              data-rise
              key={question}
            >
              <summary>
                {question}
                <Plus size={20} strokeWidth={1.8} aria-hidden="true" />
              </summary>
              <div className={styles.answer}>
                <p>{answer}</p>
                {enquiry && (
                  <a className="text-link" href="#contact">
                    Go to project enquiries
                  </a>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
