import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Download, X } from 'lucide-react';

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

const cards = [
  {
    title: 'New Manager Program',
    duration: '2 Days',
    outcome: 'Take your team from New Manager basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_4mi80l4mi80l4mi8.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/NewManagerProgram_upwise.pdf',
    link: '/elevate/new-manager-program-course',
    features: [
      'Foundation skills for new managers',
      'Managing teams and performance',
      'Shifting from contributor to leader',
    ],
  },
  {
    title: 'Women Leadership Program',
    duration: '2 Days',
    outcome: 'Take your team from Women Leadership basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_p0m6nep0m6nep0m6(1).png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/WomenLeadershipProgram_upwise.pdf',
    link: '/elevate/women-leadership-program-course',
    features: [
      'Building executive presence and confidence',
      'Assertiveness, influencing, and impact',
      'Navigating organizational biases',
    ],
  },
  {
    title: 'Innovation & Creative Thinking',
    duration: '1 Day',
    outcome: 'Take your team from Creative Thinking basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_zib7yrzib7yrzib7.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/Innovation&CreativeThinking_upwise.pdf',
    link: '/elevate/innovation-creative-thinking-course',
    features: [
      'Structured & design thinking models',
      'Tools for ideation and breakthroughs',
      'Practical idea-generation techniques',
    ],
  },
  {
    title: 'Executive Presence',
    duration: '1 Day',
    outcome: 'Take your team from Executive Presence basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_rwttrsrwttrsrwtt.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/ExecutivePresence_upwise.pdf',
    link: '/elevate/executive-presence-course',
    features: [
      'Build influence and gravitas',
      'Command attention in leadership roles',
      'Authentic communication and appearance',
    ],
  },
  {
    title: 'Business Etiquette',
    duration: '1 Day',
    outcome: 'Take your team from Business Etiquette basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_fb3zj5fb3zj5fb3z.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/BusinessEtiquette_upwise.pdf',
    link: '/elevate/business-etiquette-course',
    features: [
      'Professional presence and grooming',
      'Email, meeting, and workplace etiquette',
      'Conflict-free workplace behaviors'
    ]
  },
  {
    title: 'Organizational & Talent Development',
    duration: '2 Days',
    outcome: 'Take your team from Talent Development basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_axseyvaxseyvaxse.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/Organisational&TalentDevelopment_upwise.pdf',
    link: '/elevate/organizational-talent-development-course',
    features: [
      'Succession planning & L&D interventions',
      'Capability and skills assessments',
      'Internal coaching development',
    ]
  },
  {
    title: 'Communication Excellence',
    duration: '1 Day',
    outcome: 'Take your team from Communication basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_7rkr2w7rkr2w7rkr.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/CommunicationExcellence_upwise.pdf',
    link: '/elevate/communication-excellence-course',
    features: [
      'Clarity and impact: written, spoken, non-verbal',
      'Effective feedback and presentations',
      'Advanced listening and rapport building',
    ]
  },
  {
    title: 'Diversity, Equity & Inclusion (D&I)',
    duration: '1 Day',
    outcome: 'Take your team from DEI basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_mz2nlwmz2nlwmz2n.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/Diversity,Equity&Inclusion_upwise.pdf',
    link: '/elevate/diversity-equity-inclusion-course',
    features: [
      'Awareness of unconscious bias',
      'Inclusive language and practices',
      'Building respectful, equitable workplaces',
    ]
  },
  {
    title: 'Emotional Intelligence',
    duration: '1 Day',
    outcome: 'Take your team from Emotional Intelligence basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_u499utu499utu499.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/EmotionalIntelligence_upwise.pdf',
    link: '/elevate/emotional-intelligence-course',
    features: [
      'Self-awareness and empathy building',
      'Sensitivity and social skills',
      'Relationship management for leaders',
    ]
  },
  {
    title: 'Team Building & Collaboration',
    duration: '1 Day',
    outcome: 'Take your team from Collaboration basics to confident, error-free reporting — in just one day.',
    img: 'Gemini_Generated_Image_ngvablngvablngva.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'https://www.upwisetraining.com/brouchers/TeamBuilding&Collaboration_upwise.pdf',
    link: '/elevate/team-building-collaboration-course',
    features: [
      'Fostering trust and unity',
      'Experiential workshops for cross-teams',
      'Breaking silos and energizing teams',
    ]
  },
];

const ElevateEssentialsCard: React.FC = () => {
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

  return (
    <>
      <div style={{ background: "radial-gradient(circle at center, #ffffffff, #f8976334)" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 p-6 sm:p-12 lg:p-20 py-16 sm:py-24 lg:py-32">
        <style>{styles}</style>
        {cards.map((card, index) => (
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
      </div>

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
    </>
  );
};

export default ElevateEssentialsCard;
