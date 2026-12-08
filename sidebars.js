// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/whitepaper';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents (a "default template" left sidebar), instead of a doc-nav
 * sidebar on the left plus a separate on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in whitepaper.md. If you rename a heading's anchor, change it here too.
 */

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'whitepaper',
      label: 'Strengthening Campus Micromobility at UCSB',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Document Outline</div>',
      defaultStyle: true,
    },
    {
      type: 'link',
      label: '1.0 Abstract',
      href: `${PAPER}#abstract`,
    },
    {
      type: 'link',
      label: '2.0 Introduction',
      href: `${PAPER}#introduction`,
    },
    {
      type: 'category',
      label: '3.0 Problem: Security & Access',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'link',
          label: '3.1 Extent of Bicycle Theft & Use',
          href: `${PAPER}#theft-extent`,
        },
        {
          type: 'link',
          label: '3.2 Mental & Emotional Well-Being',
          href: `${PAPER}#mental-health`,
        },
        {
          type: 'link',
          label: '3.3 Financial Barriers & Access',
          href: `${PAPER}#financial-barriers`,
        },
        {
          type: 'link',
          label: '3.4 Security Measure Limitations',
          href: `${PAPER}#security-limitations`,
        },
        {
          type: 'link',
          label: '3.5 Underreporting & Data Gaps',
          href: `${PAPER}#underreporting`,
        },
      ],
    },
    {
      type: 'category',
      label: '4.0 Proposed Improvements',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'link',
          label: '4.1 Overview of Proposal',
          href: `${PAPER}#proposal-overview`,
        },
        {
          type: 'link',
          label: '4.2 Short-Term Bike Rental Program',
          href: `${PAPER}#rental-program`,
        },
        {
          type: 'link',
          label: '4.3 Existing Programs',
          href: `${PAPER}#existing-programs`,
        },
        {
          type: 'link',
          label: '4.4 Program Implementation',
          href: `${PAPER}#implementation`,
        },
        {
          type: 'link',
          label: '4.5 Improvements to Bicycle Parking',
          href: `${PAPER}#parking`,
        },
        {
          type: 'link',
          label: '4.6 Expansion of Surveillance',
          href: `${PAPER}#surveillance`,
        },
      ],
    },
    {
      type: 'link',
      label: '5.0 Conclusion',
      href: `${PAPER}#conclusion`,
    },
        {
      type: 'category',
      label: '6.0 Appendix',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'link',
          label: '6.1 Survey Methodology',
          href: `${PAPER}#survey_methodology`,
        },
      ],
    },
    {
      type: 'link',
      label: 'References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
