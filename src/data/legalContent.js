// Static legal copy for /privacy and /terms. Edit text here.
// Contact addresses are real; no placeholders remain.
const email = '<a href="mailto:support@kareergrowth.com">support@kareergrowth.com</a>';

export const privacyHtml = `
<h2 id="collect">1. What we collect</h2>
<p>This policy covers all KareerGrowth products: the recruiter and college admin console, the candidate (job seeker) app, the assessment runner, the superadmin/platform console, the vendor portal, and the Chrome extension, plus the optional calendar, meeting and notification integrations (Google Calendar, Microsoft Outlook and Teams, Slack) if you or your company connect them.</p>
<ul>
<li><strong>Account and profile:</strong> name, email, phone, organisation, hashed password, education, work history, skills, resumes and applications.</li>
<li><strong>Assessments and interviews:</strong> answers, code, scores, and for AI interviews your audio and transcript.</li>
<li><strong>Technical data:</strong> device, browser, IP address, logs and sign-in cookies. Payments go through a gateway; we see only transaction status.</li>
<li><strong>Browser extension (optional):</strong> reads the page you use it on. When you use ATS scoring or resume tailoring, it sends that job page's content, the job description and your resume data to our AI service. For LinkedIn sync it sends only your <code>li_at</code> and <code>JSESSIONID</code> cookies, plus a random device ID, user agent, timezone and screen size. It reads your Naukri and Monster cookies locally in your browser only to make requests to those sites; they are not sent to our servers.</li>
<li><strong>Extension storage:</strong> your sign-in token, device ID and chat history stay on your device and are cleared when you sign out or uninstall.</li>
</ul>

<h2 id="use">2. How we use it</h2>
<p>To run the platform, keep accounts and tests secure, power AI features (resume analysis, interviews, transcription, the Shree assistant), and send emails. We send WhatsApp assessment invitations only where enabled. Resumes are stored in cloud storage when configured.</p>

<h2 id="share">3. Who we share it with</h2>
<ul>
<li>The recruiter, college or vendor you apply to or test with.</li>
<li>Service providers for hosting, email, WhatsApp, payments, speech and video.</li>
<li>Third-party AI providers, which get only what an AI task needs.</li>
<li>Authorities when the law requires it.</li>
</ul>
<p>We do not sell personal data or share it with advertisers.</p>

<h2 id="proctoring">4. Proctoring and AI</h2>
<p>Proctored tests may use your camera, microphone and screen, face and head checks, and screenshots when you leave the test tab. This is shared with the organisation that gave the test. AI scores and proctoring flags support human decisions, and people make the final call.</p>

<h2 id="sso">5. Sign in with Google, Microsoft, LinkedIn or GitHub</h2>
<ul>
<li>We receive only your name, email, profile photo (if the provider gives one) and the provider's account ID, to create your account or sign you in.</li>
<li>We never receive your password. We do not read your mail, contacts, repositories or connections.</li>
<li>The provider's own privacy policy applies to its sign-in.</li>
<li>You can stop using single sign-in, unlink it, or ask us to delete your account at any time.</li>
</ul>

<h2 id="google">6. Google Calendar data</h2>
<p>Connecting Google is optional. We request two scopes:</p>
<ul>
<li><code>calendar.events</code>: create interview events with Google Meet links and invite panel members.</li>
<li><code>calendar.readonly</code>: show your calendar events and read your primary calendar ID (your Google email).</li>
</ul>
<p>The candidate is added as an attendee but gets the invitation from KareerGrowth by email. Google may email them if the event is rescheduled. We store your Google email and a refresh token, encrypted with AES-256-GCM.</p>
<p>We use Google data only for these features. We do not sell it, use it for ads, or use it to train AI models. We share it only as the feature needs (panel members get the event) or as the law requires.</p>
<p>When you disconnect in Settings, we ask Google to revoke the token (best effort) and delete the stored record. If you revoke access at <a href="https://myaccount.google.com/permissions" rel="noopener">myaccount.google.com/permissions</a>, the connection shows as needing reconnection. Events already created stay in your calendar.</p>
<p>KareerGrowth's use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes" rel="noopener">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>

<h2 id="microsoft">7. Microsoft Outlook and Teams (optional)</h2>
<p>If you connect Microsoft, we request these permissions, only for interview scheduling:</p>
<ul>
<li><code>Calendars.ReadWrite</code>: create and update interview events and show your own calendar events.</li>
<li><code>OnlineMeetings.ReadWrite</code>: create Teams meeting links.</li>
<li><code>offline_access</code> and <code>User.Read</code>: keep the connection and identify the connected account.</li>
<li>We store a refresh token, encrypted with AES-256-GCM. We do not sell this data, use it for ads, or use it to train AI models.</li>
<li>Disconnect in Settings to delete the stored record. You can also revoke access at <a href="https://account.microsoft.com/privacy/app-access" rel="noopener">account.microsoft.com</a>, <a href="https://myapps.microsoft.com" rel="noopener">myapps.microsoft.com</a> or through your organisation's admin.</li>
</ul>

<h2 id="slack">8. Slack (optional)</h2>
<p>If a company installs the KareerGrowth Slack app in its workspace:</p>
<ul>
<li>We receive the workspace and channel identifiers and a bot token, encrypted at rest.</li>
<li>We post notifications (for example interview scheduled or cancelled, candidate stage changes) to the channel the company admin chooses. Messages may contain candidate and job names.</li>
<li>We do not read your Slack messages, files or direct messages.</li>
<li>Disconnect in Settings or remove the app in Slack to stop notifications. We then delete the stored token.</li>
</ul>

<h2 id="choices">9. Your choices and deletion</h2>
<p>You can edit your profile, decline browser camera, microphone or screen permissions for assessments, and disconnect Google, Microsoft or Slack at any time. The extension is optional, but its permissions (including access to all websites for form fill and job reading) are granted when you install it; removing the extension, or its site access in Chrome settings, stops it. We keep data while your account is active or as needed to run the hiring process. To access, correct or delete your data, email ${email}.</p>

<h2 id="children">10. Children and changes</h2>
<p>KareerGrowth is not for children under 16. If we change this policy, we will post the new version here with a new date.</p>

<h2 id="contact">11. Contact</h2>
<p>Support, privacy and deletion requests: ${email}. General enquiries: <a href="mailto:contact@kareergrowth.com">contact@kareergrowth.com</a>.</p>
`;

