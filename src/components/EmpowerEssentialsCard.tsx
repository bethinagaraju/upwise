


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, Download, X } from 'lucide-react';

const styles = `
@keyframes fadeInUp {
  0% { opacity: 0; transform: translateY(10px);}
  100% { opacity: 1; transform: translateY(0);}
}
@keyframes modalIn {
  0% { opacity: 0; transform: scale(0.92) translateY(20px);}
  100% { opacity: 1; transform: scale(1) translateY(0);}
}
.card-hover {
  transition: transform 0.3s cubic-bezier(.17,.67,.83,.67), box-shadow 0.3s;
}
.card-hover:hover {
  transform: scale(1.045);
  box-shadow: 0 6px 32px #f8976360;
  z-index: 2;
}
.feature-animate {
  opacity: 0;
  animation: fadeInUp 0.5s forwards;
}
.modal-animate {
  animation: modalIn 0.3s ease-out forwards;
}
`;

const EmpowerEssentialsCard: React.FC = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<{ brochure: string; title: string } | null>(null);
  const [brochureData, setBrochureData] = useState({ name: '', phone: '' });
  const [isSendingBrochure, setIsSendingBrochure] = useState(false);
  const [showBrochureSuccess, setShowBrochureSuccess] = useState(false);
  const navigate = useNavigate();

  const toggleCard = (index: number) => {
    setExpandedCard(prev => (prev === index ? null : index));
  };

  const handleBrochureClick = (card: { brochure: string; title: string }) => {
    setSelectedCard(card);
    setShowBrochureModal(true);
  };

  const handleBrochureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBrochureData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBrochureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCard || isSendingBrochure) return;

    setIsSendingBrochure(true);

    try {
      const res = await fetch('https://upwise-smtp-api.netlify.app/.netlify/functions/downloademail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: brochureData.name,
          phoneNumber: brochureData.phone,
          courseName: selectedCard.title,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to process brochure request');
      }

      setShowBrochureSuccess(true);
      setTimeout(() => setShowBrochureSuccess(false), 5000);

      // Open the brochure in a new tab
      if (selectedCard.brochure) {
        window.open(selectedCard.brochure, '_blank');
      }

      // Reset and close modal
      setBrochureData({ name: '', phone: '' });
      setShowBrochureModal(false);
      setSelectedCard(null);
    } catch (error) {
      console.error("Brochure request error:", error);
      alert("Failed to submit request. Please try again.");
    } finally {
      setIsSendingBrochure(false);
    }
  };

  const programModules = [
    {
      title: 'POSH Awareness for Employees',
      duration: '1–2 hrs',
      outcome: 'Take your team from POSH basics to confident, error-free reporting — in just one day.',
      img: 'Gemini_Generated_Image_2lm8vl2lm8vl2lm8.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/POSH_upwise.pdf',
      link: '/empower/posh-awareness-employees-course',
      features: [
        'Understanding POSH Act in simple language',
        'Real-world scenarios & workplace examples',
        'Rights, responsibilities, and redressal',
      ],
    },
    {
      title: 'ICC/IC Training',
      duration: 'Half-Day or Full-Day',
      outcome: 'Take your team from ICC/IC basics to confident, error-free reporting — in just one day.',
      img: 'Gemini_Generated_Image_o5dnllo5dnllo5dn.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/ICCIC_upwise.pdf',
      link: '/empower/icc-ic-training-course',
      features: [
        'Roles and powers of the Internal Committee',
        'How to conduct inquiries and documentation',
        'Handling complaints with neutrality and sensitivity',
      ],
    },
    {
      title: 'Leadership Sensitization',
      duration: 'Custom Duration',
      outcome: 'Take your team from Leadership Sensitization basics to confident, error-free reporting — in just one day.',
      img: 'Gemini_Generated_Image_xcvardxcvardxcva.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/LeadershipSensitization_upwise.pdf',
      link: '/empower/leadership-sensitization-course',
      features: [
        'Legal liabilities of senior management',
        'Role in prevention and policy enforcement',
        'Driving respectful workplace behavior',
      ],
    },
    {
      title: 'Workplace Conduct & Gender Sensitization',
      duration: 'Custom Duration',
      outcome: 'Take your team from Workplace Conduct basics to confident, error-free reporting — in just one day.',
      img: 'Gemini_Generated_Image_dpf9xsdpf9xsdpf9.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/WorkplaceConduct&GenderSensitization_upwise.pdf',
      link: '/empower/workplace-conduct-gender-sensitization-course',
      features: [
        'Inclusive language and non-discriminatory behavior',
        'DEI fundamentals and unconscious bias',
        'Real-life case studies from corporate India',
      ],
    },
    {
      title: 'Custom Legal Workshops',
      duration: 'Custom Duration',
      outcome: 'Take your team from Legal basics to confident, error-free reporting — in just one day.',
      img: 'Gemini_Generated_Image_5jldi65jldi65jld(1).png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/CustomLegalWorkshops_upwise.pdf',
      link: '/empower/custom-legal-workshops-course',
      features: [
        'Employment law and workplace rights',
        'Disciplinary investigations and due process',
        'HR compliance and high-risk case handling',
      ],
    },
  ];

  return (
    <div
      style={{ background: 'radial-gradient(circle at center, #ffffffff, #f8976334)' }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16 xl:gap-20 px-6 sm:px-12 lg:px-16 xl:px-24 py-16 sm:py-24 lg:py-32"
    >
      <style>{styles}</style>
      {programModules.map((card, index) => (
        <div
          key={index}
          className="w-full bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 card-hover flex flex-col mx-auto"
        >
          <div className="relative">
            <img
              src={card.img}
              alt={card.title}
              className="w-full object-contain h-60 lazyload"
            />
            {card.duration && (
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 border border-gray-200">
                <Clock size={12} className="text-[#f89763]" />
                {card.duration}
              </div>
            )}
          </div>

          <div className="flex items-center justify-center px-4 py-2 mt-2">
            <h2 className="text-xl font-bold text-[#f89763] text-center">{card.title}</h2>
          </div>
          <div className="px-4 pb-4 text-center mt-auto">
            {expandedCard === index ? (
              <>
                <p className="text-sm text-gray-600 italic mb-4 text-left font-medium leading-relaxed bg-orange-50/50 p-2.5 rounded-lg border border-orange-100/50">
                  “{card.outcome}”
                </p>
                <ul className="list-disc list-inside text-left text-gray-700 text-sm space-y-1 mb-4">
                  {card.features.map((item, i) => (
                    <li
                      key={i}
                      className="feature-animate text-gray-600"
                      style={{ animationDelay: `${0.15 * i + 0.1}s` }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  <button
                    onClick={() => handleBrochureClick(card)}
                    className={`flex items-center justify-center gap-2 flex-1 px-4 py-2 text-white rounded font-semibold transition cursor-pointer ${card.bgColor} ${card.hoverColor}`}
                    title="Download Brochure"
                  >
                    <Download size={20} /> <span className='text-sm whitespace-nowrap'>Brochure</span>
                  </button>
                  {card.link && (
                    <button
                      onClick={() => navigate(card.link)}
                      className="flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-semibold transition"
                      title="View Details"
                    >
                      <ArrowRight size={20} /><span className='text-sm whitespace-nowrap'>View Details</span>
                    </button>
                  )}
                </div>
              </>
            ) : (
              <button
                onClick={() => toggleCard(index)}
                className={`px-6 py-2 text-white rounded ${card.bgColor} ${card.hoverColor} transition`}
              >
                Learn More
              </button>
            )}
          </div>
        </div>
      ))}

      {/* Brochure Download Modal */}
      {showBrochureModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setShowBrochureModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md relative modal-animate"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowBrochureModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <h3 className="text-xl font-bold text-gray-800 mb-1">Download Brochure</h3>
            <p className="text-sm text-gray-500 mb-6">
              Fill in your details to download the <span className="font-semibold text-[#f89763]">{selectedCard?.title}</span> brochure.
            </p>

            <form onSubmit={handleBrochureSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={brochureData.name}
                onChange={handleBrochureChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f89763] transition"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={brochureData.phone}
                onChange={handleBrochureChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f89763] transition"
              />

              <button
                type="submit"
                disabled={isSendingBrochure}
                className="w-full bg-[#f07b51] text-white py-3 rounded-lg font-semibold hover:bg-[#e66a3f] disabled:bg-[#f8b499] disabled:cursor-not-allowed transition-all"
              >
                {isSendingBrochure ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  'Submit & Download'
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Brochure Success Alert Popup */}
      {showBrochureSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-sm text-center relative modal-animate"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
                <Download className="text-emerald-500" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Download Started!</h3>
            <p className="text-gray-500 text-sm mb-6">
              Your brochure download has started automatically.
            </p>
            <button
              onClick={() => setShowBrochureSuccess(false)}
              className="bg-[#f07b51] text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-[#e66a3f] transition cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmpowerEssentialsCard;
