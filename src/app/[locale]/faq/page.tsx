import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | BloodLink',
  description:
    'Find answers to common questions about BloodLink, blood donation, and our services.',
};

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          Frequently Asked Questions
        </h1>

        <div className="space-y-6">
          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">General Questions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">What is BloodLink?</h3>
                <p className="text-gray-700">
                  BloodLink is a digital platform that manages the entire blood
                  distribution process — from registering blood donors, allowing
                  hospitals to request blood and receive demand forecasts, to
                  supporting blood banks in managing the collection, storage,
                  and distribution of blood until it reaches hospitals and
                  patients in need.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">
                  How does BloodLink work?
                </h3>
                <p className="text-gray-700">
                  BloodLink connects and streamlines the entire blood supply
                  chain:
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>
                      Donor Registration: Individuals sign up as blood donors,
                      providing their blood type, location, and availability.
                    </li>
                    <li>
                      Hospital Requests: Hospitals submit blood requests and can
                      also access predictive insights to estimate future demand
                      based on historical data and trends.
                    </li>
                    <li>
                      Blood Bank Management: Blood banks manage the collection,
                      storage, inventory tracking, and distribution of blood
                      units, ensuring safe and efficient supply to hospitals.
                    </li>
                  </ul>
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">For Donors</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">
                  Who can donate blood?
                </h3>
                <p className="text-gray-700">
                  Anyone who:
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>
                      Meets the legal age and health requirements for blood
                      donation.
                    </li>
                    <li>Provides accurate personal and contact information.</li>
                    <li>Is willing to donate blood voluntarily.</li>
                  </ul>
                  Always check with a healthcare professional to confirm your
                  eligibility.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">
                  How often can I donate blood?
                </h3>
                <p className="text-gray-700">
                  The frequency of blood donation depends on the type of
                  donation:
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>
                      Whole Blood Donation: Every 3 months (12 weeks) for men,
                      and every 4 months (16 weeks) for women (may vary slightly
                      by country and guidelines).
                    </li>
                    <li>
                      Platelet Donation: Every 2 weeks, up to 24 times per year.
                    </li>
                    <li>Plasma Donation: Every 2 weeks.</li>
                  </ul>
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">
                  Is my information kept private?
                </h3>
                <p className="text-gray-700">
                  Yes, we take privacy seriously. Your personal information is
                  protected and only shared with relevant parties when necessary
                  for blood donation purposes.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Need More Help?</h2>
            <p className="text-gray-700">
              If you couldn&apos;t find the answer to your question, please
              contact our support team through the contact form or email us
              directly. We&apos;re here to help!
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
