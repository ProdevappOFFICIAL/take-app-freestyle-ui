"use client";
import React from 'react';

interface TestimonialCardProps {
  name: string;
  title: string;
  location: string;
  content: string;
  avatar: string;
  logo?: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  title,
  location,
  content,
  avatar,
  logo
}) => (
  <div className="flex-shrink-0 w-80 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mx-4">
    <div className="flex items-start gap-4 mb-4">
      <div className="relative">
        <img 
          src={avatar} 
          alt={`${name}'s profile`}
          className="w-12 h-12 rounded-full object-cover"
        />
        {logo && (
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
            <img src={logo} alt="Company logo" className="w-4 h-4 rounded-full" />
          </div>
        )}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 text-sm">{name}</h3>
        <p className="text-gray-600 text-xs">{title}</p>
      </div>
    </div>
    <p className="text-gray-800 text-sm leading-relaxed mb-3">{content}</p>
    <p className="text-gray-400 text-xs">{location}</p>
  </div>
);

const CustomerTestimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Namer Bakehouse",
      title: "Owner",
      location: "🇮🇳 India",
      content: "made everything organized. It has saved me time",
      avatar: "/api/placeholder/48/48",
    },
    {
      name: "CypherXero",
      title: "Marketer",
      location: "🇮🇳 India", 
      content: "Take App's workflows let us automate repetitive tasks, saving valuable time and resources.",
      avatar: "/api/placeholder/48/48",
    },
    {
      name: "Hotel Moon Moon",
      title: "Proprietor",
      location: "🇮🇳 India",
      content: "With Take App, I receive everything directly on my WhatsApp number. It's very user-friendly.",
      avatar: "/api/placeholder/48/48",
      logo: "/api/placeholder/24/24"
    },
    {
      name: "Kings Of States Network Creationz",
      title: "Designer",
      location: "🇰🇪 Kenya",
      content: "Take App lets you display anything, whether you're selling a product or offering a service",
      avatar: "/api/placeholder/48/48",
      logo: "/api/placeholder/24/24"
    },
    {
      name: "Dalkins Technologies",
      title: "Managing Director", 
      location: "🇰🇪 Kenya",
      content: "Is the best way for me to offer services to people who are far away and looking for solutions",
      avatar: "/api/placeholder/48/48",
      logo: "/api/placeholder/24/24"
    },
    {
      name: "Rekayasa M",
      title: "Owner",
      location: "🇲🇾 Malaysia",
      content: "Take App helps me my orders, and I can integrations with cu",
      avatar: "/api/placeholder/48/48",
    }
  ];

  // Duplicate testimonials for infinite scroll effect
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <div className="w-full bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          What Customers are Saying
        </h2>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {duplicatedTestimonials.map((testimonial, index) => (
              <TestimonialCard
                key={`${testimonial.name}-${index}`}
                {...testimonial}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Custom CSS for infinite scroll animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
          width: calc(320px * ${testimonials.length * 3});
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default CustomerTestimonials;