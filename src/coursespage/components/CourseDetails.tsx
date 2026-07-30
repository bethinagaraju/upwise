import React, { useState } from 'react';
import { Clock, MonitorSmartphone, Users, X, CheckCircle } from 'lucide-react';

interface CourseDetailsProps {
  subtitle: string;
  duration: string;
  formatLabel?: string;
  formatValue: string;
  audienceLabel?: string;
  audienceValue: string;
  feeButtonText?: string;
}

const getCourseNameFromPath = (path: string): string => {
  const mapping: { [key: string]: string } = {
    '/ignite/excel-essentials-course': 'Excel Essentials',
    '/ignite/advance-excel-course': 'Advanced Excel',
    '/ignite/chatgpt-for-excel-course': 'ChatGPT for Excel',
    '/ignite/copilot-for-excel-course': 'Copilot for Excel',
    '/ignite/claude-ai-for-excel-course': 'Claude AI for Excel',
    '/ignite/claude-accelerated-power-bi-course': 'Using Claude Accelerated with Power BI for Business Professionals',
    '/ignite/power-bi-basic-course': 'Power BI Basic',
    '/ignite/power-bi-intermediate-course': 'Power BI Intermediate',
    '/ignite/power-bi-advanced-course': 'Power BI Advanced',
    '/ignite/ai-tools-microsoft-office-course': 'AI Tools in Microsoft Office',
    '/ignite/powerpoint-presenting-impact-course': 'PowerPoint & Presenting with Impact',
    '/ignite/outlook-teams-collaboration-course': 'Outlook, Teams & Workplace Collaboration',
    '/ignite/ms-word-essentials-course': 'MS Word Essentials',
    '/ignite/microsoft-office-ai-tools-course': 'Microsoft Office + AI Tools',
    '/ignite/power-bi-dashboards-made-easy-using-claude-course': 'Power BI Dashboards Made Easy Using Claude',

    '/elevate/new-manager-program-course': 'New Manager Program',
    '/elevate/women-leadership-program-course': 'Women Leadership Program',
    '/elevate/innovation-creative-thinking-course': 'Innovation & Creative Thinking',
    '/elevate/executive-presence-course': 'Executive Presence',
    '/elevate/business-etiquette-course': 'Business Etiquette',
    '/elevate/organizational-talent-development-course': 'Organizational & Talent Development',
    '/elevate/communication-excellence-course': 'Communication Excellence',
    '/elevate/diversity-equity-inclusion-course': 'Diversity, Equity & Inclusion',
    '/elevate/emotional-intelligence-course': 'Emotional Intelligence',
    '/elevate/team-building-collaboration-course': 'Team Building & Collaboration',

    '/empower/posh-awareness-employees-course': 'POSH Awareness for Employees',
    '/empower/icc-ic-training-course': 'ICC/IC Training',
    '/empower/leadership-sensitization-course': 'Leadership Sensitization',
    '/empower/workplace-conduct-gender-sensitization-course': 'Workplace Conduct & Gender Sensitization',
    '/empower/custom-legal-workshops-course': 'Custom Legal Workshops',
  };
  return mapping[path] || 'the Selected Program';
};

