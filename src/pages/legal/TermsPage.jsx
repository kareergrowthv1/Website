import React from 'react';
import LegalPage from '../../components/layout/LegalPage';
import { termsHtml } from '../../data/legalContent';

const TermsPage = () => (
  <LegalPage title="Terms of Service" effectiveDate="December 6, 2026" html={termsHtml} />
);

export default TermsPage;
