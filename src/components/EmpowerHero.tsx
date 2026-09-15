



// // // import React from "react";
// // // import { Flame } from "lucide-react";

// // // // Array of logo SVG components
// // // const logos = [
// // //   {
// // //     name: "Microsoft",
// // //     className: "animate-float1 left-1/4 top-1/4 sm:left-12 sm:top-14",
// // //     svg: (
// // //       <svg width="50" height="50" viewBox="0 0 48 48">
// // //         <g>
// // //           <rect fill="#F25022" x="1" y="1" width="22" height="22" />
// // //           <rect fill="#7FBA00" x="25" y="1" width="22" height="22" />
// // //           <rect fill="#00A4EF" x="1" y="25" width="22" height="22" />
// // //           <rect fill="#FFB900" x="25" y="25" width="22" height="22" />
// // //         </g>
// // //       </svg>
// // //     ),
// // //   },
// // //   {
// // //     name: "Excel",
// // //     className: "animate-float2 right-1/4 top-1/2 sm:right-16 sm:top-24",
// // //     svg: (
// // //       <svg width="54" height="54" viewBox="0 0 48 48">
// // //         <rect width="48" height="48" rx="8" fill="#217346" />
// // //         <text x="24" y="32" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="22" fill="#fff">X</text>
// // //       </svg>
// // //     ),
// // //   },
// // //   {
// // //     name: "Power BI",
// // //     className: "animate-float3 left-1/4 bottom-1/4 sm:left-24 sm:bottom-20",
// // //     svg: (
// // //       <svg width="54" height="54" viewBox="0 0 48 48">
// // //         <rect x="9" y="20" width="6" height="17" rx="3" fill="#F3C205"/>
// // //         <rect x="20" y="11" width="6" height="26" rx="3" fill="#F3C205"/>
// // //         <rect x="31" y="16" width="6" height="21" rx="3" fill="#F3C205"/>
// // //       </svg>
// // //     ),
// // //   },
// // //   {
// // //     name: "Copilot",
// // //     className: "animate-float4 right-1/4 bottom-1/4 sm:right-24 sm:bottom-24",
// // //     svg: (
// // //       <svg width="52" height="52" viewBox="0 0 48 48">
// // //         <g>
// // //           <ellipse cx="16" cy="24" rx="10" ry="12" fill="#A3B3F7"/>
// // //           <ellipse cx="32" cy="24" rx="10" ry="12" fill="#75C4F9"/>
// // //         </g>
// // //       </svg>
// // //     ),
// // //   },
// // // //   {
// // // //     name: "Outlook",
// // // //     className: "animate-float5 left-1/2 top-1/3 sm:left-1/2 sm:top-1/3",
// // // //     svg: (
// // // //       <svg width="46" height="46" viewBox="0 0 48 48">
// // // //         <rect x="10" y="10" width="28" height="28" rx="3" fill="#0072C6" />
// // // //         <rect x="10" y="14" width="28" height="9" rx="1.5" fill="#fff" />
// // // //         <rect x="10" y="29" width="28" height="9" rx="1.5" fill="#00569C" />
// // // //       </svg>
// // // //     ),
// // // //   },
// // //   {
// // //     name: "Teams",
// // //     className: "animate-float4 left-1/3 top-2/3 sm:left-1/3 sm:top-2/3",
// // //     svg: (
// // //       <svg width="54" height="54" viewBox="0 0 48 48">
// // //         <rect x="8" y="12" width="32" height="24" rx="4" fill="#6264A7" />
// // //         <circle cx="14" cy="18" r="4" fill="#D2D2FF" />
// // //         <rect x="20" y="18" width="16" height="12" rx="1.5" fill="#fff" />
// // //       </svg>
// // //     ),
// // //   },
// // //   {
// // //     name: "PowerPoint",
// // //     className: "animate-float3 right-1/4 top-1/2 sm:right-4 sm:top-1/2",
// // //     svg: (
// // //       <svg width="46" height="46" viewBox="0 0 48 48">
// // //         <circle cx="24" cy="24" r="20" fill="#D24726" />
// // //         <rect x="13" y="19" width="22" height="9" rx="2" fill="#fff" />
// // //         <rect x="13" y="19" width="8" height="9" rx="2" fill="#D24726" opacity="0.6"/>
// // //       </svg>
// // //     ),
// // //   },
// // // ];

