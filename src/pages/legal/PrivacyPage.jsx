import React from 'react';
import LegalPage from '../../components/layout/LegalPage';
import { privacyHtml } from '../../data/legalContent';

const PrivacyPage = () => (
  <LegalPage title="Privacy Policy" effectiveDate="December 6, 2026" html={privacyHtml} />
);

export default PrivacyPage;
