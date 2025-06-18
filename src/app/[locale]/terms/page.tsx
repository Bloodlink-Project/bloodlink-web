import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | BloodLink',
  description:
    'Read our terms and conditions to understand the rules and guidelines for using BloodLink.',
};

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          Terms & Conditions
        </h1>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing or using BloodLink, you agree to be bound by these
              Terms and Conditions, our Privacy Policy, and any additional terms
              applicable to certain programs or features. If you do not agree,
              you should not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              2. User Responsibilities
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                Provide accurate and complete information during registration
              </li>
              <li>Maintain the confidentiality of your account</li>
              <li>Use the platform in accordance with all applicable laws</li>
              <li>Report any suspicious or inappropriate activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              3. Privacy and Data Protection
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We are committed to protecting your privacy. Your personal
              information will be handled in accordance with our Privacy Policy
              and applicable data protection laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Eligibility</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                You must be at least 18 years old (or the legal age for blood
                donation in your country) to register as a donor.
              </li>
              <li>
                You confirm that any information you provide is accurate,
                current, and complete.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              5. Medical Disclaimer
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We do not provide medical advice or guarantee the suitability of
              blood matches. Users should consult healthcare professionals for
              medical decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Platform Usage</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                Use the platform for legitimate blood donation purposes only
              </li>
              <li>Do not engage in any fraudulent or misleading activities</li>
              <li>Respect the privacy and dignity of other users</li>
              <li>Do not misuse or abuse the platform&apos;s features</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">
              7. Modifications to Terms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these terms at any time. Users will
              be notified of significant changes. Continued use of the platform
              after changes constitutes acceptance of the modified terms.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