// // // const EmpowerHero: React.FC = () => {
// // //   return (
// // //     <section
// // //       style={{
// // //         background: "radial-gradient(circle at center, #ffffffff, #f8976334)",
// // //       }}
// // //       className="relative h-screen overflow-hidden p-6 sm:p-24"
// // //     >
// // //       {/* Animated Background Logos */}
// // //       <div className="absolute inset-0 z-0 pointer-events-none">
// // //         {logos.map((item, i) => (
// // //           <span
// // //             key={i}
// // //             className={`absolute opacity-25 sm:opacity-40 blur-xs transition-transform duration-500 ${item.className}`}
// // //             style={{ zIndex: 1 }}
// // //             aria-hidden="true"
// // //           >
// // //             {item.svg}
// // //           </span>
// // //         ))}
// // //       </div>
// // //       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <div className="text-center">
// // //           <div className="flex justify-center mb-6">
// // //             <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full flex items-center space-x-3 sm:space-x-5">
// // //               <Flame className="w-8 h-8 sm:w-12 sm:h-12" />
// // //               <span className="text-2xl sm:text-5xl font-bold">IGNITE</span>
// // //             </div>
// // //           </div>

// // //           <br/>

// // //           <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
// // //           <span className="inline-block animate-slideInLeft text-[#f89763]">Master</span>{' '}
// // //           <span className="inline-block animate-slideInRight text-[#f89763]">Microsoft</span>{' '}
// // //           <span className="inline-block animate-slideInUp text-[#f89763]">Office,</span><br />
// // //             
// // //             <span className="inline-block animate-fadeInScale bg-gradient-to-r from-[#f89763] to-[#f89763] bg-clip-text text-transparent">
// // //               AI & Power BI
// // //             </span>
// // //           </h1>
// // //           <p className="text-lg md:text-2xl font-bold text-[#4a4a4a] mb-8 max-w-4xl mx-auto animate-typewriter">
// // //             For the Future-Ready Workplace
// // //           </p>
// // //           <p className="text-md sm:text-lg text-[#4a4a4a] mb-10 animate-fadeInUp delay-1000">
// // //             By <strong className="text-[#f89763] font-bold animate-pulse">Ritu Arora</strong> – <span className="text-[#4a4a4a]">Microsoft Specialist | AI Trainer | Corporate Productivity Coach</span>
// // //           </p>
// // //           <div className="flex flex-col sm:flex-row gap-4 justify-center">
// // //             <button className="bg-orange-500 border-2 border-orange-500 text-white hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold transition-all">
// // //               Book Corporate Batch
// // //             </button>
// // //             <button className="bg-orange-500 border-2 border-orange-500 text-white hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold transition-all">
// // //               Download Brochure
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //       {/* Custom animations */}
// // //       <style>
// // //         {`
// // //           @keyframes float1 { 0% { transform: translateY(0);} 50% {transform: translateY(-30px);} 100%{ transform: translateY(0);} }
// // //           @keyframes float2 { 0% { transform: translateX(0);} 50% {transform: translateX(-25px);} 100%{ transform: translateX(0);} }
// // //           @keyframes float3 { 0% { transform: scale(1);} 50% {transform: scale(1.08);} 100%{ transform: scale(1);} }
// // //           @keyframes float4 { 0% { transform: translateY(0);} 50% {transform: translateY(18px);} 100%{ transform: translateY(0);} }
// // //           @keyframes float5 { 0% { opacity: 0.15;} 50% {opacity: 0.3;} 100%{ opacity: 0.15;} }
// // //           .animate-float1 { animation: float1 6s ease-in-out infinite; }
// // //           .animate-float2 { animation: float2 7s ease-in-out infinite; }
// // //           .animate-float3 { animation: float3 5s ease-in-out infinite; }
// // //           .animate-float4 { animation: float4 8s ease-in-out infinite; }
// // //           .animate-float5 { animation: float5 4s ease-in-out infinite; }

// // //           /* Text Animations */
// // //           @keyframes slideInLeft {
// // //             0% { transform: translateX(-100px); opacity: 0; }
// // //             100% { transform: translateX(0); opacity: 1; }
// // //           }
// // //           @keyframes slideInRight {
// // //             0% { transform: translateX(100px); opacity: 0; }
// // //             100% { transform: translateX(0); opacity: 1; }
// // //           }
// // //           @keyframes slideInUp {
// // //             0% { transform: translateY(50px); opacity: 0; }
// // //             100% { transform: translateY(0); opacity: 1; }
// // //           }
// // //           @keyframes fadeInScale {
// // //             0% { transform: scale(0.8); opacity: 0; }
// // //             100% { transform: scale(1); opacity: 1; }
// // //           }
// // //           @keyframes typewriter { 
// // //             from { width: 0; }
// // //             to { width: 100%; }
// // //           }
// // //           .animate-typewriter {
// // //             overflow: hidden;
// // //             white-space: nowrap;
// // //             margin: 0 auto;
// // //             animation: typewriter 2s ease-out 1.2s forwards;
// // //           }
// // //           @keyframes fadeInUp {
// // //             0% { transform: translateY(30px); opacity: 0; }
// // //             100% { transform: translateY(0); opacity: 1; }
// // //           }