export const termsHtml = `
<h2 id="accept">1. Using KareerGrowth</h2>
<p>By using KareerGrowth (kareergrowth.com) you agree to these Terms and our <a href="/privacy">Privacy Policy</a>. If you do not agree, please do not use it. You must be at least 16.</p>

<h2 id="accounts">2. Accounts</h2>
<ul>
<li>Give accurate information and keep your sign-in details safe.</li>
<li>You are responsible for activity on your account.</li>
<li>Organisations are responsible for the users they add.</li>
</ul>

<h2 id="use">3. Acceptable use</h2>
<ul>
<li>Follow the law. Do not post fake jobs or discriminate unlawfully.</li>
<li>Do not cheat, impersonate anyone or share test content.</li>
<li>Do not scrape, disrupt or get around limits or proctoring.</li>
<li>Recruiters must have consent to collect candidate data, including proctoring data.</li>
</ul>

<h2 id="notice">4. Assessments and AI</h2>
<p>Proctored tests may use your camera, microphone and screen, as described in the <a href="/privacy">Privacy Policy</a>. AI output and proctoring flags can be wrong. They support decisions, and people make the final call.</p>

<h2 id="pay">5. Payments and ending use</h2>
<p>Prices and limits are shown at checkout. You can stop using KareerGrowth or ask us to close your account at any time. We may suspend accounts that break these Terms.</p>

<h2 id="contact">6. Changes and contact</h2>
<p>We may update these Terms and will post the new date here. Questions: ${email}</p>
`;
