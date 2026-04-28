import { Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import SEO from "../components/SEO";
import { useSiteConfig } from "../contexts/SiteConfigContext";

export default function TermsOfService() {
  const { config } = useSiteConfig();

  return (
    <>
      <SEO title="Terms of Service" />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-4xl mx-auto px-6 py-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-purple transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-primary-purple/10 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-primary-purple" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Terms of Service
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 space-y-8">
            {/* Introduction */}
            <section>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Welcome to {config.siteName}. By accessing or using our service,
                you agree to be bound by these Terms of Service. Please read
                them carefully before using our platform.
              </p>
            </section>

            {/* Acceptance of Terms */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                By creating an account or using {config.siteName}, you
                acknowledge that you have read, understood, and agree to be
                bound by these Terms of Service and our Privacy Policy. If you
                do not agree, please do not use our service.
              </p>
            </section>

            {/* Service Description */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                2. Service Description
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                {config.siteName} provides virtual phone numbers for SMS
                verification purposes. Our service allows you to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li>Purchase temporary virtual phone numbers</li>
                <li>Receive SMS verification codes</li>
                <li>Verify accounts on various platforms</li>
                <li>Access numbers from multiple countries</li>
              </ul>
            </section>

            {/* User Eligibility */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                3. User Eligibility
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                You must be at least 18 years old to use our service. By using{" "}
                {config.siteName}, you represent and warrant that you meet this
                age requirement and have the legal capacity to enter into these
                Terms.
              </p>
            </section>

            {/* Account Responsibilities */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                4. Account Responsibilities
              </h2>
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <p>You are responsible for:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    Maintaining the confidentiality of your account credentials
                  </li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized access</li>
                  <li>
                    Ensuring your account information is accurate and up-to-date
                  </li>
                </ul>
              </div>
            </section>

            {/* Acceptable Use */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  5. Acceptable Use
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You agree to use our service only for lawful purposes and in
                accordance with these Terms. You may use our service for:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li>Legitimate account verification</li>
                <li>Testing and development purposes</li>
                <li>Privacy protection</li>
                <li>Business verification needs</li>
              </ul>
            </section>

            {/* Prohibited Activities */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-5 h-5 text-red-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  6. Prohibited Activities
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You agree NOT to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li>Use the service for illegal activities or fraud</li>
                <li>Violate any third-party terms of service</li>
                <li>Attempt to circumvent security measures</li>
                <li>
                  Resell or redistribute our services without authorization
                </li>
                <li>Use automated systems to abuse the service</li>
                <li>Harass, threaten, or harm others</li>
                <li>Spam or send unsolicited messages</li>
              </ul>
            </section>

            {/* Payment Terms */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                7. Payment and Billing
              </h2>
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <p>
                  All payments are processed securely through our payment
                  providers. By making a purchase, you agree to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide accurate payment information</li>
                  <li>Pay all applicable fees and charges</li>
                  <li>Accept that prices may change with notice</li>
                  <li>
                    Understand that wallet credits are non-refundable except as
                    stated in our Refund Policy
                  </li>
                </ul>
              </div>
            </section>

            {/* Service Availability */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-5 h-5 text-yellow-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  8. Service Availability
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We strive to provide reliable service, but we do not guarantee
                uninterrupted access. We reserve the right to modify, suspend,
                or discontinue any part of the service at any time. We are not
                liable for any service interruptions or unavailability.
              </p>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                9. Intellectual Property
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                All content, features, and functionality of {config.siteName}{" "}
                are owned by us and protected by copyright, trademark, and other
                intellectual property laws. You may not copy, modify,
                distribute, or create derivative works without our express
                permission.
              </p>
            </section>

            {/* Limitation of Liability */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                10. Limitation of Liability
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                To the maximum extent permitted by law, {config.siteName} shall
                not be liable for any indirect, incidental, special,
                consequential, or punitive damages resulting from your use or
                inability to use the service.
              </p>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                11. Termination
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We reserve the right to suspend or terminate your account at any
                time for violation of these Terms or for any other reason at our
                sole discretion. Upon termination, your right to use the service
                will immediately cease.
              </p>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                12. Changes to Terms
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We may modify these Terms at any time. We will notify users of
                significant changes via email or through the platform. Continued
                use of the service after changes constitutes acceptance of the
                modified Terms.
              </p>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                13. Governing Law
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                These Terms shall be governed by and construed in accordance
                with applicable laws, without regard to conflict of law
                principles.
              </p>
            </section>

            {/* Contact */}
            <section className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If you have any questions about these Terms of Service, please
                contact us at:
              </p>
              <a
                href={`mailto:support@${config.siteName.toLowerCase()}.com`}
                className="text-primary-purple hover:text-secondary-purple font-semibold mt-2 inline-block"
              >
                support@{config.siteName.toLowerCase()}.com
              </a>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
