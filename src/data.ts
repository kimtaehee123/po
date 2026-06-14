import { EducationData, ProjectData, ActivityData, QAItem } from './types';

export const ME_INTRO = {
  name: '김태희',
  title: '김태희의 포트폴리오',
  subtitle: '저는 인문학적 통찰과 다양한 디자인, 기획 경험을 가진 사람입니다.',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBTbT23dDZmY-wE-EXat5D1kLGGSEgFBusrbuoYTHkCZ4TScMaBmbr3wsuyg2jUA9dVB1ZDhLOXrELZbS7UjTvgeT6ktqaBD1LqWw6v1v2MgMOAOCRYRo_8aqieX1CTE-uDGDKc1Aqu-gdA347LsKb5HHgzPAN7JJew4SD4V0duOkeEm-0DpcThQUjGOzlzgkZUcs-JUKFAEQnmWRkFym3PJnpdKWby--ghcEFZ4SCS1ObOWL8I630maVIbxSsTMSPqNLb6GbFcGUo_g',
  features: [
    {
      title: '인문학적 생각',
      description: '데이터 시각화를 통해 기술 속의 인간다움을 탐구합니다.'
    },
    {
      title: '디자인과 기획',
      description: '사람들이 몰입할 활동을 기획하고 디자인합니다.'
    },
    {
      title: '뿌리 깊은 성장',
      description: '멈추지 않고 앞으로 나아갈 길이 무궁무진한 모습을 보입니다.'
    }
  ]
};

export const EDUCATION_LIST: EducationData[] = [
  {
    id: 'hallym',
    schoolName: '한림대 미래융합스쿨',
    department: '디지털인문예술 전공',
    period: '2026. 3. ~ 재학 중',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP_c4AUdZkjmtJnCzFrhTEk8ix8psPsV2zJfBZKoX9SjaNEWkDOD0XLH-vwFZpBIQWzWW6LLITy8jxR6hILwlSIW09c-ke3bQQbKQOQWhR-FACfOhWefh4Nc0J33bzbx5WlZYT6-NijuavL0rnrG87HZJotl4EhV2EkhzNe5i3_wlbFH0a5K_kV57dQo8w2napoSG_Pv8oH54YYAuLN27w0oy05MbVGi2kMzIzStFXGXdgNdJ1R4rLLvf46c-s_YHJzs-gVor4wPzDmQ',
    questions: [
      '위 링크를 바탕으로 한림대학교 미래융합스쿨과 본인에 대해 소개해주세요.'
    ],
    answers: [
      {
        text: '한림대학교 미래융합스쿨은 미래 사회의 복합적인 문제를 창의적으로 해결하는 융합형 인재 양성을 목표로 하며, 기술과 인문의 경계를 허무는 교육을 제공합니다.',
      },
      {
        text: '저는 여기서 디지털인문예술(Digital Humanities & Arts)을 전공해 인문학적 깊이와 디지털 미디어 기술을 융합하는 법을 심도 있게 배울 예정입니다.',
        badge: '2006. 08. 19 김태희'
      },
      {
        text: '보내주신 링크를 누르시면 더 자세한 내용을 감상하실 수 있습니다.',
        links: [
          {
            title: '한림대 미래융합스쿨 홈페이지',
            url: 'https://future.hallym.ac.kr/future/3542/subview.do',
            icon: 'account_balance'
          },
          {
            title: '한림대 디지털인문예술 전공 홈페이지',
            url: 'https://sites.google.com/glab.hallym.ac.kr/dah-hallym',
            icon: 'palette'
          }
        ]
      }
    ]
  },
  {
    id: 'induk',
    schoolName: '인덕대 스마트경영비서학과',
    department: '스마트경영비서학과',
    period: '2025. 3. ~ 2025. 12.',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWH-ovOwosJ7kuMOBIKEz6Aq6kHqgdbY4YWbHjORx36aWMEBpiS-RO_GNmHAUVFKS12mh4BRSw_bjjPX5Zww9HmuIARZRZMUWBaB-LH0z7QGhV0CPma6MqHjSrQDhuRoBdkGv1hcl26ikNXgdR-tve26oqexUp9OWaMLMpPhyUW4NEYGce_4Q5GqUPoABlIpv8pAoQoujaNjfDb6zqF6kq-bKI-C2vPsovh5uBZrHu0pD5SdTGSnkeuAooq6w0VRz8129dzvWus4p3VA',
    questions: [
      '이전에는 어떤 공부를 했나요? 지금 한림대에 재학하시기 전까지의 과정을 알려주세요!'
    ],
    answers: [
      {
        text: '과거에 인덕대학교 스마트경영비서학과에 재학했었습니다. 당시 다양한 문서 능력과 전반적인 경영의 대한 지식을 배워왔습니다.'
      },
      {
        text: '당시, 신문동아리와 교내 학생회를 통해 사회성과 기획, 디자인의 기초를 다졌습니다. 이후에 더 넓은 디지털 인문학의 세계를 탐구하기 위해 해당 과정을 자퇴하고, 현재는 이 지식을 디지털 실무에 접목하는 데 집중하고 있습니다.'
      },
      {
        text: '또한 더 자세한 내용은 밑에 사이트를 통해 확인 가능합니다!',
        links: [
          {
            title: '인덕대학교 스마트경영비서학과',
            url: 'https://www.induk.ac.kr/SBSM/index.do',
            icon: 'school'
          }
        ]
      }
    ]
  }
];

