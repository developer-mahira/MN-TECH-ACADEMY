// pages/PrivacyPolicy.jsx
import AppLink from '../components/AppLink'

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="wrap">
          <p className="eyebrow">Privacy Policy</p>
          <h1>Privacy Policy</h1>
          <p>Learn how we collect, use, and protect your personal information</p>
        </div>
      </section>

      <div className="wrap legal-content">
        <p className="legal-updated">Last Updated: November 11, 2025</p>

        <section className="legal-section">
          <h2>1. Introduction</h2>
          <p>Welcome to MN Tech Academy ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or enroll in our online programs.</p>
        </section>

        <section className="legal-section">
          <h2>2. Information We Collect</h2>
          <h3>2.1 Personal Information</h3>
          <p>We may collect personal information that you voluntarily provide to us when you:</p>
          <ul>
            <li>Register for our online courses or programs</li>
            <li>Fill out enrollment forms</li>
            <li>Contact us via email, phone, or WhatsApp</li>
            <li>Subscribe to our newsletters</li>
            <li>Participate in surveys or feedback forms</li>
          </ul>
          <p>This information may include: Full name, email address, phone number, WhatsApp number, city, date of birth, gender, educational background, and learning preferences.</p>

          <h3>2.2 Automatically Collected Information</h3>
          <p>When you visit our website, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and cookies installed on your device.</p>
        </section>

        <section className="legal-section">
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect or receive to:</p>
          <ul>
            <li>Process your enrollment and manage your student account</li>
            <li>Deliver online courses and training programs</li>
            <li>Issue certificates upon completion</li>
            <li>Communicate with you about your courses, schedules, and important updates</li>
            <li>Respond to your inquiries and provide customer support</li>
            <li>Send you newsletters, promotional materials, and course updates</li>
            <li>Improve our website and services</li>
            <li>Maintain records for administrative and legal purposes</li>
            <li>Analyze usage patterns to enhance user experience</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>4. Information Sharing and Disclosure</h2>
          <p>We may share your information in the following situations:</p>
          <ul>
            <li><strong>With Your Consent:</strong> We may share your information with third parties when you have given us explicit permission to do so.</li>
            <li><strong>Service Providers:</strong> We may share your information with third-party vendors who perform services on our behalf, such as hosting providers, email service providers, and analytics services.</li>
            <li><strong>Legal Requirements:</strong> We may disclose your information if required by law or in response to valid requests by public authorities.</li>
            <li><strong>Business Transfers:</strong> If we are involved in a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>5. Data Security</h2>
          <p>We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, use, or disclosure. However, please note that no method of transmission over the Internet or electronic storage is 100% secure.</p>
        </section>

        <section className="legal-section">
          <h2>6. Data Retention</h2>
          <p>We will retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. Student records are maintained in accordance with educational regulations and may be retained for a minimum of 5 years after course completion.</p>
        </section>

        <section className="legal-section">
          <h2>7. Your Rights</h2>
          <p>Depending on your location, you may have the following rights regarding your personal information:</p>
          <ul>
            <li>The right to access your personal information</li>
            <li>The right to correct inaccurate or incomplete information</li>
            <li>The right to request deletion of your personal information</li>
            <li>The right to object to or restrict certain processing of your information</li>
            <li>The right to withdraw consent where processing is based on consent</li>
          </ul>
          <p>To exercise these rights, please contact us using the information provided below.</p>
        </section>

        <section className="legal-section">
          <h2>8. Cookies and Tracking Technologies</h2>
          <p>We use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website.</p>
        </section>

        <section className="legal-section">
          <h2>9. Children's Privacy</h2>
          <p>Our services are intended for individuals who are at least 13 years old. If you are under 13, please do not provide any personal information to us. If we become aware that we have collected personal information from children under 13 without parental consent, we will take steps to remove that information.</p>
        </section>

        <section className="legal-section">
          <h2>10. Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.</p>
        </section>

        <section className="legal-section">
          <h2>11. Contact Us</h2>
          <p>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:</p>
          <div className="legal-contact">
            <p><strong>MN Tech Academy</strong></p>
            <p>Phone: <a href="tel:+923156864598">+92 315 6864598</a></p>
            <p>Email: <a href="mailto:mntechhacademy@gmail.com">mntechhacademy@gmail.com</a></p>
            <p>WhatsApp: <a href="https://wa.me/923156864598" target="_blank" rel="noreferrer">+92 315 6864598</a></p>
          </div>
        </section>

        <section className="legal-section">
          <h2>12. Consent</h2>
          <p>By using our website or enrolling in our programs, you consent to our Privacy Policy and agree to its terms.</p>
        </section>

        <div className="legal-footer">
          <AppLink href="/" className="btn-ghost">← Return home</AppLink>
        </div>
      </div>
    </main>
  )
}