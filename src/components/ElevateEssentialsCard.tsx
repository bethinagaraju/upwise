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
    img: 'Gemini_Generated_Image_4mi80l4mi80l4mi8.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/new-manager-program-course',
    features: [
      'Foundation skills for new managers',
      'Managing teams and performance',
      'Shifting from contributor to leader',
    ],
  },
  {
    title: 'Women Leadership Program',
    img: 'Gemini_Generated_Image_p0m6nep0m6nep0m6(1).png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/women-leadership-program-course',
    features: [
      'Building executive presence and confidence',
      'Assertiveness, influencing, and impact',
      'Navigating organizational biases',
    ],
  },
  {
    title: 'Innovation & Creative Thinking',
    img: 'Gemini_Generated_Image_zib7yrzib7yrzib7.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/innovation-creative-thinking-course',
    features: [
      'Structured & design thinking models',
      'Tools for ideation and breakthroughs',
      'Practical idea-generation techniques',
    ],
  },
  {
    title: 'Executive Presence',
    img: 'Gemini_Generated_Image_rwttrsrwttrsrwtt.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/executive-presence-course',
    features: [
      'Build influence and gravitas',
      'Command attention in leadership roles',
      'Authentic communication and appearance',
    ],
  },
  {
    title: 'Business Etiquette',
    img: 'Gemini_Generated_Image_fb3zj5fb3zj5fb3z.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/business-etiquette-course',
    features: [
      'Professional presence and grooming',
      'Email, meeting, and workplace etiquette',
      'Conflict-free workplace behaviors'
    ]
  },
  {
    title: 'Organizational & Talent Development',
    img: 'Gemini_Generated_Image_axseyvaxseyvaxse.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/organizational-talent-development-course',
    features: [
      'Succession planning & L&D interventions',
      'Capability and skills assessments',
      'Internal coaching development',
    ]
  },
  {
    title: 'Communication Excellence',
    img: 'Gemini_Generated_Image_7rkr2w7rkr2w7rkr.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/communication-excellence-course',
    features: [
      'Clarity and impact: written, spoken, non-verbal',
      'Effective feedback and presentations',
      'Advanced listening and rapport building',
    ]
  },
  {
    title: 'Diversity, Equity & Inclusion (D&I)',
    img: 'Gemini_Generated_Image_mz2nlwmz2nlwmz2n.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/diversity-equity-inclusion-course',
    features: [
      'Awareness of unconscious bias',
      'Inclusive language and practices',
      'Building respectful, equitable workplaces',
    ]
  },
  {
    title: 'Emotional Intelligence',
    img: 'Gemini_Generated_Image_u499utu499utu499.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/emotional-intelligence-course',
    features: [
      'Self-awareness and empathy building',
      'Sensitivity and social skills',
      'Relationship management for leaders',
    ]
  },
  {
    title: 'Team Building & Collaboration',
    img: 'Gemini_Generated_Image_ngvablngvablngva.png',
    bgColor: 'bg-[#f89763]',
    hoverColor: 'hover:bg-[#f89763]/90',
    brochure: 'cover.png',
    link: '/team-building-collaboration-course',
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

  const handleBrochureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCard) return;

    // Trigger the download programmatically
    const link = document.createElement('a');
    link.href = selectedCard.brochure;
    link.download = `${selectedCard.title.replace(/ /g, '')}Brochure.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Reset and close modal
    setBrochureData({ name: '', phone: '' });
    setShowBrochureModal(false);
    setSelectedCard(null);
  };

  return (
    <>
      <div style={{ background: "radial-gradient(circle at center, #ffffffff, #f8976334)" }} className="flex flex-wrap justify-center gap-12 p-12 py-24">
        <style>{styles}</style>
        {cards.map((card, index) => (
          <div
            key={index}
            className="w-[350px] bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 card-hover"
          >
            <div className="relative">
              <img
                src={card.img}
                alt={card.title}
                className="w-full object-contain h-60 lazyload"
              />
            </div>

            <div className="flex items-center justify-center gap-24 px-4 py-2">
              <h2 className="text-xl font-bold text-[#f89763]">{card.title}</h2>
            </div>
            <div className="px-4 pb-3 text-center">
              {expandedCard === index ? (
                <>
                  <ul className="list-disc list-inside text-left text-gray-700 text-sm space-y-1 mb-3">
                    {card.features.map((item, i) => (
                      <li
                        key={i}
                        className="feature-animate"
                        style={{ animationDelay: `${0.15 * i + 0.1}s` }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-row gap-2 w-full">
                    <button
                      onClick={() => handleBrochureClick(card)}
                      className={`flex items-center justify-center gap-2 flex-1 px-4 py-2 text-white rounded font-semibold transition cursor-pointer ${card.bgColor} ${card.hoverColor}`}
                      title="Download Brochure"
                    >
                      <Download size={20} /> <span className='text-sm'>Brochure</span>
                    </button>
                    {card.link && (
                      <button
                        onClick={() => navigate(card.link)}
                        className="flex items-center justify-center gap-2 flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-semibold transition"
                        title="View Details"
                      >
                        <ArrowRight size={20} /><span className='text-sm'>View Details</span>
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
                className="w-full bg-[#f07b51] text-white py-3 rounded-lg font-semibold hover:bg-[#e66a3f] transition cursor-pointer"
              >
                Submit & Download
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ElevateEssentialsCard;