export const PROJECTS_LIST: ProjectData[] = [
  {
    id: 'studyo',
    title: 'Study O',
    subtitle: 'Study + Audio',
    period: '2026. 4. ~ 2026. 6.',
    logoUrl: ME_INTRO.avatarUrl,
    question: '직접 개발한 앱 StudyO에 대해서 소개 부탁드려요.',
    answer: '음성을 중요시한 학습 앱입니다. 현재 존재하는 다양한 인공지능 학습 기능과 차별을 주기 위해 백색소음, 플래너, 다른 팀원과 공유 등 다양한 기능이 들어있습니다. 이 앱은 \'디지털인문예술입문\' 이라는 강의 중 기말 프로젝트로 진행된 결과인데요, 다른 스터디앱과는 차원이 다른 StudyO를 경험해보세요!',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtvppyEwEP69kfG09vac34_FwcAVKg7EP_jUgiE_Grswn9XXHVNyAIhQy0BMABTFYNIHxAiHz4xa7LG8UWkvssP9l1NObRQowPuNDDNZ1WpAklTh4dcnH9gFt1f40OMCZ6dZDcdkDnXccDQpnl4EsZvABhaNElx4AM3IvcZ0Ph78-aglPaPhmxTEUvqOMn0OfRKp56cQJY-rTy2h55zygvVa1cINQjPx2xzsZdBeiS5C3JodmSz4KSJ0lpw_1TS_e4g8yb_zcRaP-sXw',
    links: [
      { title: '들어가보기', url: 'https://studyo-omega.vercel.app/' }
    ],
    instruction: '제가 개발에 참여한 앱을 실제로 들어가 감상해보세요! 위 사진을 누르면 앱으로 들어가집니다.'
  },
  {
    id: 'evenlylog',
    title: 'EVENLY LOG',
    subtitle: 'EVENLY LOG: 대학생활 기여도 측정 아카이브',
    period: '2026. 5. ~ 2026. 6.',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADkw55Ch-12szTs5kR_l6YFLAy05z6emCtHS0w9zwTkCeYFy2pnzXGR1lIApYG2-4i2HklMHmJRQSoafdR2qdQW9GUw7dP9zTHuWvsii-K7AZJTjodRZa9kM4sNgypThT4GP1IkpfmXltODNGAcddHmRru8KhMhBeL0URW1uYZXmY0y0zj-4ThDR69Exc_-c_zu6MBuVNW8GW3IYlO7fkAJavcNQvrmUAPIR7VCvbopzgdlQo6bnWB_1WY4nGP-typjFQGQIx1VkyZaA',
    question: '직접 개발한 앱 EVENLY LOG에 대해서 소개 부탁드려요.',
    answer: '많은 학생들이 겪는 팀플의 불편함에 대한 해결 앱입니다. 팀플에 기여도를 확인하고 그걸 가지고 점수가 주어집니다. 또한 다른 앱과는 다르게 앱에서 진행한 활동을 가지고 포트폴리오 작성이 가능합니다. 이 앱은 \'Station C 캠프\' 중 창업 관련 앱을 개발하고 직접 디자인에 참여했습니다. 또한 혼자가 아닌 Rise up이라는 팀으로 참여한 활동입니다.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC52urL3HH_MSJ8sv-BABl2suH13aUdiIAWSrAxFqS261gsnDdrE1hXEl1jMeWHFiqn6owsMINg2poQHfFcCaiwL-DJ341CcRrXyPhOpz02ztVq0oFKevOhZcmk-b-8l23WErNLJ4FLRBz47gUmV2TSHMhgSxH-FfRvUSIoSR3SAl35QCAt_VsLvRtGRN1XB7l9hLf_WnT59NJSeuCeFHa66RxrVSejfXZztA86j37OTbQTGI2NClKz1nbvR7JCy4vQ5zf7Hl9-CMHShw',
    links: [
      { title: '들어가보기', url: 'https://phaethon.pythonanywhere.com/' }
    ],
    instruction: '제가 개발에 참여한 앱을 실제로 들어가 감상해보세요! 위 사진을 누르면 앱으로 들어가집니다.'
  },
  {
    id: 'fittingmodel',
    title: '배샵 피팅모델',
    subtitle: '배샵: 잠옷 모델',
    period: '2026. 4. ~ 종료',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvY7aLgAa__VPM0hF_Kl_zZrRF8uVTrTjYM3kUHeWW141UYaKHF98-yHuKKDdu7MiytiiSe2-Sk_EttwOpDhlVGhrRG4hrx0M1GfmP31kUSGepuj2dxXM9FWDrhgf7WYKfFOQXrsEB8y5q8rusYkhoihmvGfHcGRbrSM_2PsXitrQf87_xtSKse1MPrv2_7z0HdOusZcKaP-va5LwOUUut7KbVKbro7A3pXaQrFj79601tDAc-tWcgnqnl3UlZf_C8TqdVpjom3Qek7w',
    question: '전에 피팅모델 경험이 있다고 들었어요. 자세하게 설명해줄 수 있나요?',
    answer: '처음에는 아는 지인의 부탁으로 시작했어요. 단순히 누군가에게는 피팅모델 알바라고 생각이 들겠지만 전 달랐어요. 항상 저는 누군가를 홍보하고 게시물을 만들어 사람들에게 일정을 알리는 역할이라 생각했는데 스스로를 표현한다는 것은 새로운 홍보의 방식이라고 생각이 들었어요.',
    mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN4IjWrZrQ5gFOgPVaJNpatjx7RbTy3Bq7rCx4duDAT1qLIajNJMRUzxL527Kxr-ZsiCPAjiOqPtAc8uuZ77WuORsQF8xi6deqwyWV2G1mCkHvrl7h5vScQIzUy9eOILUCZDjaKBLh6ox4dIp2jR3LN9eJIpLYKp0fMJSvT5gZz4l-nlL0G21MrCxFd0GxxxUAgYjCqTRvKeAK7VYME9OtuqujxANqDMz5uSsfEy0EBu0hpINyshDdAWeaobnvmsZHyBqCwXBbQg4ADw',
    links: [
      { title: '자세히 보기', url: 'https://naver.me/GYDV6sjW', secondary: true }
    ],
    instruction: '위에 링크로 들어가 저의 색다른 경험을 확인해보세요!'
  }
];