// // //           .animate-slideInLeft { animation: slideInLeft 1s ease-out forwards; }
// // //           .animate-slideInRight { animation: slideInRight 1s ease-out 0.3s forwards; }
// // //           .animate-slideInUp { animation: slideInUp 1s ease-out 0.6s forwards; }
// // //           .animate-fadeInScale { animation: fadeInScale 1.2s ease-out 0.9s forwards; }
// // //           .delay-1000 { animation-delay: 1.5s; }
// // //         `}
// // //       </style>
// // //     </section>
// // //   );
// // // };

// // // export default EmpowerHero;




// // import React from "react";
// // import { Scale } from "lucide-react"; // Replaced Flame with Scale for a legal theme

// // // Array of new logo SVG components relevant to the content
// // const logos = [
// //   {
// //     name: "Justice",
// //     className: "animate-float1 left-1/4 top-1/4 sm:left-12 sm:top-14",
// //     svg: (
// //       <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
// //         <path d="M16 16h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3"></path>
// //         <path d="M8 16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"></path>
// //         <path d="M12 2v10"></path>
// //         <path d="M6 6h12"></path>
// //         <path d="M12 12l-4 4"></path>
// //         <path d="M12 12l4 4"></path>
// //       </svg>
// //     ),
// //   },
// //   {
// //     name: "Safety Shield",
// //     className: "animate-float2 right-1/4 top-1/2 sm:right-16 sm:top-24",
// //     svg: (
// //       <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
// //         <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
// //         <path d="m9 12 2 2 4-4"></path>
// //       </svg>
// //     ),
// //   },
// //   {
// //     name: "Inclusivity",
// //     className: "animate-float3 left-1/4 bottom-1/4 sm:left-24 sm:bottom-20",
// //     svg: (
// //       <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
// //         <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
// //         <circle cx="9" cy="7" r="4"></circle>
// //         <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
// //         <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
// //       </svg>
// //     ),
// //   },
// //   {
// //     name: "Compliance Document",
// //     className: "animate-float4 right-1/4 bottom-1/4 sm:right-24 sm:bottom-24",
// //     svg: (
// //        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
// //         <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
// //         <polyline points="14 2 14 8 20 8"></polyline>
// //         <line x1="16" y1="13" x2="8" y2="13"></line>
// //         <line x1="16" y1="17" x2="8" y2="17"></line>
// //         <polyline points="10 9 9 9 8 9"></polyline>
// //       </svg>
// //     ),
// //   },
// //   {
// //     name: "Gavel",
// //     className: "animate-float4 left-1/3 top-2/3 sm:left-1/3 sm:top-2/3",
// //     svg: (
// //       <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
// //         <path d="m14 13-7.5 7.5"></path>
// //         <path d="m18 17 2 2"></path>
// //         <path d="m17 12 2-2"></path>
// //         <path d="m2 22 5.5-1.5"></path>
// //         <path d="m13.5 14.5 6-6"></path>
// //         <path d="m8 8 6-6"></path>
// //         <path d="m9 7 4-4"></path>
// //         <path d="m16 15 4-4"></path>
// //       </svg>
// //     ),
// //   },
// //   {
// //     name: "Handshake",
// //     className: "animate-float3 right-1/4 top-1/2 sm:right-4 sm:top-1/2",
// //     svg: (
// //        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
// //         <path d="m3 11 1.9-5.8a1 1 0 0 1 .9-.6h6.8a1 1 0 0 1 .9.6L15 11"></path>
// //         <path d="m12 11-1-9"></path><path d="m8 11 1-9"></path>
// //         <path d="M14 22V11h5l2 11H3"></path>
// //         <path d="M14 11h-4"></path>
// //       </svg>
// //     ),
// //   },
// // ];

