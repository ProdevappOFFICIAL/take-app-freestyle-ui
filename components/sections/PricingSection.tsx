import React from 'react';

const PricingSection: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
        
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Basic Plan */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 relative">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Basic</h3>
              <p className="text-gray-500 text-sm mb-8">For hobbyists</p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold text-gray-900">$0</span>
              </div>
              
              <div className="space-y-4 text-left mb-8">
                <div className="flex items-start">
                  <span className="text-gray-600 text-sm">Unlimited WhatsApp orders</span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-600 text-sm">No commissions</span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-600 text-sm">Manual payments</span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-600 text-sm">Upload up to 20 images</span>
                </div>
              </div>
              
              <button className="w-full bg-gray-900 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                Get started
              </button>
            </div>
          </div>

          {/* Premium Plan */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 relative">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Premium</h3>
              <p className="text-gray-500 text-sm mb-8">For solo entrepreneurs</p>
              
              <div className="mb-8">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-4xl font-bold text-blue-500">$14</span>
                  <div className="text-left">
                    <div className="text-xs text-gray-500">USD/</div>
                    <div className="text-xs text-gray-500">month</div>
                  </div>
                </div>
                <div className="mt-2">
                  <span className="text-blue-500 font-medium">$171 / year</span>
                </div>
                <div className="text-gray-400 line-through text-sm mt-1">$49</div>
              </div>
              
              <div className="text-left mb-6">
                <h4 className="font-medium text-gray-900 mb-4">Everything in Basic, plus:</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>Unlimited images</div>
                  <div>Custom domain</div>
                  <div>Card payments (Stripe and more)</div>
                  <div>Payment proof and processing fee</div>
                  <div>Analytics, SEO and Meta Pixel</div>
                  <div>Invoice settings and PDF</div>
                  <div>CSV export/import</div>
                  <div>Delivery distance calculation</div>
                  <div>Customer reviews</div>
                  <div>Live chat support</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="w-4 h-4 rounded border border-blue-500 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-blue-500 font-medium text-sm">Free domain</span>
              </div>
              
              <div className="text-blue-500 text-sm font-medium mb-6">Offer ending soon</div>
              
              <button className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                Get started
              </button>
              
              <p className="text-gray-400 text-xs mt-3">Cancel any time</p>
            </div>
          </div>

          {/* Business Plan */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 relative">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Business</h3>
              <p className="text-gray-500 text-sm mb-8">For teams</p>
              
              <div className="mb-8">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-4xl font-bold text-purple-500">$38</span>
                  <div className="text-left">
                    <div className="text-xs text-gray-500">USD/</div>
                    <div className="text-xs text-gray-500">month</div>
                  </div>
                </div>
                <div className="mt-2">
                  <span className="text-purple-500 font-medium">$450 / year</span>
                </div>
                <div className="text-gray-400 line-through text-sm mt-1">$50</div>
              </div>
              
              <div className="text-left mb-6">
                <h4 className="font-medium text-gray-900 mb-4">Everything in Premium, plus:</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>Take App logo removal</div>
                  <div>WhatsApp Inbox and sync</div>
                  <div>WhatsApp broadcast</div>
                  <div>WhatsApp workflow and catalog</div>
                  <div>Multiple stores and staff</div>
                  <div>Membership login and rewards</div>
                  <div>Wholesale pricing</div>
                  <div>Webhooks, API and 3rd-party apps</div>
                  <div>Data migration service</div>
                  <div>Priority support</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="w-4 h-4 rounded border border-purple-500 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-purple-500 font-medium text-sm">Free domain</span>
              </div>
              
              <div className="text-purple-500 text-sm font-medium mb-6">Offer ending soon</div>
              
              <button className="w-full bg-purple-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-purple-600 transition-colors">
                Get started
              </button>
              
              <p className="text-gray-400 text-xs mt-3">Cancel any time</p>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
};

export default PricingSection;