export const ACTIVITIES_LIST: ActivityData[] = [
  {
    id: 'induk_activity',
    title: '신문 동아리 및 학생회 기획국',
    orgName: '인덕대 스마트경영비서학과',
    period: '2025. 3. ~ 2025. 12.',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD15jQAcoazX7a6ZY34SsqhrbMtAdp6W61IAqjL3Fz4HHHcrar11_rRMaXi7KthaTdq41zB7w-ce9Hcwlm78pcg3S2aj0nTmYq1JwJHiaqJ6EB4mT7Kl-eufbUcUe-jESkiCZvZlE9QJuVoqtzXk6LrDhwRvLz0I9M0WGeRJTqEz_jV-M9_7o6x3h9IrfK8kqyEo7jqOa7R4SqGq_NyZeowUSAqUq6OQDIubHo8AE0Py4fsZd0JtYKPLwd-XdTR2_r6HWbekMGPYQduYw',
    qas: [
      {
        question: '그럼 인덕대학교에서 진행했던 프로젝트, 활동들을 자세히 알고 싶어요. 아까 신문동아리랑 학생회 경험이 있다고 했는데 그 부분도 알려주세요!',
        answer: '네! 가장 먼저 신문 동아리 소개하겠습니다. 저는 직접 \'풍산\' 기업에 방문하거나 학우들을 상대로 인터뷰를 진행했었습니다. 또한 그 내용을 바탕으로 신문을 작성하고 디자인도 했죠. 그 후 신문 내용을 바탕으로 졸업작품 전시회에 전시를 하기도 했습니다.',
        galleryToggleLabel: '참여한 소식지 갤러리 보기',
        galleryImages: [
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCjEZBlPXhwUI6cGK_n6ONCZfJiX0YekuWNZGlWsg4pY4RtM8Z-OGlqYZa_I84ZKdT4VDo2ufsIQjcG2bAP_ERdmvktXG_FDZeR39fuXZ67HNlnfHET-ZoDovY3wsslgzCNx9lvNgY51A-46GgcCqR27K3KR1IJfBDr9KaPsnMBV0xSaGBveXV-p6GF9-_qvaR-JCShBkqA7_2ip3DSSu7552n_2xlnl2flQ63VAHKtGkBVumbB98VkYqjhczjcb67LJuxE1Fjg1qM',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuA4KL2gbcxWy265AoXBZMx_p_cHXvgXgyJhWJzjFH2Ex5Pg0pe4S61WGUwQMNOZ4mk0p8oYkrTdfxZr_QIkT8Ylg2qqpy3nSJRPBjaZ0akXy4mVZP1hscOu-WmoiIGg9NTuVglxSaSybhTiHEsmAQwj9CXkQ0KrJHiku8YBv8QuWrQOddB8PwFJ3i-PzV9xMtWDhJUJCGiZjsJEQ8Wwcko8cdQs7RFaGNEY1-Bh6M8IF3u8V6YcfwhfzZXbvmip5C6z1yiK2qADnE4',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDuiYxFvbfaA4yuDjbj5vCZx9iBIif5ykPKcM3pawHlbIk0jrZxLTIW792ur9Pi3das6KFliJ2YHJ5BSFFyXVA6pFN4BgIq2UisWaMuYnkYfrTRWkH1ZjYbKARfEoMQIv4uXexFWNxysIav8ubzSsEgZexyoFgzGeKoCdS6GRp-29QBq0_-J2kZ9d7O4AhsTsIV7CMtgOIkLljODLL8vLmpVXB_V_-VEHhpNXf3OdDG12kSUFKilP99hklFaTCjVJ3_tjPRgrXa_Ww',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBZAcRpZ2RhSVtPnOSmUozMVmWG5LR_hZVW96PwXb3mSQJOqwkdAaBTIzWWfg14sN0ipQUT2-MrHaHFc-HKLNnGvd8e_F7mLFzecauuUBK6xorJrR8gaZNWzAzEQicwQiE3kV1YAMavDayLmDISIvIe5sp8XeWkFaKwJJhnyNCjssDAGLyYHJEUlbo9RekA2QI6V7d07YZ8udasy4_SEDhXxs80DB28xGlivfhwdgqPIGGAz3dx9xOof6Lr6a0-usCfw8kydDIoYYc'
        ]
      },
      {
        question: '이번에는 당시 소속 중이던 학생회에 대해 알려주세요.',
        answer: '네, 저는 학과 학생회에서 기획국의 기획국원으로 참여했었습니다. 당시 학과 특성상 행사도 많고 곧 다가올 졸업 작품 전시회 기획 등을 담당했습니다. 큰 행사로는 다른 학교도 참여했던 \'비서의 날 행사\', 3학년 선배님들의 \'졸업작품 전시회\' 등이 있었습니다. 저는 기획, 그리고 졸업작품 전시회에서는 신문 동아리 작품을 전시하고 전시회 방향을 기획, 홍보, 진행을 담당했었습니다. 흔히 말하는 의전은 비서의 날 당시에 담당해봤습니다. 참고로, 졸업작품 전시회를 위한 노래 개사도 참여했었네요.',
        galleryToggleLabel: '졸업전시회 활동 사진 보기',
        galleryImages: [
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBqrodx9gWhz0hjaTZlZxcU1ZU0R21kozvNNIS08RmrJYu9UbUsWNWEcoSUxAuq0zVjlE5lFA-pj_HZ3WcUAFCtfYPVpcYNkH5FMr8zR3j3we9aAkui1efS06pI6rrYq7fxJuQkeRnvGALyEoTvWPaTLoWGlwzz9Mhq-16ja6rEU-_NdfORC28xHmaYv9AAAF-RASsvASi0OYPvpWSXD00l9ajquMmLKKRfXkxAHdOzGiy6fDXrUrPtfy0EsPTRG1TfUW1VoL4g778'
        ]
      }
    ]
  },
  {
    id: 'sagye_activity',
    title: '학생회 \'사계\' 홍보국',
    orgName: '한림대 미래융합스쿨',
    period: '2026. 3. ~ 진행 중',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeQpa_KHoZe7qRdOrEGE0t-gXjuZkR6wBex9xwAOs2A6Hy7fIKzaAcATutqcVsJuifaE8SUwdDpwJSpInl4hxw2f8_fek_bOZjSqY2xxeceNGeppQSficI8vKbc7MB2eiAQe7Fi2mRCff3ZzM4UuzNrhBDgAUQrTSZBwzJSmzl6fKE8FZvHx7S8CvUQxSLKhBUPzgar2Xk8q9yqp0hiJXadsr4PondGqEO6x4RtmsPeQHqvHzkQ0nz4mEyx2KG0hHgzH7GP9aPuWifoQ',
    qas: [
      {
        question: '미래융합스쿨 학생회 \'사계\'라고 들었어요. 혹시 하는 활동 및 소속국을 소개해주실 수 있나요?',
        answer: '네 저는 한림대학교 미래융합스쿨 학생회 \'사계\'의 홍보국에서 홍보국원으로서 행사나 중요 일정을 카드뉴스나 게시물로 제작해, 시각적으로 전달하고 홍보하는 역할을 맡고 있습니다. 또한 학생회 내에서는 학과 행사나 다양한 이벤트를 어떻게 진행할지 의견도 내며 구성해 나가고 있어요.'
      },
      {
        question: '그럼 혹시 제작하신 작업물들을 볼 수 있을까요?',
        answer: '네 저는 한림대학교 미래융합스쿨 학생회 \'사계\'의 홍보국에서 홍보국원으로서 행사나 중요 일정을 카드뉴스나 게시물로 제작해, 시각적으로 전달하고 홍보하는 역할을 맡고 있습니다. 또한 학생회 내에서는 학과 행사나 다양한 이벤트를 어떻게 진행할지 의견도 내며 구성해 나가고 있어요.',
        galleryToggleLabel: '작업물 갤러리 보기',
        instagramUrl: 'https://www.instagram.com/hallym__sagye?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
        galleryImages: [
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBS3eEtqsH1gNYzuWGItC9mSJd3nilkrVlEcENTWzsxDOBMnL0cTJMzzOdYbB7wOswjxID4tIWWL9gskIrXlkIdczv6zy5I2tvYSfrGpdgqSr8_I7CLFlGfSGFDCu1bAQSOmKx99yalTMZ3kwmFtKKnCiydy8GQXIXPuwCbfXiKHvZ2YuwmsQhVFhT9zpTVs2rk_2J340sJaVhvMaMtHY14rXY1-XZPgj17R5fsVA84hqG02JEYwHmTsidI_AKjCawAMh5m91mWxZM',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAWJORL0ihyO3FRihp58R1DHVFSRNDqJ5pUbnHdQR-L3BOUCYGtuohHdDZcj2GfTZWMYMuVPwde6oGuK_kG7ao76HiiMqqdoQE51Du9gdY6-1cWyiNSjRXctm5lcwZSIH0_2PeKSWbKvlwKl3DrSzFfKyRP5Ha3rATo1kLCW71oyA6SOEDMzwHI7p6EI8dKOYnJFWN-tALhGnbwr1_gq8-hc6-RU75k7PaQJBh5KZwIjqe6Om3FBKZ1DjHanQjlFvyPdtoNU1NkId8',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAuP4-NpADWcD6YLM7zoXZ5rCZ7lnhyfEZt8eh86SoFJv-QmWStZR-zAcdAp-RNTLiMXt4Fv1OXhMvZo52ZdxyNrAxffe9RYPIh2jZltHDxr7OcOhPv7BBmUZDu3B_HwaNqcA-DEv6g1yRANi3QDl_Jx9wQ2Wt5rhWKEaemWbaysI5SWYOE3dy7ZabpD1mlBFAsHX0mGEJOEUO58BbOVJzJmkVgO1yqavRGGWx9SkOdYCw7Xt2w-v4xk6OXagyYNFwyKW5-wEH-SA8',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuA6ENSv7HDSGPh_bnfcR7Viwi8sAmjVdh0XvkWFMT6gzQnEHkREeVAj77c1CUqN_Idjr5D3R0OJmf4eCFmnQkXsqWCdWzCW3SZOsGmQ02qm4wbRrmANTPeS7fPdDsPvB787cb5sZKGYsxrFeeCH3sVXCHEJs-JdoV2A0UQuksuc5ZLPFYeQ25IBoK2rgPyx10m5Y4LD103oTXujQzwuZlCzVSnF9h8_EC3JVAFxd79lXJ3ox3jK4EnkDhyTy9TI87yldxQ_uJkNOc8',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCkk5Box_2xFToD-UWmuE1m2bsB1dtIhk68FzddEb_qeUIRpNYnutvuRZ6-ygPuT7B52azu2TD73zdN-vlabhYCDpeCUY2nP9qB__xKknCaNhiAY-vEDLXNXeWrY_cuG7kGeI32abb7DBa9G3YTbi3LTKPKMQuf68YjnTwoMXr9UktMTPHvY1z5VqeqfTWztsa0L5EgzhKSmovOn616ErcDBbJIZl7QixFvAMMX6K_Lb_3N6yKnYF5aGjCbjNxvUkwWZS4rrMoxZKk',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCn_EJVc6AbypNzF655-mTsqzat827q_Rg9U3dQZYHPqsStlc--dbtIHtA-ZDo-z0h-mSWcqjmOg1o6RbuCBVpaIuOuUwcvR24Zy9wmXNw7SO7Iw3Jg0b-aQWKVWKd0pWZ8wWdZ1U4KAekTdvSfE81UAxBBFvelXd3rXFrYFE7GjCDo-qoMJO79IhcVtuvU7PS9Sm1XMw9Qi8o-br6nWGD051cnDSVH8Vu8Ij-25gQMBm7MIJ1EsPcuSys3bjbv6UZ6jZUAWK5xNY4',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDY2KPLSNTM7PUE5l3jp7wIQxaYa4rF9oQq6vzUmvK8DAGmR1H-0FHXmmSGhTpHKaAKrbjH4sUfGrWa1W7PsBoBN58_YhptHUeQeZqyplMsUazx9uXnKvk3Tm9DftpFwAaThDT2f7CaehgE39l3iKH_DQ6ssB6w3W6oBvwhlY6jt7OJd22Cv47YhfqoMP8RzQ9iWJeyEJ6kyissCeTq6NsCphEj8nHZ6uwvsLHbGOavnyEItRYaXG9S91_dCTNgEoh6PCuaywoHxgQ'
        ]
      }
    ]
  },
  {
    id: 'church_activity',
    title: 'SNS 담당 - 온라인 홍보',
    orgName: '호산나 전원 교회',
    period: '2026. 3. ~ 진행 중',
    logoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxx-QalWxQW3H7nZDEtN2Gksx16NE8dQxIkwHeOaJViyRpJbQkqJu8pcHqBPiaZZcAjoOGsqIhv1jyVj_GLsKgkFnxlP9PvfF0cCugTbt9JKf1B1N368cZE6LppiAI6alNpW8QZyFV1oi_JJm2u21PDKQCE_x5FvGUzaAOxhVmi9rezUKRmP5JTRTTwdtr2wZp66nz1XsewGiOMqwCWiVAXVcy2lBAXJFd3IQoqrSmu3j0m-d3OlCvZkvBkWCL9Bq4QqTcNTRfEK8lsg',
    qas: [
      {
        question: '교회 인스타를 담당한다고 들었어요. 자세하게 알려줄 수 있나요?',
        answer: '네, 저는 제가 다니는 교회인 \'호산나 전원 교회\'에서 SNS에 올릴 릴스나 게시물 제작 및 기획, 홍보를 담당하는 온라인 홍보국에 소속되어 있습니다. 교회의 행사와 다양한 재미있는 컨텐츠를 제작해서 사람들에게 즐거움과 교회에 대한 인식을 제공하는 역할을 하고 있어요.'
      },
      {
        question: '그럼 혹시 제작하신 작업물들을 볼 수 있을까요?',
        answer: '네, 우선 저희 교회 팔로워가 200명에서 시작해 지금은 거의 2000명을 도달했고 조회수는 대부분 1만을 넘어가고 100만 조회수 영상도 보유하고 있습니다.',
        galleryToggleLabel: '공식 SNS 방문하기',
        instagramUrl: 'https://www.instagram.com/hosanna_jwch?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='
      }
    ]
  }
];

