// // import React from "react";
// // import { ArrowRight, Download } from "lucide-react";

// // const CourseCTA: React.FC = () => {
// //   return (
// //     <section className="py-20 bg-gradient-to-r from-[#f07b51] to-[#ff9b73]">
// //       <div className="max-w-5xl mx-auto px-6 text-center">
// //         <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
// //           Ready to Master Advanced Excel?
// //         </h2>

// //         <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
// //           Transform your Excel skills with hands-on projects, real-world case
// //           studies, and expert-led training.
// //         </p>

// //         <div className="flex flex-col sm:flex-row justify-center gap-4">
// //           <button className="flex items-center justify-center gap-2 bg-white text-[#f07b51] font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
// //             Enrol Now
// //             <ArrowRight size={18} />
// //           </button>

// //           <button className="flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-[#f07b51] transition-all">
// //             <Download size={18} />
// //             Download Brochure
// //           </button>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default CourseCTA;


// import React, { useState } from "react";
// import { ArrowRight, Download, X } from "lucide-react";

// const CourseCTA: React.FC = () => {
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     phone: "",
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleDownload = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!formData.name || !formData.phone) {
//       alert("Please fill all fields");
//       return;
//     }

//     // Optional: Send data to backend here

//     const link = document.createElement("a");
//     link.href = "/Gemini_Generated_Image_2lm8vl2lm8vl2lm8.png";
//     link.download = "Advanced-Excel-Brochure.png";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);

//     setShowModal(false);

//     setFormData({
//       name: "",
//       phone: "",
//     });
//   };

//   return (
//     <>
//       <section className="py-20 bg-gradient-to-r from-[#f07b51] to-[#ff9b73]">
//         <div className="max-w-5xl mx-auto px-6 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
//             Ready to Master Advanced Excel?
//           </h2>

//           <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
//             Transform your Excel skills with hands-on projects,
//             real-world case studies, and expert-led training.
//           </p>

//           <div className="flex flex-col sm:flex-row justify-center gap-4">
//             <button className="flex items-center justify-center gap-2 bg-white text-[#f07b51] font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
//               Enrol Now
//               <ArrowRight size={18} />
//             </button>

//             <button
//               onClick={() => setShowModal(true)}
//               className="flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-[#f07b51] transition-all"
//             >
//               <Download size={18} />
//               Download Brochure
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Modal */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl p-6 w-full max-w-md relative">
//             <button
//               onClick={() => setShowModal(false)}
//               className="absolute top-4 right-4"
//             >
//               <X size={20} />
//             </button>

//             <h3 className="text-2xl font-bold mb-2">
//               Download Brochure
//             </h3>

//             <p className="text-gray-600 mb-6">
//               Fill in your details to get the brochure.
//             </p>

//             <form onSubmit={handleDownload} className="space-y-4">
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Full Name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f07b51]"
//               />

//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Phone Number"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f07b51]"
//               />

//               <button
//                 type="submit"
//                 className="w-full bg-[#f07b51] text-white py-3 rounded-lg font-semibold hover:bg-[#e66a3f]"
//               >
//                 Submit & Download
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default CourseCTA;



import React, { useState } from "react";
import { ArrowRight, Download, X, CheckCircle } from "lucide-react";

const courses = [
  'Excel Essentials',
  'Advanced Excel',
  'ChatGPT for Excel',
  'Copilot for Excel',
  'Claude AI for Excel',
  'Using Claude Accelerated with Power BI for Business Professionals',
  'Power BI Basic',
  'Power BI Intermediate',
  'Power BI Advanced',
  'AI Tools in Microsoft Office',
  'PowerPoint & Presenting with Impact',
  'Outlook, Teams & Workplace Collaboration',
  'MS Word Essentials',
  'Microsoft Office + AI Tools',
  'Power BI Dashboards Made Easy Using Claude',
  'POSH Awareness for Employees',
  'ICC/IC Training',
  'Leadership Sensitization',
  'Workplace Conduct & Gender Sensitization',
  'Custom Legal Workshops',
  'Communication Excellence',
  'Business Etiquette',
  'Emotional Intelligence',
  'Executive Presence',
  'Innovation & Creative Thinking',
  'New Manager Program',
  'Team Building & Collaboration',
  'Women Leadership Program',
  'Diversity, Equity & Inclusion',
  'Organizational Talent Development',
];