// // const EmpowerHero: React.FC = () => {
// //   return (
// //     <section
// //       style={{
// //         background: "radial-gradient(circle at center, #f5f7fa, #c3cfe2)",
// //       }}
// //       className="relative h-screen overflow-hidden p-6 sm:p-24"
// //     >
// //       {/* Animated Background Logos */}
// //       <div className="absolute inset-0 z-0 pointer-events-none">
// //         {logos.map((item, i) => (
// //           <span
// //             key={i}
// //             className={`absolute text-slate-400 opacity-20 sm:opacity-30 blur-xs transition-transform duration-500 ${item.className}`}
// //             style={{ zIndex: 1 }}
// //             aria-hidden="true"
// //           >
// //             {item.svg}
// //           </span>
// //         ))}
// //       </div>
// //       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="text-center">
// //           <div className="flex justify-center mb-6">
// //             <div className="bg-gradient-to-r from-slate-700 to-blue-900 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full flex items-center space-x-3 sm:space-x-5">
// //               <Scale className="w-8 h-8 sm:w-12 sm:h-12" />
// //               <span className="text-2xl sm:text-5xl font-bold tracking-wider">EMPOWER</span>
// //             </div>
// //           </div>

// //           <br/>

// //           <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-6 leading-tight">
// //             <span className="inline-block animate-slideInLeft text-blue-800">Workplace Safety.</span>{' '}
// //             <span className="inline-block animate-slideInRight text-blue-800">Legal Awareness.</span><br />
// //             <span className="inline-block animate-fadeInScale bg-gradient-to-r from-slate-700 to-blue-900 bg-clip-text text-transparent">
// //               Inclusive Culture.
// //             </span>
// //           </h1>
// //           <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-4xl mx-auto animate-fadeInUp">
// //             Upwise’s flagship program on POSH compliance, gender sensitization, and workplace conduct, led by legal expert and educator Sanya Talwar.
// //           </p>
// //           <p className="text-md sm:text-lg text-slate-700 mb-10 animate-fadeInUp delay-1000">
// //             By <strong className="text-blue-800 font-bold animate-pulse">Sanya Talwar</strong> – <span className="text-slate-600">Supreme Court Lawyer | Gender Rights Advocate | POSH Enabler</span>
// //           </p>
// //           <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //             <button className="bg-blue-800 border-2 border-blue-800 text-white hover:bg-blue-900 px-8 py-4 rounded-lg font-semibold transition-all">
// //               Book a Session
// //             </button>
// //             <button className="bg-transparent border-2 border-slate-700 text-slate-800 hover:bg-slate-700 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all">
// //               Request a Proposal
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //       {/* Custom animations */}
// //       <style>
// //         {`
// //           @keyframes float1 { 0% { transform: translateY(0);} 50% {transform: translateY(-30px);} 100%{ transform: translateY(0);} }
// //           @keyframes float2 { 0% { transform: translateX(0);} 50% {transform: translateX(-25px);} 100%{ transform: translateX(0);} }
// //           @keyframes float3 { 0% { transform: scale(1);} 50% {transform: scale(1.08);} 100%{ transform: scale(1);} }
// //           @keyframes float4 { 0% { transform: translateY(0);} 50% {transform: translateY(18px);} 100%{ transform: translateY(0);} }
// //           @keyframes float5 { 0% { opacity: 0.15;} 50% {opacity: 0.3;} 100%{ opacity: 0.15;} }
// //           .animate-float1 { animation: float1 6s ease-in-out infinite; }
// //           .animate-float2 { animation: float2 7s ease-in-out infinite; }
// //           .animate-float3 { animation: float3 5s ease-in-out infinite; }
// //           .animate-float4 { animation: float4 8s ease-in-out infinite; }
// //           .animate-float5 { animation: float5 4s ease-in-out infinite; }

// //           /* Text Animations */
// //           @keyframes slideInLeft {
// //             0% { transform: translateX(-100px); opacity: 0; }
// //             100% { transform: translateX(0); opacity: 1; }
// //           }
// //           @keyframes slideInRight {
// //             0% { transform: translateX(100px); opacity: 0; }
// //             100% { transform: translateX(0); opacity: 1; }
// //           }
// //           @keyframes slideInUp {
// //             0% { transform: translateY(50px); opacity: 0; }
// //             100% { transform: translateY(0); opacity: 1; }
// //           }
// //           @keyframes fadeInScale {
// //             0% { transform: scale(0.8); opacity: 0; }
// //             100% { transform: scale(1); opacity: 1; }
// //           }
// //           @keyframes fadeInUp {
// //             0% { transform: translateY(30px); opacity: 0; }
// //             100% { transform: translateY(0); opacity: 1; }
// //           }

