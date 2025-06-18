import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | BloodLink',
  description:
    'Learn more about BloodLink and our mission to connect blood donors with those in need.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">About BloodLink</h1>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              Our mission is to bridge the gap between blood donors, blood
              banks, hospitals, and patients by providing a reliable,
              accessible, and efficient digital platform. BloodLink empowers
              communities to save lives by simplifying the process of blood
              donation, ensuring timely availability of blood, and fostering a
              network of compassionate donors ready to respond in times of need.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">What We Do</h2>
            <p className="text-gray-700 leading-relaxed">
              At BloodLink, we connect people who want to help with those who
              need it most. Our platform simplifies the process of finding and
              donating blood by seamlessly linking donors, hospitals, and blood
              banks. Whether it&apos;s a scheduled donation or an emergency
              request, BloodLink ensures the means of life-saving blood to be
              available when and where it&apos;s needed. Through technology, we
              make blood donation faster, more efficient, and more accessible
              for everyone.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-semibold mb-2 text-center">
                  🩸 Lives Saved
                </h3>
                <p className="text-gray-600">
                  Thousands of lives saved through our platform
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-semibold mb-2 text-center">
                  🤝 Growing Donor Network
                </h3>
                <p className="text-gray-600">
                  Our ever-expanding community of committed donors ensures a
                  steady and reliable supply of blood.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-semibold mb-2 text-center">
                  🚑 Faster Emergency Response
                </h3>
                <p className="text-gray-600">
                  We help hospitals and blood banks respond quickly to urgent
                  blood shortages, reducing delays in treatment.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Join Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              Every drop counts. By joining BloodLink, you become part of a
              life-saving movement. Whether you’re registering as a donor,
              encouraging others, or helping us spread awareness, your
              contribution matters. Together, we can ensure that no patient
              waits for the blood they desperately need. Sign up today and help
              us make a difference — one donation at a time.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