const getLogosForCourse = (courseName: string) => {
  const pool = [
    { src: '/11.png', alt: 'NTPC' },
    { src: '/12.png', alt: 'RateGain' },
    { src: '/org5.png', alt: 'Accenture' },
    { src: '/14.png', alt: 'Walmart' },
    { src: '/org6.png', alt: 'Client' },
    { src: '/org7.png', alt: 'Client' },
    { src: '/org8.png', alt: 'Client' },
    { src: '/org9.png', alt: 'Client' },
    { src: '/org10.png', alt: 'Client' },
    { src: '/org11.png', alt: 'Client' },
    { src: '/org12.png', alt: 'Client' },
    { src: '/org13.png', alt: 'Client' },
  ];

  // Simple deterministic hash of courseName
  let hash = 0;
  for (let i = 0; i < courseName.length; i++) {
    hash = courseName.charCodeAt(i) + ((hash << 5) - hash);
  }
  hash = Math.abs(hash);

  const selected = [];
  const indices = new Set<number>();
  while (selected.length < 4) {
    const index = (hash + selected.length * 7) % pool.length;
    if (!indices.has(index)) {
      indices.add(index);
      selected.push(pool[index]);
    } else {
      hash++;
    }
  }
  return selected;
};

interface CourseCTAProps {
  courseName?: string;
  brochureUrl?: string;
  brochureName?: string;
}