export const TIMELINE_LIST = [
  {
    period: '2025. 03 -- 2025. 12',
    title: '인덕대학교 스마트경영비서학과 재학',
    subtitle: '신문동아리 \'NewLetter\' 활동',
    description: '전공 지식 습득 및 비즈니스 마인드셋을 함양하며 전문성을 길렀습니다. 학내 소식을 전달하는 기자단의 활동으로 커뮤니케이션 능력을 키웠습니다.',
    icon: 'school',
    category: 'school'
  },
  {
    period: '2025. 10 -- 2025. 12',
    title: '학생회 활동 (인덕대 스마트경영비서학과)',
    subtitle: '졸업작품 전시회 참여, 구성 및 기획',
    description: '다양한 학과 행사를 기획하고 운영하며 리더십과 협업 능력을 발휘했습니다.',
    icon: 'groups',
    category: 'school'
  },
  {
    period: '2025. 03 -- PRESENT',
    title: 'SNS Manager (호산나 전원 교회)',
    subtitle: '온라인 홍보 및 릴스 제작 기획',
    description: 'SNS 계정 운영 및 콘텐츠 기획을 통해 브랜드 이미지를 관리하고 소통하고 있습니다.',
    icon: 'rss_feed',
    category: 'church'
  },
  {
    period: '2026. 03 -- PRESENT',
    title: '한림대학교 미래융합스쿨',
    subtitle: '디지털인문예술 전공',
    description: '디지털인문예술 전공을 통해 인문학적 소양과 디지털 기술의 융합을 연구할 예정입니다.',
    icon: 'auto_awesome',
    category: 'school',
    highlight: true
  },
  {
    period: '2026. 03 -- PRESENT',
    title: '한림대 학생회 \'사계\' 홍보국 - 홍보국원',
    subtitle: '게시물 및 카드뉴스 시각화 기획',
    description: '학생회 홍보국원으로서 활발한 대외 및 교내 홍보 활동을 이어가고 있습니다.',
    icon: 'campaign',
    category: 'school'
  },
  {
    period: '2026. 03 -- PRESENT',
    title: '배샵 피팅 모델, StudyO 및 EVENLY LOG 개발',
    subtitle: '스스로를 표현하며 무한한 성장에 도전',
    description: 'StudyO(음성 기반 학습앱) 및 EVENLY LOG(대학생활 기여도 아카이브) 등의 개발에 프로젝트 디자이너로 참여하고 피팅 모델 활동 등 한계 없는 성장을 이루고 있습니다.',
    icon: 'styler',
    category: 'extra'
  }
];