// //           .animate-slideInLeft { animation: slideInLeft 1s ease-out forwards; }
// //           .animate-slideInRight { animation: slideInRight 1s ease-out 0.3s forwards; }
// //           .animate-slideInUp { animation: slideInUp 1s ease-out 0.6s forwards; }
// //           .animate-fadeInScale { animation: fadeInScale 1.2s ease-out 0.6s forwards; }
// //           .animate-fadeInUp { animation: fadeInUp 1s ease-out 0.9s forwards; opacity: 0; animation-fill-mode: forwards; }
// //           .delay-1000 { animation-delay: 1.2s; }
// //         `}
// //       </style>
// //     </section>
// //   );
// // };

// // export default EmpowerHero;


// import React from "react";
// import { Scale } from "lucide-react"; // Using Scale icon, more fitting than Flame

// // Array of new logo SVG components relevant to the content
// const logos = [
//   {
//     name: "Justice",
//     className: "animate-float1 left-1/4 top-1/4 sm:left-12 sm:top-14",
//     svg: (
//       <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M16 16h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3"></path>
//         <path d="M8 16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"></path>
//         <path d="M12 2v10"></path>
//         <path d="M6 6h12"></path>
//         <path d="M12 12l-4 4"></path>
//         <path d="M12 12l4 4"></path>
//       </svg>
//     ),
//   },
//   {
//     name: "Safety Shield",
//     className: "animate-float2 right-1/4 top-1/2 sm:right-16 sm:top-24",
//     svg: (
//       <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
//         <path d="m9 12 2 2 4-4"></path>
//       </svg>
//     ),
//   },
//   {
//     name: "Inclusivity",
//     className: "animate-float3 left-1/4 bottom-1/4 sm:left-24 sm:bottom-20",
//     svg: (
//       <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
//         <circle cx="9" cy="7" r="4"></circle>
//         <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
//         <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//       </svg>
//     ),
//   },
//   {
//     name: "Compliance Document",
//     className: "animate-float4 right-1/4 bottom-1/4 sm:right-24 sm:bottom-24",
//     svg: (
//        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//         <polyline points="14 2 14 8 20 8"></polyline>
//         <line x1="16" y1="13" x2="8" y2="13"></line>
//         <line x1="16" y1="17" x2="8" y2="17"></line>
//         <polyline points="10 9 9 9 8 9"></polyline>
//       </svg>
//     ),
//   },
//   {
//     name: "Gavel",
//     className: "animate-float4 left-1/3 top-2/3 sm:left-1/3 sm:top-2/3",
//     svg: (
//       <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//         <path d="m14 13-7.5 7.5"></path>
//         <path d="m18 17 2 2"></path>
//         <path d="m17 12 2-2"></path>
//         <path d="m2 22 5.5-1.5"></path>
//         <path d="m13.5 14.5 6-6"></path>
//         <path d="m8 8 6-6"></path>
//         <path d="m9 7 4-4"></path>
//         <path d="m16 15 4-4"></path>
//       </svg>
//     ),
//   },
//   {
//     name: "Handshake",
//     className: "animate-float3 right-1/4 top-1/2 sm:right-4 sm:top-1/2",
//     svg: (
//        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//         <path d="m3 11 1.9-5.8a1 1 0 0 1 .9-.6h6.8a1 1 0 0 1 .9.6L15 11"></path>
//         <path d="m12 11-1-9"></path><path d="m8 11 1-9"></path>
//         <path d="M14 22V11h5l2 11H3"></path>
//         <path d="M14 11h-4"></path>
//       </svg>
//     ),
//   },
// ];


// const EmpowerHero: React.FC = () => {
//   return (
//     <section
//       style={{
//         background: "radial-gradient(circle at center, #ffffffff, #f8976334)",
//       }}
//       className="relative h-screen overflow-hidden p-6 sm:p-24"
//     >
//       {/* Animated Background Logos */}
//       <div className="absolute inset-0 z-0 pointer-events-none">
//         {logos.map((item, i) => (
//           <span
//             key={i}
//             className={`absolute text-[#f89763] opacity-25 sm:opacity-40 blur-xs transition-transform duration-500 ${item.className}`}
//             style={{ zIndex: 1 }}
//             aria-hidden="true"
//           >
//             {item.svg}
//           </span>
//         ))}
//       </div>
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center">
//           <div className="flex justify-center mb-6">
//             <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full flex items-center space-x-3 sm:space-x-5">
//               <Scale className="w-8 h-8 sm:w-12 sm:h-12" />
//               <span className="text-2xl sm:text-5xl font-bold tracking-wider">EMPOWER</span>
//             </div>
//           </div>

//           <br/>

