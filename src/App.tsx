import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

import Ignite from './pages/Ignite';
import Resources from './pages/Resources';
import ScrollToTop from './components/ScrollToTop';
import Gallery from './pages/Gallery';
import Empower from './pages/Empower';
import Elevate from './pages/Elevate';

import AdvanceExcelCourse from './coursespage/AdvanceExcelCourse';
import ChatGPTForExcelCourse from './coursespage/ChatGPTForExcelCourse';
import CopilotForExcelCourse from './coursespage/CopilotForExcelCourse';
import ClaudeAIForExcelCourse from './coursespage/ClaudeAIForExcelCourse';
import ClaudeAcceleratedPowerBICourse from './coursespage/ClaudeAcceleratedPowerBICourse';
import PowerBIAdvancedCourse from './coursespage/PowerBIAdvancedCourse';
import ExcelEssentialsCourse from './coursespage/ExcelEssentialsCourse';
import PowerBIBasicCourse from './coursespage/PowerBIBasicCourse';
import PowerBIIntermediateCourse from './coursespage/PowerBIIntermediateCourse';
import AIToolsMicrosoftOfficeCourse from './coursespage/AIToolsMicrosoftOfficeCourse';
import PowerPointPresentingImpactCourse from './coursespage/PowerPointPresentingImpactCourse';
import OutlookTeamsCollaborationCourse from './coursespage/OutlookTeamsCollaborationCourse';
import MSWordEssentialsCourse from './coursespage/MSWordEssentialsCourse';
import MicrosoftOfficeAIToolsCourse from './coursespage/MicrosoftOfficeAIToolsCourse';
import PowerBIDashboardsMadeEasyUsingClaudeCourse from './coursespage/PowerBIDashboardsMadeEasyUsingClaudeCourse';

// Elevate Course Pages
import NewManagerProgramCourse from './coursespage/NewManagerProgramCourse';
import WomenLeadershipProgramCourse from './coursespage/WomenLeadershipProgramCourse';
import InnovationCreativeThinkingCourse from './coursespage/InnovationCreativeThinkingCourse';
import ExecutivePresenceCourse from './coursespage/ExecutivePresenceCourse';
import BusinessEtiquetteCourse from './coursespage/BusinessEtiquetteCourse';
import OrganizationalTalentDevelopmentCourse from './coursespage/OrganizationalTalentDevelopmentCourse';
import CommunicationExcellenceCourse from './coursespage/CommunicationExcellenceCourse';
import DiversityEquityInclusionCourse from './coursespage/DiversityEquityInclusionCourse';
import EmotionalIntelligenceCourse from './coursespage/EmotionalIntelligenceCourse';
import TeamBuildingCollaborationCourse from './coursespage/TeamBuildingCollaborationCourse';

// Empower Course Pages
import PoshAwarenessEmployeesCourse from './coursespage/PoshAwarenessEmployeesCourse';
import IccIcTrainingCourse from './coursespage/IccIcTrainingCourse';
import LeadershipSensitizationCourse from './coursespage/LeadershipSensitizationCourse';
import WorkplaceConductGenderSensitizationCourse from './coursespage/WorkplaceConductGenderSensitizationCourse';
import CustomLegalWorkshopsCourse from './coursespage/CustomLegalWorkshopsCourse';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ignite" element={<Ignite />} />
        <Route path='/resources' element={<Resources />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/empower' element={<Empower />} />
        <Route path='/elevate' element={<Elevate />} />

        <Route path='/ignite/excel-essentials-course' element={<ExcelEssentialsCourse />} />
        <Route path='/ignite/advance-excel-course' element={<AdvanceExcelCourse />} />
        <Route path='/ignite/chatgpt-for-excel-course' element={<ChatGPTForExcelCourse />} />
        <Route path='/ignite/copilot-for-excel-course' element={<CopilotForExcelCourse />} />
        <Route path='/ignite/claude-ai-for-excel-course' element={<ClaudeAIForExcelCourse />} />
        
        <Route path='/ignite/claude-accelerated-power-bi-course' element={<ClaudeAcceleratedPowerBICourse />} />
        <Route path='/ignite/power-bi-basic-course' element={<PowerBIBasicCourse />} />
        <Route path='/ignite/power-bi-intermediate-course' element={<PowerBIIntermediateCourse />} />
        <Route path='/ignite/power-bi-advanced-course' element={<PowerBIAdvancedCourse />} />
        <Route path='/ignite/ai-tools-microsoft-office-course' element={<AIToolsMicrosoftOfficeCourse />} />
        <Route path='/ignite/powerpoint-presenting-impact-course' element={<PowerPointPresentingImpactCourse />} />
        <Route path='/ignite/outlook-teams-collaboration-course' element={<OutlookTeamsCollaborationCourse />} />
        <Route path='/ignite/ms-word-essentials-course' element={<MSWordEssentialsCourse />} />
        <Route path='/ignite/microsoft-office-ai-tools-course' element={<MicrosoftOfficeAIToolsCourse />} />
        <Route path='/ignite/power-bi-dashboards-made-easy-using-claude-course' element={<PowerBIDashboardsMadeEasyUsingClaudeCourse />} />


        {/* Elevate Course Routes */}
        <Route path='/elevate/new-manager-program-course' element={<NewManagerProgramCourse />} />
        <Route path='/elevate/women-leadership-program-course' element={<WomenLeadershipProgramCourse />} />
        <Route path='/elevate/innovation-creative-thinking-course' element={<InnovationCreativeThinkingCourse />} />
        <Route path='/elevate/executive-presence-course' element={<ExecutivePresenceCourse />} />
        <Route path='/elevate/business-etiquette-course' element={<BusinessEtiquetteCourse />} />
        <Route path='/elevate/organizational-talent-development-course' element={<OrganizationalTalentDevelopmentCourse />} />
        <Route path='/elevate/communication-excellence-course' element={<CommunicationExcellenceCourse />} />
        <Route path='/elevate/diversity-equity-inclusion-course' element={<DiversityEquityInclusionCourse />} />
        <Route path='/elevate/emotional-intelligence-course' element={<EmotionalIntelligenceCourse />} />
        <Route path='/elevate/team-building-collaboration-course' element={<TeamBuildingCollaborationCourse />} />

        {/* Empower Course Routes */}
        <Route path='/empower/posh-awareness-employees-course' element={<PoshAwarenessEmployeesCourse />} />
        <Route path='/empower/icc-ic-training-course' element={<IccIcTrainingCourse />} />
        <Route path='/empower/leadership-sensitization-course' element={<LeadershipSensitizationCourse />} />
        <Route path='/empower/workplace-conduct-gender-sensitization-course' element={<WorkplaceConductGenderSensitizationCourse />} />
        <Route path='/empower/custom-legal-workshops-course' element={<CustomLegalWorkshopsCourse />} />

      </Routes>

      <FloatingWhatsApp />

    </BrowserRouter>
  );
}

export default App;

