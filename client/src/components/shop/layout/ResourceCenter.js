import React, { useState } from "react";
import Layout from "./index";

const ResourceCenterComponent = () => {
  const [activeTab, setActiveTab] = useState("faqs");

  const faqs = [
    {
      question: "Who can become an organ donor?",
      answer: "Most people can be organ donors, regardless of age or medical history. The medical team will determine suitability at the time of death based on specific medical criteria."
    },
    {
      question: "Does organ donation cost the family anything?",
      answer: "No. There is no cost to the donor's family for organ and tissue donation. All costs related to the donation process are covered by the procurement organization."
    },
    {
      question: "Will organ donation affect funeral arrangements?",
      answer: "No. Organ donation does not prevent an open-casket funeral. The donation process is surgical and performed with great respect for the donor."
    },
    {
      question: "Can I choose which organs I want to donate?",
      answer: "Yes, when you register, you can specify which organs and tissues you wish to donate, or you can choose to donate all usable organs and tissues."
    }
  ];

  const legalGuidelines = [
    {
      title: "Consent Laws",
      content: "In most regions, organ donation follows the 'Informed Consent' model. Individuals must proactively register their intent to be a donor. For those not registered, the decision often rests with the legal next of kin."
    },
    {
      title: "National Organ Transplant Act",
      content: "It is illegal to buy or sell human organs and tissues. All donations must be altruistic and voluntary. Violations carry severe legal penalties."
    },
    {
      title: "Allocation Policy",
      content: "Organs are allocated based on medical urgency, blood type, and geographical proximity to ensure the best possible outcome for the recipient. Factors like wealth or celebrity status are never considered."
    },
    {
      title: "Confidentiality",
      content: "The identities of both the donor and the recipient are kept confidential by law. Communication between families can be facilitated through the transplant coordinator if both parties agree."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">Resource Center</h1>
          <p className="mt-4 text-xl text-gray-500">Everything you need to know about the legal and practical aspects of organ donation.</p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              onClick={() => setActiveTab("faqs")}
              className={`px-6 py-3 text-sm font-medium rounded-l-lg border ${
                activeTab === "faqs"
                  ? "bg-yellow-700 text-white border-yellow-700"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
              }`}
            >
              FAQs
            </button>
            <button
              onClick={() => setActiveTab("legal")}
              className={`px-6 py-3 text-sm font-medium rounded-r-lg border-t border-b border-r ${
                activeTab === "legal"
                  ? "bg-yellow-700 text-white border-yellow-700"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
              }`}
            >
              Legal Guidelines
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-8 md:p-12">
          {activeTab === "faqs" ? (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Frequently Asked Questions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {faqs.map((faq, index) => (
                  <div key={index} className="space-y-3">
                    <h3 className="text-xl font-bold text-yellow-800">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b pb-4">Legal Process & Regulations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {legalGuidelines.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                    <div className="flex items-center mb-4">
                      <div className="bg-yellow-100 p-2 rounded-lg mr-4">
                        <svg className="h-6 w-6 text-yellow-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{item.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 bg-yellow-50 rounded-3xl p-10 border border-yellow-100">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0 bg-white p-4 rounded-2xl shadow-sm">
              <svg className="h-12 w-12 text-yellow-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Still have questions?</h3>
              <p className="text-gray-600 text-lg mb-4">Our dedicated team is here to help you understand every step of the journey. You can also use our <strong>AI Assistant</strong> (bottom right) for instant answers.</p>
              <button className="bg-yellow-700 text-white px-6 py-2 rounded-xl font-semibold hover:bg-yellow-800 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ResourceCenter = () => {
  return <Layout children={<ResourceCenterComponent />} />;
};

export default ResourceCenter;
