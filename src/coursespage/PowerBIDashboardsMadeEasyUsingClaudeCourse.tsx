import React from "react";
import {
  Phone,
  Mail,
  Users,
  Clock,
  BookOpen,
  Briefcase,
  Target,
  Award,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";
import Exeltrainer from "./components/Exeltrainer";
import CourseCTA from "./components/CourseCTA";
import CourseDetails from "./components/CourseDetails";
import SEO from "../components/SEO";

const powerBiClaudeDashboardsCourseSchema = {
  '@type': 'Course',
  name: 'Power BI Dashboards Made Easy Using Claude Corporate Training',
  description: 'Simplify Power BI dashboard creation with Claude AI: transform complex raw data into clear, interactive visual reports without getting stuck in DAX.',
  url: 'https://upwisetraining.com/ignite/power-bi-dashboards-made-easy-using-claude-course',
  provider: {
    '@type': 'Organization',
    name: 'Upwise Training',
    url: 'https://upwisetraining.com',
    logo: 'https://upwisetraining.com/upwise-logo-removebg-preview.png'
  },
  courseMode: ['Online', 'Onsite'],
  educationalLevel: 'Professional',
  inLanguage: 'en',
  teaches: [
    'Claude AI Prompts for Power BI',
    'DAX Generation with Claude',
    'Power Query Data Cleaning',
    'Executive Dashboard Design',
    'Interactive Visual Storytelling'
  ],
  audience: {
    '@type': 'Audience',
    audienceType: 'Corporate Employees'
  }
};

const powerBiClaudeDashboardsBreadcrumbSchema = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://upwisetraining.com'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Ignite',
      item: 'https://upwisetraining.com/ignite'
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Power BI Dashboards Made Easy Using Claude Course',
      item: 'https://upwisetraining.com/ignite/power-bi-dashboards-made-easy-using-claude-course'
    }
  ]
};

const powerBiClaudeDashboardsSchemas = [powerBiClaudeDashboardsCourseSchema, powerBiClaudeDashboardsBreadcrumbSchema];

