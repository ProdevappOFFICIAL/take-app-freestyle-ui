import React from 'react';

const FooterSection: React.FC = () => {
  const pricingLinks = [
    'Changelog',
    'Resources',
    'Blog',
    'Learning course',
    'Available Countries',
    'Help Center',
    'Customer reviews',
    'Affiliate program'
  ];

  const companyLinks = [
    'About us',
    'Policy',
    'Terms of service'
  ];

  const features = [
    'WhatsApp Order',
    'WhatsApp Business API',
    'WhatsApp Payments',
    'WhatsApp Membership',
    'WhatsApp Booking',
    'SEO',
    'Telegram Order Form',
    'Messenger Order Form',
    'Line Order Form',
    'Text Order Form'
  ];

  const fAndBCategories = [
    'Restaurants',
    'Cafes',
    'Grocer & Butcher',
    'Home-Based Food Business',
    'Bakery & Pastry',
    'Catering & Meal Subscription',
    'Hotel Bars & Restaurants',
    'B2B and Wholesale'
  ];

  const serviceCategories = [
    'Rental',
    'Salon',
    'Printing Services',
    'Tour & Travel Services',
    'Education',
    'Pets & Grooming'
  ];

  const ecommerceCategories = [
    'Ecommerce',
    'Fashion & Apparel',
    'Jewelry & Accessories',
    'Pharmacies & Health',
    'Mobile Phone & Electronics',
    'Digital Products & Services',
    'Religious & Community',
    'Popup and Event Store',
    'Personal Shopping'
  ];

  return (
    <footer className="bg-white py-12 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Pricing Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing</h3>
            <ul className="space-y-3">
              {pricingLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="pt-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-3">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Features Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {feature}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* F&B and Service Column */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">F&B</h3>
              <ul className="space-y-3">
                {fAndBCategories.map((category, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Service</h3>
              <ul className="space-y-3">
                {serviceCategories.map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* E-commerce Column */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">E-commerce</h3>
            <ul className="space-y-3">
              {ecommerceCategories.map((category, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
     
      </div>
    </footer>
  );
};

export default FooterSection;