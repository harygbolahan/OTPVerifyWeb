import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  Lock,
  Eye,
  Database,
  UserCheck,
} from "lucide-react";
import SEO from "../components/SEO";
import { useSiteConfig } from "../contexts/SiteConfigContext";

export default function PrivacyPolicy() {
  const { config } = useSiteConfig();

  return (
    <>
      <SEO title="Privacy Policy" />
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
                <Shield className="w-6 h-6 text-primary-purple" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Privacy Policy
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
                At {config.siteName}, we take your privacy seriously. This
                Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you use our virtual phone number
                verification service.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-5 h-5 text-primary-purple" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Information We Collect
                </h2>
              </div>
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Personal Information
                  </h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Full name</li>
                    <li>
                      Payment information (processed securely through
                      third-party providers)
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Usage Information
                  </h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Virtual numbers purchased</li>
                    <li>Services used for verification</li>
                    <li>Transaction history</li>
                    <li>Device information and IP address</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Your Information */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <UserCheck className="w-5 h-5 text-primary-purple" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  How We Use Your Information
                </h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li>To provide and maintain our service</li>
                <li>To process your transactions</li>
                <li>To send you service-related notifications</li>
                <li>To respond to your inquiries and support requests</li>
                <li>To improve our service and user experience</li>
                <li>To detect and prevent fraud or abuse</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            {/* Data Security */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="w-5 h-5 text-primary-purple" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Data Security
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We implement industry-standard security measures to protect your
                personal information. This includes encryption, secure servers,
                and regular security audits. However, no method of transmission
                over the internet is 100% secure, and we cannot guarantee
                absolute security.
              </p>
            </section>

            {/* Data Sharing */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-5 h-5 text-primary-purple" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Data Sharing and Disclosure
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                We do not sell your personal information. We may share your
                information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li>
                  With service providers who assist in operating our platform
                </li>
                <li>When required by law or to respond to legal processes</li>
                <li>To protect our rights, privacy, safety, or property</li>
                <li>In connection with a business transfer or acquisition</li>
              </ul>
            </section>

            {/* Your Rights */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Your Rights
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
                <li>Export your data</li>
              </ul>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Cookies and Tracking
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We use cookies and similar tracking technologies to enhance your
                experience, analyze usage patterns, and personalize content. You
                can control cookie preferences through your browser settings.
              </p>
            </section>

            {/* Children's Privacy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Children's Privacy
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Our service is not intended for users under 18 years of age. We
                do not knowingly collect personal information from children.
              </p>
            </section>

            {/* Changes to Policy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Changes to This Policy
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We may update this Privacy Policy from time to time. We will
                notify you of any changes by posting the new policy on this page
                and updating the "Last updated" date.
              </p>
            </section>

            {/* Contact */}
            <section className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If you have any questions about this Privacy Policy, please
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