//           <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
//             <span className="inline-block animate-slideInLeft text-[#f89763]">Workplace Safety.</span>{' '}
//             <span className="inline-block animate-slideInRight text-[#f89763]">Legal Awareness.</span><br />
//             <span className="inline-block animate-fadeInScale bg-gradient-to-r from-[#f89763] to-[#f89763] bg-clip-text text-transparent">
//               Inclusive Culture.
//             </span>
//           </h1>
//           <p className="text-lg md:text-xl text-[#4a4a4a] mb-8 max-w-4xl mx-auto animate-fadeInUp">
//             Upwise’s flagship program on POSH compliance, gender sensitization, and workplace conduct, led by legal expert and educator Sanya Talwar.
//           </p>
//           <p className="text-md sm:text-lg text-[#4a4a4a] mb-10 animate-fadeInUp delay-1000">
//             By <strong className="text-[#f89763] font-bold animate-pulse">Sanya Talwar</strong> – <span className="text-[#4a4a4a]">Supreme Court Lawyer | Gender Rights Advocate | POSH Enabler</span>
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button className="bg-orange-500 border-2 border-orange-500 text-white hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold transition-all">
//               Book a Session
//             </button>
//             <button className="bg-orange-500 border-2 border-orange-500 text-white hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold transition-all">
//               Request a Proposal
//             </button>
//           </div>
//         </div>
//       </div>
//       {/* Custom animations */}
//       <style>
//         {`
//           @keyframes float1 { 0% { transform: translateY(0);} 50% {transform: translateY(-30px);} 100%{ transform: translateY(0);} }
//           @keyframes float2 { 0% { transform: translateX(0);} 50% {transform: translateX(-25px);} 100%{ transform: translateX(0);} }
//           @keyframes float3 { 0% { transform: scale(1);} 50% {transform: scale(1.08);} 100%{ transform: scale(1);} }
//           @keyframes float4 { 0% { transform: translateY(0);} 50% {transform: translateY(18px);} 100%{ transform: translateY(0);} }
//           @keyframes float5 { 0% { opacity: 0.15;} 50% {opacity: 0.3;} 100%{ opacity: 0.15;} }
//           .animate-float1 { animation: float1 6s ease-in-out infinite; }
//           .animate-float2 { animation: float2 7s ease-in-out infinite; }
//           .animate-float3 { animation: float3 5s ease-in-out infinite; }
//           .animate-float4 { animation: float4 8s ease-in-out infinite; }
//           .animate-float5 { animation: float5 4s ease-in-out infinite; }

//           /* Text Animations */
//           @keyframes slideInLeft {
//             0% { transform: translateX(-100px); opacity: 0; }
//             100% { transform: translateX(0); opacity: 1; }
//           }
//           @keyframes slideInRight {
//             0% { transform: translateX(100px); opacity: 0; }
//             100% { transform: translateX(0); opacity: 1; }
//           }
//           @keyframes slideInUp {
//             0% { transform: translateY(50px); opacity: 0; }
//             100% { transform: translateY(0); opacity: 1; }
//           }
//           @keyframes fadeInScale {
//             0% { transform: scale(0.8); opacity: 0; }
//             100% { transform: scale(1); opacity: 1; }
//           }
//           @keyframes fadeInUp {
//             0% { transform: translateY(30px); opacity: 0; }
//             100% { transform: translateY(0); opacity: 1; }
//           }

//           .animate-slideInLeft { animation: slideInLeft 1s ease-out forwards; }
//           .animate-slideInRight { animation: slideInRight 1s ease-out 0.3s forwards; }
//           .animate-slideInUp { animation: slideInUp 1s ease-out 0.6s forwards; }
//           .animate-fadeInScale { animation: fadeInScale 1.2s ease-out 0.6s forwards; }
//           .animate-fadeInUp { animation: fadeInUp 1s ease-out 0.9s forwards; opacity: 0; animation-fill-mode: forwards; }
//           .delay-1000 { animation-delay: 1.2s; }
//         `}
//       </style>
//     </section>
//   );
// };

// export default EmpowerHero;











import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "@radix-ui/react-slot"
import { Flame, Scale, Download, X } from "lucide-react"

// Utility to merge Tailwind CSS classes
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}

// Variants for the main hero container
const heroVariants = cva("relative min-h-screen w-full overflow-hidden", {
  variants: {
    layout: {
      default: "flex flex-col items-center justify-center text-center",
      colLeft: "flex flex-col justify-center items-start",
    },
  },
  defaultVariants: {
    layout: "default",
  },
})

