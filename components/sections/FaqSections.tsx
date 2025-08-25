"use client";
import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer?: string;
}

const FAQ: React.FC = () => {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: "What is Take App?",
      answer: "Take App is a comprehensive business management platform that helps you streamline operations, manage customer interactions, and grow your business efficiently."
    },
    {
      id: 2,
      question: "How does Take App work with WhatsApp?",
      answer: "Take App integrates seamlessly with WhatsApp Business API, allowing you to manage customer communications, automate responses, and track conversations directly from your dashboard."
    },
    {
      id: 3,
      question: "What subscription plans does Take App offer?",
      answer: "We offer flexible subscription plans including Basic, Professional, and Enterprise tiers, each designed to meet different business needs and scales."
    },
    {
      id: 4,
      question: "Can my store accept credit cards and other payment methods?",
      answer: "Yes, Take App supports multiple payment methods including credit cards, debit cards, digital wallets, and bank transfers to provide flexibility for your customers."
    },
    {
      id: 5,
      question: "Is Take App available in my country?",
      answer: "Take App is available in multiple countries worldwide. Please check our website for the most up-to-date list of supported regions."
    },
    {
      id: 6,
      question: "Can I use my own domain with Take App?",
      answer: "Yes, you can connect your custom domain to your Take App store to maintain your brand identity and provide a seamless customer experience."
    },
    {
      id: 7,
      question: "When I need help, how can I get your support?",
      answer: "Our support team is available 24/7 through live chat, email, and phone. We also provide comprehensive documentation and video tutorials."
    },
    {
      id: 8,
      question: "Can I track my sales and customer interactions?",
      answer: "Absolutely! Take App provides detailed analytics and reporting tools to help you track sales, monitor customer interactions, and gain insights into your business performance."
    },
    {
      id: 9,
      question: "Can I cancel my subscription plan anytime?",
      answer: "Yes, you can cancel your subscription at any time. There are no long-term contracts or cancellation fees."
    }
  ];

  const toggleItem = (id: number) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          {/* Left side - Title */}
          <div className="lg:w-1/3">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Frequently
              <br />
              Asked
              <br />
              Questions
            </h1>
          </div>

          {/* Right side - FAQ Items */}
          <div className="lg:w-2/3">
            <div className="space-y-0 bg-white rounded-lg shadow-sm overflow-hidden">
              {faqItems.map((item, index) => (
                <div key={item.id} className="border-b border-gray-200 last:border-b-0">
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:bg-gray-50"
                    aria-expanded={expandedItem === item.id}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium text-gray-900 pr-4">
                        {item.question}
                      </span>
                      <div className="flex-shrink-0 ml-2">
                        {expandedItem === item.id ? (
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-gray-500" />
                        )}
                      </div>
                    </div>
                  </button>
                  
                  {expandedItem === item.id && item.answer && (
                    <div className="px-6 pb-5">
                      <p className="text-gray-700 text-base leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      
      </div>
    </div>
  );
};

export default FAQ;