const CourseCTA: React.FC<CourseCTAProps> = ({
  courseName = "Advanced Excel",
  brochureUrl = "/Gemini_Generated_Image_2lm8vl2lm8vl2lm8.png",
  brochureName = "Advanced-Excel-Brochure.png",
}) => {
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showBrochureModal, setShowBrochureModal] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const selectedLogos = getLogosForCourse(courseName);

  const [enrollData, setEnrollData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    orgName: '',
    preferredDates: '',
    attendees: '',
    sessionFormat: '',
    selectedProducts: [] as string[]
  });

  const [brochureData, setBrochureData] = useState({
    name: "",
    phone: "",
  });

  const handleEnrollChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEnrollData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEnrollCheckboxChange = (productName: string) => {
    setEnrollData(prev => {
      const selectedProducts = prev.selectedProducts.includes(productName)
        ? prev.selectedProducts.filter(item => item !== productName)
        : [...prev.selectedProducts, productName];
      return { ...prev, selectedProducts };
    });
  };

  const handleBrochureChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setBrochureData({
      ...brochureData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEnrollSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);

    try {
      const messageContent = [
        `Quote Request Details:`,
        `Course: ${courseName}`,
        `Organisation: ${enrollData.orgName}`,
        `Preferred Dates: ${enrollData.preferredDates || 'Not specified'}`,
        `Interested Attendees: ${enrollData.attendees || 'Not specified'}`,
        `Session Format Preference: ${enrollData.sessionFormat || 'Not specified'}`,
        `Proficiency Interest in Products: ${enrollData.selectedProducts.length > 0 ? enrollData.selectedProducts.join(', ') : 'None'}`
      ].join('\n');

      const payload = {
        name: `${enrollData.firstName} ${enrollData.lastName}`.trim(),
        email: enrollData.email,
        phone: enrollData.phone,
        message: messageContent,
      };

      const res = await fetch('https://euphonious-treacle-d57527.netlify.app/.netlify/functions/sendMail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || 'Failed to submit request');
      }

      // Close form modal and show success
      setShowEnrollModal(false);
      setShowSuccess(true);
      setEnrollData({
        email: '',
        firstName: '',
        lastName: '',
        phone: '',
        orgName: '',
        preferredDates: '',
        attendees: '',
        sessionFormat: '',
        selectedProducts: []
      });

      // Auto-dismiss success after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error('Submit quote request error:', error);
      alert('Failed to submit quote request. Please try again or contact us directly.');
    } finally {
      setIsSending(false);
    }
  };

  const handleBrochureSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!brochureData.name || !brochureData.phone) {
      alert("Please fill all fields");
      return;
    }

    console.log("Brochure Request:", brochureData);

    // TODO: Call your API here

    const link = document.createElement("a");
    link.href = brochureUrl;
    link.download = brochureName;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setBrochureData({
      name: "",
      phone: "",
    });

    setShowBrochureModal(false);
  };

  return (
    <>
      {/* Client Logos Section */}
      <section className="py-12 bg-white border-t border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-6">
            Trusted by teams at:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {selectedLogos.map((logo, idx) => (
              <img
                key={idx}
                src={logo.src}
                alt={logo.alt}
                className="h-10 md:h-14 object-contain max-w-[150px] transition-transform duration-300 hover:scale-105"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#f07b51] to-[#ff9b73]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Master {courseName}?
          </h2>

          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
            Transform your {courseName} skills with hands-on projects,
            real-world case studies, and expert-led training.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setShowEnrollModal(true)}
              className="flex items-center justify-center gap-2 bg-white text-[#f07b51] font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              Enrol Now
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => setShowBrochureModal(true)}
              className="flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-[#f07b51] transition-all"
            >
              <Download size={18} />
              Download Brochure
            </button>
          </div>
        </div>
      </section>

      {/* Enrol Modal */}
      {showEnrollModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowEnrollModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-[95%] max-w-xl max-h-[90vh] overflow-y-auto relative scrollbar-thin text-left"
            style={{ animation: 'modalIn 0.3s ease-out forwards' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowEnrollModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition cursor-pointer"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-1 pr-6">
              Request a Quote — {courseName}
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Share a few details and we'll get back to you with pricing and available dates.
            </p>

            <form onSubmit={handleEnrollSubmit} className="space-y-6 text-left">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-medium text-sm mb-1.5">
                    First Name <span className="text-[#f07b51]">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter first name"
                    required
                    value={enrollData.firstName}
                    onChange={handleEnrollChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#f07b51] focus:border-[#f07b51] transition text-sm bg-white text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium text-sm mb-1.5">
                    Last Name <span className="text-[#f07b51]">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter last name"
                    required
                    value={enrollData.lastName}
                    onChange={handleEnrollChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#f07b51] focus:border-[#f07b51] transition text-sm bg-white text-gray-800"
                  />
                </div>
              </div>

              {/* Email & Contact Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-medium text-sm mb-1.5">
                    Work Email <span className="text-[#f07b51]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@company.com"
                    required
                    value={enrollData.email}
                    onChange={handleEnrollChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#f07b51] focus:border-[#f07b51] transition text-sm bg-white text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium text-sm mb-1.5">
                    Contact Number <span className="text-[#f07b51]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter mobile number"
                    required
                    value={enrollData.phone}
                    onChange={handleEnrollChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#f07b51] focus:border-[#f07b51] transition text-sm bg-white text-gray-800"
                  />
                </div>
              </div>

              {/* Organisation Name */}
              <div>
                <label className="block text-slate-700 font-medium text-sm mb-1.5">
                  Organisation Name <span className="text-[#f07b51]">*</span>
                </label>
                <input
                  type="text"
                  name="orgName"
                  placeholder="Enter organization name"
                  required
                  value={enrollData.orgName}
                  onChange={handleEnrollChange}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#f07b51] focus:border-[#f07b51] transition text-sm bg-white text-gray-800"
                />
              </div>

              {/* Preferred dates (optional) */}
              <div>
                <label className="block text-slate-700 font-medium text-sm mb-1.5">
                  Preferred dates <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  name="preferredDates"
                  placeholder="e.g. Next month, Q3, or specific dates (e.g. Aug 15-20)"
                  value={enrollData.preferredDates}
                  onChange={handleEnrollChange}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#f07b51] focus:border-[#f07b51] transition text-sm bg-white text-gray-800"
                />
              </div>

              {/* Number of people interested */}
              <div>
                <label className="block text-slate-800 font-semibold text-sm mb-3">
                  Number of people interested in the session
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {['5-10', '11-20', '21-50', '51-100', '100+'].map((option) => (
                    <div
                      key={option}
                      onClick={() => setEnrollData(prev => ({ ...prev, attendees: prev.attendees === option ? '' : option }))}
                      className={`flex items-center gap-2.5 px-3.5 py-3 border rounded-xl text-sm cursor-pointer font-medium select-none transition-all ${enrollData.attendees === option
                        ? 'border-[#f07b51] bg-[#fff6f2]/80 text-[#f07b51]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                    >
                      <div
                        className={`w-4 h-4 border rounded flex items-center justify-center transition-colors flex-shrink-0 ${enrollData.attendees === option
                          ? 'bg-[#f07b51] border-[#f07b51]'
                          : 'border-slate-300 bg-white'
                          }`}
                      >
                        {enrollData.attendees === option && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="leading-tight">{option}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Session Format */}
              <div>
                <label className="block text-slate-800 font-semibold text-sm mb-3">
                  What training format are you looking for?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { label: 'Offline session', value: 'offline' },
                    { label: 'Live virtual training', value: 'virtual' },
                    { label: 'Both / Hybrid', value: 'both' },
                    { label: 'Not Sure', value: 'not_sure' }
                  ].map((option) => (
                    <div
                      key={option.value}
                      onClick={() => setEnrollData(prev => ({ ...prev, sessionFormat: prev.sessionFormat === option.label ? '' : option.label }))}
                      className={`flex items-center gap-2.5 px-3.5 py-3 border rounded-xl text-sm cursor-pointer font-medium select-none transition-all ${enrollData.sessionFormat === option.label
                        ? 'border-[#f07b51] bg-[#fff6f2]/80 text-[#f07b51]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                    >
                      <div
                        className={`w-4 h-4 border rounded flex items-center justify-center transition-colors flex-shrink-0 ${enrollData.sessionFormat === option.label
                          ? 'bg-[#f07b51] border-[#f07b51]'
                          : 'border-slate-300 bg-white'
                          }`}
                      >
                        {enrollData.sessionFormat === option.label && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="leading-tight">{option.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Products */}
              <div>
                <label className="block text-slate-800 font-semibold text-sm mb-3">
                  Which Product(s) would you like your team to be proficient in? (Select all that apply)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'Basic and Advance Excel',
                    'Dashboard with Power BI',
                    'Business Presentation using PowerPoint',
                    'Email Etiquette',
                    'POSH',
                    'Team Building',
                    'Impactful Business Communication',
                    'Customer Centricity',
                    'Microsoft Project',
                    'Persuasion and Negotiation',
                    'G-Suite',
                    'Others'
                  ].map((product) => (
                    <div
                      key={product}
                      onClick={() => handleEnrollCheckboxChange(product)}
                      className={`flex items-center gap-2.5 px-3.5 py-3 border rounded-xl text-sm cursor-pointer font-medium select-none transition-all ${enrollData.selectedProducts.includes(product)
                        ? 'border-[#f07b51] bg-[#fff6f2]/80 text-[#f07b51]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                    >
                      <div
                        className={`w-4 h-4 border rounded flex items-center justify-center transition-colors flex-shrink-0 ${enrollData.selectedProducts.includes(product)
                          ? 'bg-[#f07b51] border-[#f07b51]'
                          : 'border-slate-300 bg-white'
                          }`}
                      >
                        {enrollData.selectedProducts.includes(product) && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="leading-tight">{product}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-[#f07b51] hover:bg-[#e66a3f] disabled:bg-[#f8b499] text-white py-3.5 rounded-xl font-bold transition-all cursor-pointer text-sm shadow-md hover:shadow-lg disabled:cursor-not-allowed"
                >
                  {isSending ? 'Submitting Request...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Brochure Modal */}
      {showBrochureModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 text-left">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setShowBrochureModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition cursor-pointer"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold mb-2">
              Download Brochure
            </h3>

            <p className="text-gray-600 mb-6">
              Fill in your details to download the brochure.
            </p>

            <form
              onSubmit={handleBrochureSubmit}
              className="space-y-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={brochureData.name}
                onChange={handleBrochureChange}
                className="w-full border rounded-lg px-4 py-3"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={brochureData.phone}
                onChange={handleBrochureChange}
                className="w-full border rounded-lg px-4 py-3"
              />

              <button
                type="submit"
                className="w-full bg-[#f07b51] text-white py-3 rounded-lg font-semibold hover:bg-[#e66a3f]"
              >
                Submit & Download
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Success Alert Popup */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-sm text-center relative"
            style={{ animation: 'modalIn 0.3s ease-out forwards' }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
                <CheckCircle className="text-emerald-500" size={36} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Request Submitted!</h3>
            <p className="text-gray-500 text-sm mb-6">
              Thank you for requesting a quote. Our team will get back to you with pricing and available dates shortly.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-[#f07b51] text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-[#e66a3f] transition cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes modalIn {
          0% { opacity: 0; transform: scale(0.92) translateY(20px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </>
  );
};

export default CourseCTA;
