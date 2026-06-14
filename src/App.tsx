import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ParticleCanvas from './components/ParticleCanvas';
import HomeView from './components/HomeView';
import EducationView from './components/EducationView';
import ProjectsView from './components/ProjectsView';
import ActivitiesView from './components/ActivitiesView';
import TimelineView from './components/TimelineView';
import QAContactView from './components/QAContactView';
import { TabType } from './types';
import { Menu, Home, GraduationCap, FolderOpen, Users, HelpCircle, History } from 'lucide-react';
import { PROJECTS_LIST, ACTIVITIES_LIST, ME_INTRO } from './data';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeProj, setActiveProj] = useState<'studyo' | 'evenlylog' | 'fittingmodel' | 'induk_activity' | 'sagye_activity' | 'church_activity'>('studyo');

  const getActiveProjHeaderInfo = () => {
    const proj = PROJECTS_LIST.find(p => p.id === activeProj);
    if (proj) {
      return {
        title: proj.title,
        imgUrl: proj.logoUrl
      };
    }
    const act = ACTIVITIES_LIST.find(a => a.id === activeProj);
    if (act) {
      return {
        title: act.title,
        imgUrl: act.logoUrl
      };
    }
    return {
      title: 'KIM TAE HEE',
      imgUrl: ME_INTRO.avatarUrl
    };
  };

  const renderActiveView = () => {
    switch (currentTab) {
      case 'home':
        return <HomeView onNavigate={(tab) => setCurrentTab(tab)} />;
      case 'education':
        return <EducationView onNavigateNext={() => setCurrentTab('projects')} />;
      case 'projects':
        return (
          <ProjectsView
            activeProj={activeProj}
            setActiveProj={setActiveProj}
            onNavigateNext={() => setCurrentTab('activities')}
          />
        );
      case 'activities':
        return <ActivitiesView onNavigateNext={() => setCurrentTab('timeline')} />;
      case 'timeline':
        return <TimelineView onNavigateNext={(tab) => setCurrentTab(tab)} />;
      case 'qa':
      case 'contact':
        return <QAContactView onRestart={() => setCurrentTab('home')} />;
      default:
        return <HomeView onNavigate={(tab) => setCurrentTab(tab)} />;
    }
  };

  const activeHeaderTitle = () => {
    switch (currentTab) {
      case 'home':
        return 'KIM TAE HEE';
      case 'education':
        return 'ACADEMIC ARCHIVE';
      case 'projects':
        return getActiveProjHeaderInfo().title;
      case 'activities':
        return 'EXTRACURRICULAR';
      case 'timeline':
        return 'CAREER TIMELINE';
      case 'qa':
      case 'contact':
        return 'Q&A ROOM';
      default:
        return 'KIM TAE HEE';
    }
  };

  return (
    <div className="min-h-screen bg-[#faf6f0] text-[#2e3230] font-sans selection:bg-[#c8e8d0] selection:text-[#002110] relative overflow-x-hidden md:pl-80 pb-20 md:pb-0">
      {/* 1. Behind Interactive Particle Background Canvas */}
      <ParticleCanvas />

      {/* 2. Responsive Multi-device Sidebar Panel */}
      <Sidebar
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab)}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeProj={activeProj}
      />

      {/* 3. Mobile Header - standard viewport control */}
      <header className="fixed top-0 left-0 right-0 z-30 md:hidden bg-[#faf6f0]/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-[#c4c8bc]/20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-[#4a7c59] p-1.5 hover:bg-[#eae6de]/50 rounded-xl transition-all"
          >
            <Menu size={22} className="stroke-[2.2px]" />
          </button>
          <span className="font-headline text-lg font-bold tracking-wider text-[#4a7c59]">
            {activeHeaderTitle()}
          </span>
        </div>
        <div className="w-8 h-8 rounded-full overflow-hidden border border-[#c4c8bc]/30">
          <img
            alt="Kim Tae-hee avatar"
            className="w-full h-full object-cover"
            src={currentTab === 'projects' ? getActiveProjHeaderInfo().imgUrl : "https://lh3.googleusercontent.com/aida-public/AB6AXuDBTbT23dDZmY-wE-EXat5D1kLGGSEgFBusrbuoYTHkCZ4TScMaBmbr3wsuyg2jUA9dVB1ZDhLOXrELZbS7UjTvgeT6ktqaBD1LqWw6v1v2MgMOAOCRYRo_8aqieX1CTE-uDGDKc1Aqu-gdA347LsKb5HHgzPAN7JJew4SD4V0duOkeEm-0DpcThQUjGOzlzgkZUcs-JUKFAEQnmWRkFym3PJnpdKWby--ghcEFZ4SCS1ObOWL8I630maVIbxSsTMSPqNLb6GbFcGUo_g"}
            referrerPolicy="no-referrer"
          />
        </div>
      </header>

      {/* 4. Desktop Header Indicator */}
      <header className="hidden md:flex justify-between items-center px-10 py-6 max-w-5xl mx-auto mb-4 border-b border-[#c4c8bc]/10">
        <div>
          <span className="font-headline text-2xl font-bold tracking-widest text-[#4a7c59] uppercase">
            KIM TAE HEE
          </span>
        </div>
        <div className="flex gap-8 items-center text-sm font-semibold text-[#5e5548]/80">
          <button
            onClick={() => setCurrentTab('home')}
            className={`hover:text-[#4a7c59] transition-all cursor-pointer ${currentTab === 'home' ? 'text-[#4a7c59] border-b-2 border-[#4a7c59] pb-0.5' : ''}`}
          >
            처음
          </button>
          <button
            onClick={() => setCurrentTab('timeline')}
            className={`hover:text-[#4a7c59] transition-all cursor-pointer ${currentTab === 'timeline' ? 'text-[#4a7c59] border-b-2 border-[#4a7c59] pb-0.5' : ''}`}
          >
            아카이브
          </button>
          <button
            onClick={() => setCurrentTab('qa')}
            className={`hover:text-[#4a7c59] transition-all cursor-pointer ${currentTab === 'qa' ? 'text-[#4a7c59] border-b-2 border-[#4a7c59] pb-0.5' : ''}`}
          >
            소개 & 질답
          </button>
        </div>
      </header>

      {/* 5. Main Screen Content Component Canvas */}
      <main className="relative pt-20 md:pt-4 pb-12 w-full min-h-[calc(100vh-140px)] flex flex-col justify-center">
        {renderActiveView()}
      </main>

      {/* 6. Bottom Sticky Nav Bar (Mobile Viewport Only) */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#f5f1ea]/95 backdrop-blur-md flex justify-around items-center py-2.5 border-t border-[#c4c8bc]/20 md:hidden shadow-lg pb-safe">
        {[
          { type: 'home', label: '소개', icon: Home },
          { type: 'education', label: '학력', icon: GraduationCap },
          { type: 'projects', label: '과정', icon: FolderOpen },
          { type: 'activities', label: '활동', icon: Users },
          { type: 'timeline', label: '연대기', icon: History },
          { type: 'qa', label: '질문', icon: HelpCircle },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.type || (item.type === 'qa' && currentTab === 'contact');
          return (
            <button
              key={item.type}
              onClick={() => setCurrentTab(item.type as TabType)}
              className={`flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer
                ${isActive ? 'text-[#4a7c59] font-bold scale-105' : 'text-[#74796e]/70 hover:text-[#4a7c59]'}
              `}
            >
              <Icon size={18} className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'} />
              <span className="text-[10px] font-sans font-bold">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