// --- Button Component ---
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-orange-500 text-white hover:bg-orange-600",
        outline:
          "border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white",
      },
      size: {
        default: "h-10 px-6 py-3",
        sm: "h-9 px-4 py-2",
        lg: "h-12 px-8 py-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

// --- Text Utility ---
function TextStagger({
  text,
  className,
  as: Component = "span",
}: {
  text: string
  className?: string
  as?: keyof JSX.IntrinsicElements
}) {
  const words = text.split(" ")
  return (
    <Component className={cn("relative", className)}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span className="inline-block whitespace-nowrap align-top">
            {word}
          </span>{" "}
        </React.Fragment>
      ))}
    </Component>
  )
}

// --- Static Wrapper ---
const AnimatedContainer = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => <div className={cn("relative", className)}>{children}</div>



const logos = [
  {
    name: "Justice",
    className: "animate-float1 left-1/4 top-1/4 sm:left-12 sm:top-14",
    svg: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 16h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3"></path>
        <path d="M8 16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"></path>
        <path d="M12 2v10"></path>
        <path d="M6 6h12"></path>
        <path d="M12 12l-4 4"></path>
        <path d="M12 12l4 4"></path>
      </svg>
    ),
  },
  {
    name: "Safety Shield",
    className: "animate-float2 right-1/4 top-1/2 sm:right-16 sm:top-24",
    svg: (
      <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
    ),
  },
  {
    name: "Inclusivity",
    className: "animate-float3 left-1/4 bottom-1/4 sm:left-24 sm:bottom-20",
    svg: (
      <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
  },
  {
    name: "Compliance Document",
    className: "animate-float4 right-1/4 bottom-1/4 sm:right-24 sm:bottom-24",
    svg: (
      <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
      </svg>
    ),
  },
  {
    name: "Gavel",
    className: "animate-float4 left-1/3 top-2/3 sm:left-1/3 sm:top-2/3",
    svg: (
      <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="m14 13-7.5 7.5"></path>
        <path d="m18 17 2 2"></path>
        <path d="m17 12 2-2"></path>
        <path d="m2 22 5.5-1.5"></path>
        <path d="m13.5 14.5 6-6"></path>
        <path d="m8 8 6-6"></path>
        <path d="m9 7 4-4"></path>
        <path d="m16 15 4-4"></path>
      </svg>
    ),
  },
  {
    name: "Handshake",
    className: "animate-float3 right-1/4 top-1/2 sm:right-4 sm:top-1/2",
    svg: (
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 11 1.9-5.8a1 1 0 0 1 .9-.6h6.8a1 1 0 0 1 .9.6L15 11"></path>
        <path d="m12 11-1-9"></path><path d="m8 11 1-9"></path>
        <path d="M14 22V11h5l2 11H3"></path>
        <path d="M14 11h-4"></path>
      </svg>
    ),
  },
];

// --- Final Hero Section ---
import RequestQuoteModal from './RequestQuoteModal';