const PowerBIDashboardsMadeEasyUsingClaudeCourse = () => {
  const whyMazanet = [
    {
      title: "Expert Faculty",
      desc: "Our trainers are industry experts with 10+ years of experience in Power BI dashboard design, DAX, and AI workflow integration.",
      color: "bg-[#f07b51]",
      icon: <Users size={20} className="text-white" />
    },
    {
      title: "Practical Approach",
      desc: "100% Hands-on training focused on generating DAX, shaping data in Power Query, and building polished dashboards with Claude.",
      color: "bg-[#f07b51]",
      icon: <Briefcase size={20} className="text-white" />
    },
    {
      title: "Flexible Timing",
      desc: "Weekend and weekday batches available to suit the busy schedules of working professionals.",
      color: "bg-[#f07b51]",
      icon: <Clock size={20} className="text-white" />
    },
    {
      title: "Learning Tools",
      desc: "Comprehensive prompt templates, Power BI starter datasets, DAX cheat sheets, and recorded sessions provided.",
      color: "bg-[#f07b51]",
      icon: <BookOpen size={20} className="text-white" />
    },
    {
      title: "Case Study",
      desc: "Work on live corporate case studies to turn messy business data into executive-ready dashboards in record time.",
      color: "bg-[#f07b51]",
      icon: <Target size={20} className="text-white" />
    },
    {
      title: "Certification",
      desc: "Receive an ISO-certified completion certificate that adds significant value to your professional resume.",
      color: "bg-[#f07b51]",
      icon: <Award size={20} className="text-white" />
    }
  ];

  const benefitsTarget = [
    {
      title: "Simplifying DAX",
      desc: "Generate error-free DAX measures, Time Intelligence logic, and KPI calculations effortlessly using Claude prompts.",
      icon: <Briefcase size={20} className="text-white" />
    },
    {
      title: "Automated Data Shaping",
      desc: "Clean raw data, unpivot tables, and build Power Query M code without writing complex scripts manually.",
      icon: <BookOpen size={20} className="text-white" />
    },
    {
      title: "Executive Visual Design",
      desc: "Create polished Power BI visual layouts, interactive slicers, and summary stories with AI guidance.",
      icon: <Target size={20} className="text-white" />
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased overflow-x-hidden">
      <SEO
        title="Power B I Dashboards Made Easy Using Claude Corporate Training & Workshop | UpWise"
        description="Looking for corporate training in Power B I Dashboards Made Easy Using Claude? UpWise offers expert-led Power B I Dashboards Made Easy Using Claude workshops to upskill your team. Master practical skills tailored for the modern corporate workplace."
        keywords="power b i dashboards made easy using claude corporate training, corporate power b i dashboards made easy using claude workshop, power b i dashboards made easy using claude course for employees, team upskilling, upwise training"
        canonicalUrl="https://upwisetraining.com/ignite/power-bi-dashboards-made-easy-using-claude-course"
      />
      {/* === TOP ORANGE BAR & HEADER === */}
      <div className="fixed top-0 left-0 w-full z-50">
        <div className="bg-[#f07b51] text-white py-1.5 px-6 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-medium">
            <p>India's Leading IT Training & Placement Institute</p>
            <div className="flex gap-4 items-center">
              <span className="flex items-center gap-1"><Mail size={12} /> info@mazanet.com</span>
              <span className="flex items-center gap-1"><Phone size={12} /> +91 98765 43210</span>
            </div>
          </div>
        </div>
        <Header />
      </div>

      {/* === HERO SECTION === */}
      <section className="relative bg-gradient-to-r from-[#fff3eb] to-[#ffebd6] py-8 lg:py-24 overflow-hidden pb-6 mt-16 md:mt-24">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 items-center">
          <div className="space-y-4 flex flex-col justify-center items-center">
            <h1 className="text-3xl md:text-6xl font-bold text-[#f24d13] leading-tight text-center">
              Power BI Dashboards Made Easy Using Claude
            </h1>
          </div>
          <div className="hidden md:block relative h-64 lg:h-96">
            <div className="absolute right-0 top-0 w-full h-full bg-slate-200/50 rounded-xl overflow-hidden backdrop-blur-sm border border-white/40 shadow-lg">
              <div className="relative w-full h-full">
                <img
                  id="powerbi-claude-easy-hero-img"
                  src="https://cce.sydney.edu.au/s/images/articles/7-little-known-ways-excel-can-boost-productivity.jpg"
                  alt="Power BI Dashboards Made Easy Using Claude"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white/70" />
                  <span className="text-xs font-semibold text-white/90 bg-black/20 px-3 py-1 rounded-full border border-white/20">
                    Power BI + Claude Training
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === OBJECTIVES === */}
      <section className="py-12 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#f07b51] mb-4">Objectives</h2>
        <p className="text-slate-600 leading-relaxed text-lg">
          This course teaches participants how to use Claude AI to effortlessly transform raw business data into interactive Power BI dashboards, write DAX measures in plain English, automate data shaping in Power Query, and design executive-ready visuals with ease.
        </p>
      </section>

      {/* === COURSE OUTLINE === */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-[#f07b51] text-center mb-12 uppercase tracking-wide">Course Outline</h2>

        <div className="grid md:grid-cols-2 gap-12 text-sm">
          {/* Left Column */}
          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-slate-800 mb-4 bg-slate-100 py-2 px-4 border-l-4 border-[#f07b51]">INTRO TO EASY DASHBOARDING WITH CLAUDE AI</h3>
              <ul className="space-y-2 text-slate-600 px-4">
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Connecting Claude AI to Power BI Workflow Requirements</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Conversational Prompt Frameworks for BI Dashboards</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Data Formatting & Table Preparation Basics</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Enterprise Data Privacy & Safety Guidelines</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-4 bg-slate-100 py-2 px-4 border-l-4 border-[#f07b51]">AUTOMATED POWER QUERY DATA CLEANING</h3>
              <ul className="space-y-2 text-slate-600 px-4">
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Cleaning Messy Raw Exports with Claude Assistance</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Automated M Code Script Generation & Debugging</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Unpivoting & Reshaping Columns for Dashboarding</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Handling Missing Values & Data Type Corrections</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-4 bg-slate-100 py-2 px-4 border-l-4 border-[#f07b51]">EASY DAX MEASURES WITH NATURAL PROMPTS</h3>
              <ul className="space-y-2 text-slate-600 px-4">
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Writing DAX Measures Without Complex Syntax Memorization</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Time Intelligence Calculations (YTD, MoM, YoY Growth)</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Conditional Totals, Percentages & Ratios via Prompts</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Fixing & Troubleshooting Broken DAX Formulas instantly</li>
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-slate-800 mb-4 bg-slate-100 py-2 px-4 border-l-4 border-[#f07b51]">STAR SCHEMA & DATA MODELING MADE EASY</h3>
              <ul className="space-y-2 text-slate-600 px-4">
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Structuring Fact & Dimension Tables with Claude Guidance</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Establishing Relationships & Cross-Filter Directions</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Creating Date Tables & Calendar Hierarchies effortlessly</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Model Performance Optimization Suggestions</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-4 bg-slate-100 py-2 px-4 border-l-4 border-[#f07b51]">AUTOMATED VISUAL LAYOUT & DESIGN</h3>
              <ul className="space-y-2 text-slate-600 px-4">
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> AI Recommendations for Dashboard Visual Hierarchy</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Designing Interactive KPI Cards, Slicers & Tooltips</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Color Palette Selection & Professional Styling</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Executive Storytelling & Narrative Summaries</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-4 bg-slate-100 py-2 px-4 border-l-4 border-[#f07b51]">CORPORATE DASHBOARD PROJECTS</h3>
              <ul className="space-y-2 text-slate-600 px-4">
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> End-to-End Sales, HR & Operations Dashboard Build</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Publishing & Sharing Reports to Power BI Service</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Setting up Scheduled Data Refresh</li>
                <li className="flex gap-2 items-start"><div className="w-1.5 h-1.5 rounded-full bg-[#f07b51] mt-1.5 flex-shrink-0" /> Creating a Personal BI Prompt Library for Work</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CourseDetails
        subtitle="Flexible learning options designed for students and working professionals."
        duration="16 Hours"
        formatLabel="Mode"
        formatValue="Online & Offline"
        audienceLabel="Batch Timings"
        audienceValue="Weekday & Weekend Batches"
      />

      {/* === WHY UPWISE === */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#f07b51]">Why Upwise?</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {whyMazanet.map((item, idx) => (
            <div key={idx} className="flex items-stretch bg-[#fff3eb]/60 rounded-lg overflow-hidden border border-[#f07b51]/20">
              <div className={`${item.color} w-16 flex items-center justify-center flex-shrink-0 relative`}>
                {item.icon}
                <div className={`absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 ${item.color} rotate-45`} />
              </div>
              <div className="p-4 pl-6">
                <h3 className="font-bold text-slate-800 text-base mb-1">{item.title}</h3>
                <p className="text-base text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === BENEFITS TARGET === */}
      <section className="py-20 bg-slate-100 rounded-tl-[100px] mt-10">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">What You Will Gain</h2>
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-12 pt-4">
            {benefitsTarget.map((benefit, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 relative shadow-sm border border-slate-200">
                <div className="absolute -top-6 -left-4 bg-[#f07b51] w-12 h-12 rounded-full border-4 border-slate-100 flex items-center justify-center shadow-sm">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-[#f07b51] text-lg mt-4 mb-2">{benefit.title}</h3>
                <p className="text-base text-slate-600 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Exeltrainer />
      <Testimonials />
      <CourseCTA courseName="Power BI Dashboards Made Easy Using Claude" />
      <Footer />

      {/* Floating WhatsApp Icon */}
      <div className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-green-600 transition-colors z-50 border-2 border-white">
        <FaWhatsapp size={30} className="text-white" />
      </div>
    </div>
  );
};

export default PowerBIDashboardsMadeEasyUsingClaudeCourse;
