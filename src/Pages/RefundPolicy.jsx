import { Link } from "react-router-dom";
import {
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";
import SEO from "../components/SEO";
import { useSiteConfig } from "../contexts/SiteConfigContext";

export default function RefundPolicy() {
  const { config } = useSiteConfig();

  return (
    <>
      <SEO title="Refund Policy" />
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
                <RefreshCw className="w-6 h-6 text-primary-purple" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Refund Policy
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
                At {config.siteName}, we strive to provide the best service
                possible. This Refund Policy outlines the circumstances under
                which refunds may be issued for our virtual phone number
                verification services.
              </p>
            </section>

            {/* Eligible for Refund */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Eligible for Refund
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You may be eligible for a refund in the following situations:
              </p>
              <div className="space-y-4">
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    1. Number Not Received
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    If you purchased a number but did not receive it within the
                    expected timeframe, you are eligible for a full refund.
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    2. Service Failure
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    If the number provided cannot receive SMS due to technical
                    issues on our end, you will receive a refund.
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    3. Cancelled Orders
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    If you cancel an order before receiving the SMS verification
                    code, the amount will be refunded to your wallet balance.
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    4. Duplicate Charges
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    If you were charged multiple times for the same transaction
                    due to a system error, the duplicate charges will be
                    refunded.
                  </p>
                </div>
              </div>
            </section>

            {/* Not Eligible for Refund */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <XCircle className="w-5 h-5 text-red-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Not Eligible for Refund
                </h2>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Refunds will NOT be issued in the following cases:
              </p>
              <div className="space-y-4">
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    1. Successful SMS Receipt
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Once you have successfully received the SMS verification
                    code, the transaction is considered complete and
                    non-refundable.
                  </p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    2. Third-Party Service Rejection
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    If the service you're trying to verify rejects the number
                    (e.g., number already used, region restrictions), this is
                    not our responsibility and refunds will not be issued.
                  </p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    3. User Error
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Mistakes such as selecting the wrong service or country are
                    not eligible for refunds. Please double-check before
                    purchasing.
                  </p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    4. Wallet Deposits
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Funds added to your wallet balance are non-refundable.
                    However, you can use them for future purchases on our
                    platform.
                  </p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    5. Expired Numbers
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    If you did not use the number within the validity period and
                    it expired, refunds will not be issued.
                  </p>
                </div>
              </div>
            </section>

            {/* Refund Process */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-primary-purple" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Refund Process
                </h2>
              </div>
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Automatic Refunds
                  </h3>
                  <p className="leading-relaxed">
                    Most eligible refunds are processed automatically to your
                    wallet balance within minutes. You can use this balance for
                    future purchases.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Manual Refund Requests
                  </h3>
                  <p className="leading-relaxed mb-2">
                    If you believe you're eligible for a refund that wasn't
                    processed automatically:
                  </p>
                  <ol className="list-decimal list-inside space-y-2 ml-4">
                    <li>Contact our support team with your order details</li>
                    <li>Provide relevant screenshots or evidence</li>
                    <li>
                      Our team will review your request within 24-48 hours
                    </li>
                    <li>
                      If approved, the refund will be processed to your wallet
                      or original payment method
                    </li>
                  </ol>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Processing Time
                  </h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Wallet refunds: Instant to 5 minutes</li>
                    <li>Payment method refunds: 5-10 business days</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Dispute Resolution */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Dispute Resolution
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If you disagree with a refund decision, you may escalate the
                issue to our management team. We will conduct a thorough review
                and provide a final decision within 7 business days.
              </p>
            </section>

            {/* Changes to Policy */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Changes to This Policy
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We reserve the right to modify this Refund Policy at any time.
                Changes will be effective immediately upon posting. Continued
                use of our service constitutes acceptance of the updated policy.
              </p>
            </section>

            {/* Contact */}
            <section className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Contact Us
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                For refund requests or questions about this policy, please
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