export const QA_LIST: QAItem[] = [
  {
    question: '디지털 인문학이란 구체적으로 어떤 분야인가요?',
    answer: '전통 인문학에 데이터 시각화와 AI 등 디지털 기술을 접목해 새로운 통찰을 도출하는 융합 학문입니다. 🌿'
  },
  {
    question: '앞으로 어떤 활동들로 포트폴리오를 채워 나가실건가요?',
    answer: '저는 교내, 교외 다양한 분야에서 활동을 하고 공모전이나 행사 등 다양한 분야에서 저의 능력을 활용하고 키워나가고 싶습니다!'
  },
  {
    question: '현재의 가장 큰 관심사는 무엇인가요?',
    answer: '디지털 플랫폼 디자인과 데이터 기반의 스토리텔링에 큰 흥미를 느끼고 있습니다. 인문학적 감성과 실무 미디어 역량을 유기적으로 결합하는 프로젝트에 집중하고 싶습니다.'
  }
];

export const TIMELINE_ME_AVATAR = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbAUHNldzy1-bvJbI9N-J2xELflGP0GgtEAHshVVZsLQUWsr29Hh_9zOa1Spv5R97LD_h2vxU_okbNEkZV6Mpv2HQsedlUFL1oV6N7nO48C1zapgSVoRZJnsiCS87ZREOTI-9YidiSOEWN1NTl4MS1URWW-BmlvbP6bnUc8_Z7ePmv75cOSMaNyTvGTkn26xR0d8DW0jqQnzgB-CxYL9gIc8vXX4N5qUJIcml-_IjI1z_BxkQiBWjRvGqAaHx0nEq6Du0soBDI1QRqQw';
export const FINAL_THANK_YOU_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC88JC31EGbv9-O1jPybcfiQeU5T94wOH0oGNCe58rNafDZmOJKu3j5S58Bu7wZPUl3NYTMWj7QTvFogeojYrTsJR910k1BRreGX7Fn_5zfjaFi5vZ4WycpUibsssG8a9sICIJXtXLFYGGay-J-mC59VlgkBw7BsEtEVUgP3d0b-UgoIrRdRJ0AQKesIweddMOBtdlb1qv7oQ67fkTz4mryz1CMxtpHzKYMTlBmOmkekGLCgUDYWWxJDyEIK19GzbgnYEUGer1uGqNIZg';
