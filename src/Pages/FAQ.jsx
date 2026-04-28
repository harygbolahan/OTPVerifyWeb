import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, HelpCircle, ChevronDown, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "../components/SEO";
import { useSiteConfig } from "../contexts/SiteConfigContext";

export default function FAQ() {
  const { config } = useSiteConfig();
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          question: "What is " + config.siteName + "?",
          answer:
            config.siteName +
            " is a virtual phone number service that provides temporary numbers for SMS verification. You can use these numbers to verify accounts on various platforms without using your personal phone number.",
        },
        {
          question: "How do I create an account?",
          answer:
            "Click on the 'Sign Up' button, enter your email address, create a password, and verify your email. Once verified, you can start using our service immediately.",
        },
        {
          question: "Is registration free?",
          answer:
            "Yes, registration is completely free. You only pay for the virtual numbers you purchase.",
        },
      ],
    },
    {
      category: "Using the Service",
      questions: [
        {
          question: "How do I buy a virtual number?",
          answer:
            "After logging in, go to 'Buy Number', select your desired country and service, then click 'Purchase'. The number will be assigned to you instantly, and you can use it to receive SMS verification codes.",
        },
        {
          question: "How long is a number valid?",
          answer:
            "Most numbers are valid for 20 minutes from the time of purchase. If you don't receive an SMS within this time, you can cancel the order for a refund.",
        },
        {
          question: "Can I use the same number multiple times?",
          answer:
            "No, each number is for single use only. Once you've received your verification code, the number is released back to the pool.",
        },
        {
          question: "What if I don't receive the SMS?",
          answer:
            "If you don't receive the SMS within the validity period, you can cancel the order from your Orders page to get an automatic refund to your wallet.",
        },
      ],
    },
    {
      category: "Payment & Wallet",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept various payment methods including bank transfers, card payments, and other local payment options depending on your region.",
        },
        {
          question: "How do I fund my wallet?",
          answer:
            "Go to the 'Wallet' section, click 'Fund Wallet', enter the amount you want to add, and complete the payment using your preferred method.",
        },
        {
          question: "Is there a minimum deposit amount?",
          answer:
            "Yes, the minimum deposit amount varies by payment method. You'll see the minimum amount when you try to fund your wallet.",
        },
        {
          question: "Can I withdraw money from my wallet?",
          answer:
            "Wallet funds are non-refundable and can only be used for purchasing virtual numbers on our platform.",
        },
      ],
    },
    {
      category: "Refunds & Cancellations",
      questions: [
        {
          question: "When can I get a refund?",
          answer:
            "You can get a refund if: 1) You didn't receive the number, 2) The number couldn't receive SMS due to technical issues, 3) You cancelled before receiving the SMS code. Refunds are automatically credited to your wallet.",
        },
        {
          question: "How do I cancel an order?",
          answer:
            "Go to 'My Orders', select the active order you want to cancel, and click the 'Cancel' button. The amount will be refunded to your wallet immediately.",
        },
        {
          question: "Can I get a refund after receiving the SMS?",
          answer:
            "No, once you've successfully received the SMS verification code, the transaction is complete and cannot be refunded.",
        },
        {
          question: "How long does a refund take?",
          answer:
            "Refunds to your wallet are instant. If you request a refund to your original payment method, it may take 5-10 business days.",
        },
      ],
    },
    {
      category: "Technical Issues",
      questions: [
        {
          question: "The service rejected my number. Can I get a refund?",
          answer:
            "If the third-party service rejects the number (e.g., number already used, region restrictions), this is not our responsibility. However, you can try cancelling and purchasing a different number.",
        },
        {
          question: "I selected the wrong service. What should I do?",
          answer:
            "Unfortunately, user errors are not eligible for refunds. Please double-check your selection before purchasing. You can cancel the order if you haven't received the SMS yet.",
        },
        {
          question: "The number expired before I received the SMS. What now?",
          answer:
            "If the number expired, you can cancel it to get a refund to your wallet and try purchasing a new number.",
        },
      ],
    },
    {
      category: "Account & Security",
      questions: [
        {
          question: "How do I reset my password?",
          answer:
            "Click on 'Forgot Password' on the login page, enter your email address, and follow the instructions sent to your email.",
        },
        {
          question: "Is my personal information safe?",
          answer:
            "Yes, we take security seriously. All data is encrypted and we never share your personal information with third parties. Read our Privacy Policy for more details.",
        },
        {
          question: "Can I delete my account?",
          answer:
            "Yes, contact our support team to request account deletion. Note that any remaining wallet balance will be forfeited.",
        },
      ],
    },
    {
      category: "API & Integration",
      questions: [
        {
          question: "Do you offer an API?",
          answer:
            "Yes, we provide a comprehensive API for developers. Visit the 'API Documentation' page to learn more and get your API key.",
        },
        {
          question: "How do I get an API key?",
          answer:
            "Log in to your account, go to your Profile, and navigate to the API section. You can generate your API key there.",
        },
        {
          question: "Is there API rate limiting?",
          answer:
            "Yes, API rate limits depend on your account type. Check the API documentation for specific limits.",
        },
      ],
    },
  ];

  const filteredFaqs = faqs
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0);

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <SEO title="FAQ - Frequently Asked Questions" />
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
                <HelpCircle className="w-6 h-6 text-primary-purple" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Frequently Asked Questions
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Find answers to common questions about {config.siteName}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
            />
          </div>
        </div>

        {/* FAQ Content */}
        <div className="max-w-4xl mx-auto px-6 pb-12">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
              <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                No questions found matching your search.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredFaqs.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {category.category}
                  </h2>
                  <div className="space-y-3">
                    {category.questions.map((faq, questionIndex) => {
                      const index = `${categoryIndex}-${questionIndex}`;
                      const isOpen = openIndex === index;

                      return (
                        <motion.div
                          key={questionIndex}
                          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden"
                        >
                          <button
                            onClick={() =>
                              toggleQuestion(categoryIndex, questionIndex)
                            }
                            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                          >
                            <span className="font-semibold text-gray-900 dark:text-white pr-4">
                              {faq.question}
                            </span>
                            <motion.div
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                            </motion.div>
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <div className="px-6 pb-4 text-gray-700 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-4">
                                  {faq.answer}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Still Need Help */}
          <div className="mt-12 bg-linear-to-br from-[#8942FE] to-[#6B2FDB] rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-2">Still need help?</h3>
            <p className="text-white/80 mb-6">
              Can't find the answer you're looking for? Our support team is here
              to help.
            </p>
            <a
              href={`mailto:support@${config.siteName.toLowerCase()}.com`}
              className="inline-block bg-white text-primary-purple px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
