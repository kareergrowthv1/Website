import React from 'react';

const LegalPage = ({ title, effectiveDate, html }) => (
  <main className="min-h-screen bg-cream pt-28 md:pt-32 lg:pt-36 pb-16 md:pb-24 font-sans text-perk-black antialiased overflow-x-clip">
    <div className="mx-auto w-full max-w-3xl px-5 sm:px-8 lg:px-10">
      <header className="mb-8 md:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight break-words">{title}</h1>
        <p className="mt-3 text-sm font-semibold text-perk-black/50">Effective date: {effectiveDate}</p>
      </header>
      <div className="legal-content" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  </main>
);

export default LegalPage;