export default function ElevateHero() {
  const [showBrochureModal, setShowBrochureModal] = React.useState(false);
  const [showQuoteModal, setShowQuoteModal] = React.useState(false);
  const [brochureData, setBrochureData] = React.useState({ name: '', phone: '' });
  const [isSendingBrochure, setIsSendingBrochure] = React.useState(false);
  const [showBrochureSuccess, setShowBrochureSuccess] = React.useState(false);

  const handleBrochureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBrochureData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBrochureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSendingBrochure) return;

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
          courseName: 'Power BI Dashboards Made Easy Using Claude',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to process brochure request');
      }

      setShowBrochureSuccess(true);
      setTimeout(() => setShowBrochureSuccess(false), 5000);

      // Open the target brochure link
      window.open('https://www.upwisetraining.com/brouchers/upwise.pdf', '_blank');

      // Reset state and close modal
      setBrochureData({ name: '', phone: '' });
      setShowBrochureModal(false);
    } catch (error) {
      console.error("Brochure request error:", error);
      alert("Failed to submit request. Please try again.");
    } finally {
      setIsSendingBrochure(false);
    }
  };

  return (
    <section
      className={cn(
        heroVariants({ layout: "default" }),
        "text-zinc-900 px-4 py-10 sm:px-6 sm:py-12 md:px-10 lg:py-24 lg:px-12 min-h-screen"
      )}
      style={{
        background: "radial-gradient(circle at center, #ffffffff, #f8976334)",
      }}
    >
      {/* Floating logos */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {logos.map((item, i) => (
          <span
            key={i}
            className={`absolute opacity-20 sm:opacity-40 transition-transform duration-500 ${item.className}`}
            style={{ zIndex: 1 }}
            aria-hidden="true"
          >
            {item.svg}
          </span>
        ))}
      </div>

      {/* Text Content */}
      <div className="relative z-20 flex flex-col items-center justify-center w-full text-center px-2">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-3 sm:px-6 sm:py-4 rounded-full flex items-center space-x-4">
            {/* <Flame className="w-10 h-10 sm:w-14 sm:h-14" /> */}
            <Scale className="w-8 h-8 sm:w-12 sm:h-12" />
            <span className="text-3xl sm:text-4xl font-bold">EMPOWER</span>
          </div>
        </div>

        <TextStagger
          text="Workplace Safety Legal Awareness"
          className="font-times-new-roman text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#f89763]"
        />

        <div className="pt-2 sm:pt-4">
          <TextStagger
            text="Inclusive Culture"
            className="font-times-new-roman text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#f89763]"
          />
        </div>

        <AnimatedContainer className="mt-4 sm:mt-6">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-[#4a4a4a]">
            A flagship program on POSH and workplace conduct.
          </p>
        </AnimatedContainer>

        <AnimatedContainer className="mt-2 sm:mt-3 lg:mr-10">
          <p className="text-sm sm:text-base md:text-lg text-[#4a4a4a] font-medium leading-snug">
            By{" "}
            <strong className="text-[#f89763] font-bold">Dr.Sanya Talwar</strong> –{" "}
            <span className="text-xs sm:text-sm md:text-base">Supreme Court Lawyer | Gender Rights advocate | POSH Enabler</span>
          </p>
        </AnimatedContainer>

        <AnimatedContainer className="mt-6 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
          <Button variant="default" size="lg" className="w-full sm:w-auto" onClick={() => setShowQuoteModal(true)}>
            Book corporate Batch
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => setShowBrochureModal(true)}
          >
            Download Brochure
          </Button>
        </AnimatedContainer>
      </div>

      {/* Hero Image */}
      <img
        src="/Flux_Dev_prompt_A_young_woman_appearing_below_26_years_old_wit_0-removebg-preview.png"
        onError={(e) => {
          e.currentTarget.src =
            "https://placehold.co/600x800/CCCCCC/FFFFFF?text=Image+Not+Found"
          e.currentTarget.onerror = null
        }}
        alt="Ritu Arora"
        className="absolute bottom-0 right-0 w-[80%] max-h-[25vh] right-[-80px]
        sm:w-2/3 sm:max-h-[35vh]
        md:w-1/2 md:max-h-[45vh]
        lg:w-1/2 lg:max-h-[50vh]
        object-contain object-bottom z-10"
      />

      {/* Brochure Download Form Modal */}
      {showBrochureModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-md relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowBrochureModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <h3 className="text-xl font-bold text-gray-800 mb-1 text-left">Download Brochure</h3>
            <p className="text-sm text-gray-500 mb-6 text-left">
              Fill in your details to download the <span className="font-semibold text-[#f89763]">Empower</span> brochure.
            </p>

            <form onSubmit={handleBrochureSubmit} className="space-y-4 text-left">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={brochureData.name}
                onChange={handleBrochureChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f89763] transition text-sm"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={brochureData.phone}
                onChange={handleBrochureChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f89763] transition text-sm"
              />

              <button
                type="submit"
                disabled={isSendingBrochure}
                className="w-full bg-[#f07b51] text-white py-3 rounded-lg font-semibold hover:bg-[#e66a3f] disabled:bg-[#f8b499] disabled:cursor-not-allowed transition-all text-sm"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm text-center relative animate-in fade-in zoom-in duration-200">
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
              className="bg-[#f07b51] text-white px-8 py-2.5 rounded-lg font-semibold hover:bg-[#e66a3f] transition cursor-pointer text-sm"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes float1 { 0%,100% { transform: translateY(0);} 50% {transform: translateY(-30px);} }
        @keyframes float2 { 0%,100% { transform: translateX(0);} 50% {transform: translateX(-25px);} }
        @keyframes float3 { 0%,100% { transform: scale(1);} 50% {transform: scale(1.08);} }
        @keyframes float4 { 0%,100% { transform: translateY(0);} 50% {transform: translateY(18px);} }
        .animate-float1 { animation: float1 6s ease-in-out infinite; }
        .animate-float2 { animation: float2 7s ease-in-out infinite; }
        .animate-float3 { animation: float3 5s ease-in-out infinite; }
        .animate-float4 { animation: float4 8s ease-in-out infinite; }
      `}</style>
      {/* Request Quote Modal */}
      <RequestQuoteModal isOpen={showQuoteModal} onClose={() => setShowQuoteModal(false)} courseName="Empower" />
    </section>
  )
}