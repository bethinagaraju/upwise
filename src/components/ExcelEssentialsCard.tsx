


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, X } from 'lucide-react';
import { Download, Eye } from "lucide-react"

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

const ExcelEssentialsCard: React.FC = () => {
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

  const cards = [
    {
      title: 'Excel Essentials',
      duration: '8 hours',
      outcome: 'Take your team from Excel basics to confident, error-free reporting — in just one day.',
      img: 'basic to advance excel.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/excelessentials_upwise.pdf',
      link: '/ignite/excel-essentials-course',
      features: [
        'Excel basics to essential formulas & functions',
        'Formatting, data validation & sorting/filtering',
        'Charts, PivotTables & printing/page setup',
      ],
    },
    {
      title: 'Advanced Excel',
      duration: '16 hours',
      outcome: 'Take your team from Advanced Excel basics to confident, error-free reporting — in just one day.',
      img: 'advanced excel super champion.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/',
      link: '/ignite/advance-excel-course',
      features: [
        'Power Pivot, advanced dashboards',
        'Lookup functions, dynamic ranges, macros',
        'Excel + AI integration (ChatGPT, Copilot)',
      ],
    },
    {
      title: 'ChatGPT for Excel',
      duration: 'Half Day',
      outcome: 'Supercharge your team\'s Excel productivity by combining spreadsheet features with AI prompts and automation.',
      img: 'advanced excel super champion.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/ChatGPT_for_Excel_Brochure.pdf',
      link: '/ignite/chatgpt-for-excel-course',
      features: [
        'Write Excel formulas using plain-English prompts',
        'Understand and debug existing formulas with ChatGPT',
        'Use ChatGPT to plan and structure spreadsheets before building them',
        'Speed up repetitive reporting task',
        'Know when to double-check AI-generated formulas for accuracy'
      ],
    },
    {
      title: 'Copilot for Excel',
      duration: '16 hours',
      outcome: 'Leverage Microsoft 365 Copilot inside Excel to analyze trends, generate formulas, and build visuals using plain English prompts.',
      img: 'advanced excel super champion.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/Copilot_for_Excel_Brochure.pdf',
      link: '/ignite/copilot-for-excel-course',
      features: [
        'Natural language data analysis & trend discovery',
        'Ask Excel questions in plain English and get instant answers',
        'Summarize large data sets quickly with Copilot',
        'Understand Copilot Microsoft 365 integration (Excel, Outlook, Teams)'
      ],
    },
    {
      title: 'Claude AI for Excel',
      duration: '16 hours',
      outcome: 'Leverage Claude AI\'s advanced reasoning for complex financial modeling, deep data parsing, and automated Excel scripting.',
      img: 'advanced excel super champion.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/Claude_AI_for_Excel_Brochure.pdf',
      link: '/ignite/claude-ai-for-excel-course',
      features: [
        'Build and clean spreadsheets faster using Claude',
        'Turn messy or unstructured data into organized sheets',
        'Use practical, ready-to-adapt prompts for everyday Excel work',
        'Understand where Claude fits alongside existing Excel skills',
      ],
    },
    {
      title: 'Using Claude Accelerated with Power BI for Business Professionals',
      duration: '16 hours',
      outcome: 'Accelerate your Power BI workflow by generating DAX measures, M queries, and Star Schema data models with Claude AI.',
      img: 'data visualization.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/Claude_Accelerated_PowerBI_Business_Brochure.pdf',
      link: '/ignite/claude-accelerated-power-bi-course',
      features: [
        'Use Claude to plan reports and data models before building',
        'Write and troubleshoot DAX formulas with AI assistance',
        'Apply practical AI workflows suited to business (non-analyst) users',
        'Build dashboards faster with fewer manual errors'
      ],
    },
    {
      title: 'Power BI Basic',
      duration: '8 hours',
      outcome: 'Start turning raw data into simple, clear visuals from day one.',
      bgColor: 'bg-[#f89763]',
      img: 'data visualization.png',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/PowerBIBasic_upwise.pdf',
      link: '/ignite/power-bi-basic-course',
      features: [
        'Connecting data to Power BI',
        'Basic visuals',
        'Intro to Power Query',
      ],
    },
    {
      title: 'Power BI Intermediate',
      duration: '16 hours',
      outcome: 'Start turning raw data into simple, clear visuals from day one.',
      img: 'data visualization.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/PowerBIIntermediate_upwise.pdf',
      link: '/ignite/power-bi-intermediate-course',
      features: [
        'Data modeling',
        'DAX formulas',
        'Publishing dashboards',
      ],
    },
    {
      title: 'Power BI Advanced',
      duration: '24 hours',
      outcome: 'Start turning raw data into simple, clear visuals from day one.',
      img: 'data visualization.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/PowerBIAdvance_upwise',
      link: '/ignite/power-bi-advanced-course',
      features: [
        'Advanced DAX',
        'Row-level security',
        'Project-based dashboard builds'
      ]
    },
    // {
    //   title: 'AI Tools in Microsoft Office',
    //   duration: 'Integrated',
    //   outcome: 'Take your team from AI Tools basics to confident, error-free reporting — in just one day.',
    //   bgColor: 'bg-[#f89763]',
    //   img: 'microsoft word.png',
    //   hoverColor: 'hover:bg-[#f89763]/90',
    //   brochure: 'cover.png',
    //   link: '/ignite/ai-tools-microsoft-office-course',
    //   features: [
    //     'ChatGPT prompts for Excel, Word, and PowerPoint',
    //     'Microsoft 365 Copilot features for task automation',
    //     'AI extensions and add-ins for day-to-day productivity',
    //   ]
    // },
    // {
    //   title: 'PowerPoint & Presenting with Impact',
    //   duration: '4-8 hours',
    //   outcome: 'Take your team from PowerPoint basics to confident, error-free reporting — in just one day.',
    //   bgColor: 'bg-[#f89763]',
    //   img: 'powerpoint.png',
    //   hoverColor: 'hover:bg-[#f89763]/90',
    //   brochure: 'cover.png',
    //   link: '/ignite/powerpoint-presenting-impact-course',
    //   features: [
    //     'Visual storytelling, smart templates, and animation',
    //     'Using AI to create scripts, slides, and charts',
    //     'Enhancing design with SmartArt and transitions',
    //   ]
    // },
    // {
    //   title: 'Outlook, Teams & Workplace Collaboration',
    //   duration: '4-6 hours',
    //   outcome: 'Take your team from Outlook & Teams basics to confident, error-free reporting — in just one day.',
    //   bgColor: 'bg-[#f89763]',
    //   img: 'outlook.png',
    //   hoverColor: 'hover:bg-[#f89763]/90',
    //   brochure: 'cover.png',
    //   link: '/ignite/outlook-teams-collaboration-course',
    //   features: [
    //     'Email efficiency, scheduling, calendar management',
    //     'Teams for meetings, file sharing, and live collaboration',
    //     'AI for auto-summarizing and drafting responses',
    //   ]
    // },
    // {
    //   title: 'MS Word Essentials',
    //   duration: '3-4 hours',
    //   outcome: 'Take your team from MS Word basics to confident, error-free reporting — in just one day.',
    //   img: 'microsoft word.png',
    //   bgColor: 'bg-[#f89763]',
    //   hoverColor: 'hover:bg-[#f89763]/90',
    //   brochure: 'cover.png',
    //   link: '/ignite/ms-word-essentials-course',
    //   features: [
    //     'Formatting, styles, templates, and smart document workflows',
    //     'Collaborating on Word docs across Teams and SharePoint',
    //     'Proofing and summarizing content using AI',
    //   ]
    // },
    // {
    //   title: 'Microsoft Office + AI Tools',
    //   duration: 'Integrated',
    //   outcome: 'Take your team from Microsoft Office basics to confident, error-free reporting — in just one day.',
    //   bgColor: 'bg-[#f89763]',
    //   hoverColor: 'hover:bg-[#f89763]/90',
    //   img: 'microsoft word.png',
    //   brochure: 'cover.png',
    //   link: '/ignite/microsoft-office-ai-tools-course',
    //   features: [
    //     'PowerPoint: Smart design, animation, AI-based slide writing',
    //     'Outlook: Email automation, calendar management',
    //     'Word: Templates, formatting, document protection',
    //     'Teams: File sharing, meeting tools, collaboration',
    //     'ChatGPT & Copilot: Prompting for Excel, Word, and PowerPoint automation',
    //   ]
    // },
    {
      title: 'Power BI Dashboards Made Easy Using Claude',
      duration: '16 hours',
      outcome: 'Create stunning, interactive Power BI dashboards easily by leveraging Claude AI for DAX, M code, and visual design.',
      img: 'data visualization.png',
      bgColor: 'bg-[#f89763]',
      hoverColor: 'hover:bg-[#f89763]/90',
      brochure: 'https://www.upwisetraining.com/brouchers/PowerBI_Dashboards_Claude_Brochure.pdf',
      link: '/ignite/power-bi-dashboards-made-easy-using-claude-course',
      features: [
        'Effortless DAX & M Code generation with Claude AI',
        'Automated visual layout recommendations & KPI styling',
        'Building end-to-end interactive executive dashboards',
      ],
    },
  ];

  return (
    <div style={{ background: "radial-gradient(circle at center, #ffffffff, #f8976334)" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16 xl:gap-20 px-6 sm:px-12 lg:px-16 xl:px-24 py-16 sm:py-24 lg:py-32">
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

export default ExcelEssentialsCard;

