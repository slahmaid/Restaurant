/**
 * Accessibility statement & privacy policy — have counsel review before launch.
 */

export type LegalSection = {
  heading: string
  paragraphs: string[]
}

export const ACCESSIBILITY = {
  title: 'Accessibility statement',
  lastUpdated: 'March 2026',
  intro:
    'Mercato is committed to making our website usable for people of all abilities. We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA where practical for a small business site.',
  sections: [
    {
      heading: 'What we do',
      paragraphs: [
        'We use semantic HTML, descriptive link text, and sufficient color contrast on our primary templates. Forms and interactive components are built to work with keyboards and screen readers where we control the code.',
        'Our reservation and mapping features may be provided by third parties (for example OpenTable or Google Maps). Those experiences follow the provider’s own accessibility practices.',
      ],
    },
    {
      heading: 'Feedback',
      paragraphs: [
        'If you have difficulty using any part of this site, please email us at the address on our Visit page with “Accessibility” in the subject line. We take feedback seriously and will try to offer an alternative or fix where we can.',
      ],
    },
    {
      heading: 'Limitations',
      paragraphs: [
        'We may not be able to remediate every legacy PDF or embedded widget immediately. We will prioritize barriers reported by guests and staff.',
      ],
    },
  ] as LegalSection[],
}

export const PRIVACY = {
  title: 'Privacy policy',
  lastUpdated: 'March 2026',
  intro:
    'This policy describes how Mercato (“we,” “us”) handles information when you use mercatoseattle.com (the “Site”). It is meant to be short and readable; it is not legal advice.',
  sections: [
    {
      heading: 'Information we collect',
      paragraphs: [
        'When you contact us by email or phone, we receive whatever you choose to send (for example your name, event date, or dietary needs).',
        'We do not sell your personal information. We use information you provide to respond to inquiries, fulfill reservations made through our partners, and operate the restaurant.',
      ],
    },
    {
      heading: 'Cookies and analytics',
      paragraphs: [
        'The Site may use cookies or similar technologies for basic traffic analytics (for example to understand which pages are viewed). You can control cookies through your browser settings.',
      ],
    },
    {
      heading: 'Third-party services',
      paragraphs: [
        'Online reservations, maps, fonts, or analytics may be served by third parties. Their use of data is governed by their respective privacy policies. We encourage you to review those policies when you use embedded booking or map features.',
      ],
    },
    {
      heading: 'Retention',
      paragraphs: [
        'We keep business records and correspondence only as long as needed for operations, accounting, or legal requirements.',
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'The Site is not directed at children under 13, and we do not knowingly collect personal information from children.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'We may update this policy from time to time. The “Last updated” date at the top will change when we do.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        'Questions about this policy: use the email on our Visit page and include “Privacy” in the subject line.',
      ],
    },
  ] as LegalSection[],
}
