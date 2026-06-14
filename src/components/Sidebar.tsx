import { TabType } from '../types';
import { User, GraduationCap, FolderOpen, Users, HelpCircle, History, Landmark } from 'lucide-react';
import { PROJECTS_LIST, ACTIVITIES_LIST, ME_INTRO } from '../data';

interface SidebarProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  isOpen?: boolean;
  onClose?: () => void;
  activeProj?: 'studyo' | 'evenlylog' | 'fittingmodel' | 'induk_activity' | 'sagye_activity' | 'church_activity';
}

export default function Sidebar({ currentTab, onTabChange, isOpen, onClose, activeProj }: SidebarProps) {
  // 사용자가 업로드한 원본 HTML 자료의 사이드바 이미지 핫링크 연동
  const getSidebarProfile = () => {
    switch (currentTab) {
      case 'home':
        return {
          title: 'Kim Tae Hee Archive',
          subtitle: '뿌리 깊은 성장 중인 포트폴리오',
          imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBTbT23dDZmY-wE-EXat5D1kLGGSEgFBusrbuoYTHkCZ4TScMaBmbr3wsuyg2jUA9dVB1ZDhLOXrELZbS7UjTvgeT6ktqaBD1LqWw6v1v2MgMOAOCRYRo_8aqieX1CTE-uDGDKc1Aqu-gdA347LsKb5HHgzPAN7JJew4SD4V0duOkeEm-0DpcThQUjGOzlzgkZUcs-JUKFAEQnmWRkFym3PJnpdKWby--ghcEFZ4SCS1ObOWL8I630maVIbxSsTMSPqNLb6GbFcGUo_g',
          desc: 'Professional Portfolio'
        };
      case 'education':
        return {
          title: '한림대 미래융합스쿨',
          subtitle: '2026. 3 ~ 재학 중',
          imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP_c4AUdZkjmtJnCzFrhTEk8ix8psPsV2zJfBZKoX9SjaNEWkDOD0XLH-vwFZpBIQWzWW6LLITy8jxR6hILwlSIW09c-ke3bQQbKQOQWhR-FACfOhWefh4Nc0J33bzbx5WlZYT6-NijuavL0rnrG87HZJotl4EhV2EkhzNe5i3_wlbFH0a5K_kV57dQo8w2napoSG_Pv8oH54YYAuLN27w0oy05MbVGi2kMzIzStFXGXdgNdJ1R4rLLvf46c-s_YHJzs-gVor4wPzDmQ',
          desc: '디지털인문예술 전공'
        };
      case 'projects': {
        const proj = PROJECTS_LIST.find((p) => p.id === activeProj);
        if (proj) {
          return {
            title: proj.title,
            subtitle: proj.subtitle,
            imgUrl: proj.logoUrl,
            desc: 'PROJECT ARCHIVE'
          };
        }
        const act = ACTIVITIES_LIST.find((a) => a.id === activeProj);
        if (act) {
          return {
            title: act.title,
            subtitle: act.orgName,
            imgUrl: act.logoUrl,
            desc: 'CAMPUS & SOCIAL'
          };
        }
        return {
          title: 'Kim Tae-hee Project',
          subtitle: 'Study O / EVENLY LOG',
          imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKgxRgkjmim3v2L0Gu4Grww3WFHYWFgyh8IwIxr7pK8vOhUrQYaJZGNxHo2O3o2kOxqPMMpxuwvHuuYFpfhm3knoIvZA4l6_3Pc895lojlvWTbewfe-3NVzIYEHv9dtlMZDJZANlKF2ir9dL9l7A6D0G86Tg1R6Y56TPQ95k57K7RMg3rNe_hYsTBMSNAddF_7GssFnf81fFAHhe6-gGmqnHru4zAIMKe6k7zZi8eG4QP2SoMP1CEWU6Ila7y-a5pa3C8ZrSchU_3C4Q',
          desc: '개발 및 디자인 아카이브'
        };
      }
      case 'activities':
        return {
          title: '학생회 및 대외 활동',
          subtitle: '사계 홍보국 / SNS 담당',
          imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeQpa_KHoZe7qRdOrEGE0t-gXjuZkR6wBex9xwAOs2A6Hy7fIKzaAcATutqcVsJuifaE8SUwdDpwJSpInl4hxw2f8_fek_bOZjSqY2xxeceNGeppQSficI8vKbc7MB2eiAQe7Fi2mRCff3ZzM4UuzNrhBDgAUQrTSZBwzJSmzl6fKE8FZvHx7S8CvUQxSLKhBUPzgar2Xk8q9yqp0hiJXadsr4PondGqEO6x4RtmsPeQHqvHzkQ0nz4mEyx2KG0hHgzH7GP9aPuWifoQ',
          desc: '홍보국원 & SNS 크리에이터'
        };
      case 'timeline':
        return {
          title: 'Career Journey',
          subtitle: '김태희 성장의 발자취',
          imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbAUHNldzy1-bvJbI9N-J2xELflGP0GgtEAHshVVZsLQUWsr29Hh_9zOa1Spv5R97LD_h2vxU_okbNEkZV6Mpv2HQsedlUFL1oV6N7nO48C1zapgSVoRZJnsiCS87ZREOTI-9YidiSOEWN1NTl4MS1URWW-BmlvbP6bnUc8_Z7ePmv75cOSMaNyTvGTkn26xR0d8DW0jqQnzgB-CxYL9gIc8vXX4N5qUJIcml-_IjI1z_BxkQiBWjRvGqAaHx0nEq6Du0soBDI1QRqQw',
          desc: '일대기 한눈에 모아보기'
        };
      case 'qa':
        return {
          title: 'Q & A / Contact',
          subtitle: '20266609@glab.hallym.ac.kr',
          imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn1nPppFl9qs205S5MT89pf9gMSffMzwIJJV5TAkImwUyt2AoeWrl0obJoni1Dt5wH1j9hhq413Zqof7chE9jhLc1PQhNPXAIdEl3uRBNitJoCYzcOan_9deSu8ECK0Xt-ihbFo1V3E2nL7ZZbZ-BgQXjODaCed6QAPiNmqH4uqqXfQy9ry5OLbPVanvHV_yJCvxWMtmXRVE0hD6urGEZ1eLKiDqWkIzwmLoy3SR5AnmRlEKNpqbXT5TMnX0hEPWI0Zb-oiHj6bv6RjA',
          desc: '방문해주셔서 감사합니다'
        };
      default:
        return {
          title: 'Kim Tae Hee Archive',
          subtitle: '뿌리 깊은 성장 중인 포트폴리오',
          imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBTbT23dDZmY-wE-EXat5D1kLGGSEgFBusrbuoYTHkCZ4TScMaBmbr3wsuyg2jUA9dVB1ZDhLOXrELZbS7UjTvgeT6ktqaBD1LqWw6v1v2MgMOAOCRYRo_8aqieX1CTE-uDGDKc1Aqu-gdA347LsKb5HHgzPAN7JJew4SD4V0duOkeEm-0DpcThQUjGOzlzgkZUcs-JUKFAEQnmWRkFym3PJnpdKWby--ghcEFZ4SCS1ObOWL8I630maVIbxSsTMSPqNLb6GbFcGUo_g',
          desc: 'Professional Portfolio'
        };
    }
  };

  const profile = getSidebarProfile();

  const menuItems = [
    { type: 'home', label: '자기소개', icon: User },
    { type: 'education', label: '학력 사항', icon: GraduationCap },
    { type: 'projects', label: '프로젝트', icon: FolderOpen },
    { type: 'activities', label: '학교/대외 활동', icon: Users },
    { type: 'timeline', label: '경력 타임라인', icon: History },
    { type: 'qa', label: 'Q & A / 연락처', icon: HelpCircle },
  ] as const;

  const handleTabClick = (tab: TabType) => {
    onTabChange(tab);
    if (onClose) onClose();
  };

  const sidebarClasses = `
    h-screen w-80 fixed left-0 top-0 bottom-0 bg-[#f0ece4] border-r border-[#c4c8bc]/30 p-5 flex flex-col gap-3 z-40 transition-transform duration-300
    ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
  `;

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30 md:hidden"
        />
      )}

      <aside className={sidebarClasses}>
        {/* Profile Group */}
        <div className="flex items-center gap-4 px-3 py-5 mb-3 border-b border-[#c4c8bc]/20">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/60 bg-white/50 shrink-0 shadow-sm transition-all duration-500">
            <img
              alt={profile.title}
              className="w-full h-full object-cover"
              src={profile.imgUrl}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="overflow-hidden">
            <h1 className="font-headline text-lg font-bold text-[#2e3230] leading-tight truncate">
              {profile.title}
            </h1>
            <p className="text-xs text-[#5e5548] opacity-80 mt-1 truncate">
              {profile.subtitle}
            </p>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 flex flex-col gap-1.5 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.type;
            return (
              <button
                key={item.type}
                onClick={() => handleTabClick(item.type)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-left font-sans text-sm font-medium transition-all duration-200 cursor-pointer
                  ${isActive
                    ? 'bg-[#4a7c59] text-white shadow-sm translate-x-1 font-semibold'
                    : 'text-[#5e5548] hover:bg-[#eae6de] hover:text-[#2e3230]'
                  }
                `}
              >
                <Icon size={18} className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Area */}
        <div className="mt-auto pt-4 border-t border-[#c4c8bc]/20">
          <div className="px-3 py-2 text-center bg-[#eae6de]/30 rounded-xl">
            <p className="text-[10px] uppercase tracking-widest text-[#74796e] font-bold">
              {profile.desc}
            </p>
            <p className="text-[10px] text-[#2e3230]/60 mt-1 font-mono">
              © 2026 Kim Tae-hee 포트폴리오
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