const CourseDetails: React.FC<CourseDetailsProps> = ({
  subtitle,
  duration,
  formatLabel = 'Delivery Format',
  formatValue,
  audienceLabel = 'Target Audience',
  audienceValue,
  feeButtonText = 'Get Quote',
}) => {
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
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

  const resolvedCourseName = getCourseNameFromPath(window.location.pathname);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCheckboxChange = (productName: string) => {
    setFormData(prev => {
      const selectedProducts = prev.selectedProducts.includes(productName)
        ? prev.selectedProducts.filter(item => item !== productName)
        : [...prev.selectedProducts, productName];
      return { ...prev, selectedProducts };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);

    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        orgName: formData.orgName,
        preferredDates: formData.preferredDates,
        attendees: formData.attendees,
        sessionFormat: formData.sessionFormat,
        selectedProducts: formData.selectedProducts,
        courseName: resolvedCourseName
      };

      const res = await fetch('https://upwise-smtp-api.netlify.app/.netlify/functions/requestquote', {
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
      setShowModal(false);
      setShowSuccess(true);
      setFormData({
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

  return (
    <>
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800">Course Details</h2>
            <p className="text-slate-600 mt-3">{subtitle}</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all">
              <Clock className="text-[#f07b51] mb-3" size={28} strokeWidth={1.5} />
              <h3 className="text-slate-800 font-bold text-lg mb-2">Duration</h3>
              <p className="text-slate-600 font-medium">{duration}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all">
              <MonitorSmartphone className="text-[#f07b51] mb-3" size={28} strokeWidth={1.5} />
              <h3 className="text-slate-800 font-bold text-lg mb-2">{formatLabel}</h3>
              <p className="text-slate-600 font-medium">{formatValue}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all">
              <Users className="text-[#f07b51] mb-3" size={28} strokeWidth={1.5} />
              <h3 className="text-slate-800 font-bold text-lg mb-2">{audienceLabel}</h3>
              <p className="text-slate-600 font-medium">{audienceValue}</p>
            </div>

            <div className="bg-[#f07b51] rounded-2xl p-6 text-center flex flex-col justify-center items-center">
              <h3 className="text-white font-bold text-lg mb-4">Get Pricing</h3>
              <button
                onClick={() => setShowModal(true)}
                className="bg-white text-[#f07b51] font-semibold px-5 py-3 rounded-xl hover:bg-slate-100 transition-all w-full cursor-pointer"
              >
                {feeButtonText}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-[95%] max-w-xl max-h-[90vh] overflow-y-auto relative scrollbar-thin"
            style={{ animation: 'modalIn 0.3s ease-out forwards' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition cursor-pointer"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-1 pr-6">
              Request a Quote — {resolvedCourseName}
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Share a few details and we'll get back to you with pricing and available dates.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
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
                    value={formData.firstName}
                    onChange={handleChange}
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
                    value={formData.lastName}
                    onChange={handleChange}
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
                    value={formData.email}
                    onChange={handleChange}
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
                    value={formData.phone}
                    onChange={handleChange}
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
                  value={formData.orgName}
                  onChange={handleChange}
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
                  value={formData.preferredDates}
                  onChange={handleChange}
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
                      onClick={() => setFormData(prev => ({ ...prev, attendees: prev.attendees === option ? '' : option }))}
                      className={`flex items-center gap-2.5 px-3.5 py-3 border rounded-xl text-sm cursor-pointer font-medium select-none transition-all ${formData.attendees === option
                        ? 'border-[#f07b51] bg-[#fff6f2]/80 text-[#f07b51]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                    >
                      <div
                        className={`w-4 h-4 border rounded flex items-center justify-center transition-colors flex-shrink-0 ${formData.attendees === option
                          ? 'bg-[#f07b51] border-[#f07b51]'
                          : 'border-slate-300 bg-white'
                          }`}
                      >
                        {formData.attendees === option && (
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
                      onClick={() => setFormData(prev => ({ ...prev, sessionFormat: prev.sessionFormat === option.label ? '' : option.label }))}
                      className={`flex items-center gap-2.5 px-3.5 py-3 border rounded-xl text-sm cursor-pointer font-medium select-none transition-all ${formData.sessionFormat === option.label
                        ? 'border-[#f07b51] bg-[#fff6f2]/80 text-[#f07b51]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                    >
                      <div
                        className={`w-4 h-4 border rounded flex items-center justify-center transition-colors flex-shrink-0 ${formData.sessionFormat === option.label
                          ? 'bg-[#f07b51] border-[#f07b51]'
                          : 'border-slate-300 bg-white'
                          }`}
                      >
                        {formData.sessionFormat === option.label && (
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

                    'New Manager Program',
                    'Women Leadership Program',
                    'Innovation & Creative Thinking',
                    'Executive Presence',
                    'Business Etiquette',

                    'Organizational & Talent Development',
                    'Communication Excellence',
                    'Diversity, Equity & Inclusion',
                    'Emotional Intelligence',
                    'Team Building & Collaboration',
                    
                    'POSH Awareness for Employees',
                    'ICC/IC Training',
                    'Leadership Sensitization',
                    'Workplace Conduct & Gender Sensitization',
                    'Custom Legal Workshops',
                    'Others'
                  ].map((product) => (
                    <div
                      key={product}
                      onClick={() => handleCheckboxChange(product)}
                      className={`flex items-center gap-2.5 px-3.5 py-3 border rounded-xl text-sm cursor-pointer font-medium select-none transition-all ${formData.selectedProducts.includes(product)
                        ? 'border-[#f07b51] bg-[#fff6f2]/80 text-[#f07b51]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                    >
                      <div
                        className={`w-4 h-4 border rounded flex items-center justify-center transition-colors flex-shrink-0 ${formData.selectedProducts.includes(product)
                          ? 'bg-[#f07b51] border-[#f07b51]'
                          : 'border-slate-300 bg-white'
                          }`}
                      >
                        {formData.selectedProducts.includes(product) && (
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
                  className="w-full bg-[#f07b51] hover:bg-[#e66a3f] disabled:bg-[#f8b499] text-white py-3.5 rounded-xl font-bold transition-all cursor-pointer text-sm shadow-md hover:shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSending ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting Request...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>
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

export default CourseDetails;
