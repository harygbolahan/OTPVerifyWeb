import { useState } from "react";
import { FileText, Edit, Save, Eye } from "lucide-react";

export default function ContentManagement() {
  const [activeTab, setActiveTab] = useState("terms");
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState({
    terms: "Terms and Conditions content...",
    privacy: "Privacy Policy content...",
    faq: "FAQ content...",
  });

  const handleSave = () => {
    setIsEditing(false);
    // TODO: Save to backend
    console.log("Saving content:", content);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Content Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              Manage static pages and content
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isEditing ? (
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-semibold"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 bg-primary-purple text-white px-4 py-2 rounded-xl font-semibold"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab("terms")}
            className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap ${
              activeTab === "terms"
                ? "bg-primary-purple text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            Terms & Conditions
          </button>
          <button
            onClick={() => setActiveTab("privacy")}
            className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap ${
              activeTab === "privacy"
                ? "bg-primary-purple text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => setActiveTab("faq")}
            className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap ${
              activeTab === "faq"
                ? "bg-primary-purple text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            FAQ
          </button>
        </div>

        {/* Content Editor */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {activeTab === "terms" && "Terms & Conditions"}
              {activeTab === "privacy" && "Privacy Policy"}
              {activeTab === "faq" && "Frequently Asked Questions"}
            </h2>
            <FileText className="w-6 h-6 text-gray-400" />
          </div>

          {isEditing ? (
            <textarea
              value={content[activeTab]}
              onChange={(e) =>
                setContent({ ...content, [activeTab]: e.target.value })
              }
              className="w-full h-96 p-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple text-gray-900 dark:text-white font-mono text-sm"
              placeholder="Enter content here..."
            />
          ) : (
            <div className="prose dark:prose-invert max-w-none">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl min-h-96">
                <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
                  {content[activeTab]}
                </p>
              </div>
            </div>
          )}

          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
                  Preview Mode
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-400">
                  This is how the content will appear to users. Use markdown for
                  formatting.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Last Updated
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">
              2 days ago
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Word Count
            </p>
            <p className="font-semibold text-gray-900 dark:text-white">
              {content[activeTab].split(" ").length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Status
            </p>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
              Published
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
