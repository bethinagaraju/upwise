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

const CourseDetails: React.FC<CourseDetailsProps> = ({
  subtitle,
  duration,
  formatLabel = 'Delivery Format',
  formatValue,
  audienceLabel = 'Target Audience',
  audienceValue,
  feeButtonText = 'Enquire Fee Details',
}) => {
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', course: '' });

  const courseOptions = [
    'Excel Essentials',
    'Advanced Excel',
    'Power BI Basic',
    'Power BI Intermediate',
    'Power BI Advanced',
    'AI Tools in Microsoft Office',
    'PowerPoint & Presenting with Impact',
    'Outlook, Teams & Workplace Collaboration',
    'MS Word Essentials',
    'Microsoft Office + AI Tools',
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Close form modal and show success
    setShowModal(false);
    setShowSuccess(true);
    setFormData({ name: '', phone: '', course: '' });

    // Auto-dismiss success after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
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
              <h3 className="text-white font-bold text-lg mb-4">Course Fee</h3>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md relative"
            style={{ animation: 'modalIn 0.3s ease-out forwards' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition cursor-pointer"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <h3 className="text-xl font-bold text-gray-800 mb-1">Enquire About Fee</h3>
            <p className="text-sm text-gray-500 mb-6">
              Fill in your details and we'll get back to you with the fee information.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f07b51] transition"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f07b51] transition"
              />

              <select
                name="course"
                required
                value={formData.course}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f07b51] transition bg-white text-gray-700 appearance-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
              >
                <option value="" disabled>Select Course</option>
                {courseOptions.map((course) => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>

              <button
                type="submit"
                className="w-full bg-[#f07b51] text-white py-3 rounded-lg font-semibold hover:bg-[#e66a3f] transition cursor-pointer"
              >
                Submit Enquiry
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
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="text-green-500" size={36} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Thank You!</h3>
            <p className="text-gray-500 text-sm mb-6">
              Your enquiry has been submitted successfully. Our team will contact you shortly with the fee details.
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
