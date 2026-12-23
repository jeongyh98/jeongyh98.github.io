// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research experiences.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-personal-webpage-is-now-live",
          title: 'Personal webpage is now live!',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-at-cvpr-2026",
          title: 'Two papers accepted at CVPR 2026!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-our-paper-event-based-motion-deblurring-with-unpaired-data-has-been-selected-as-a-highlight-at-cvpr-2026",
          title: 'Our paper “Event-based Motion Deblurring with Unpaired Data” has been selected as a...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-at-eccv-2026",
          title: 'One paper accepted at ECCV 2026!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_4/";
            },},{id: "news-one-paper-accepted-at-eccv-2026-workshop",
          title: 'One paper accepted at ECCV 2026 Workshop!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_5/";
            },},{id: "news-two-papers-accepted-at-aaai-2027",
          title: 'Two papers accepted at AAAI 2027!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_6/";
            },},{id: "news-our-paper-scaling-event-based-deblurring-supervision-via-event-guided-reblurring-has-been-selected-for-an-oral-presentation-at-aaai-2027",
          title: 'Our paper “Scaling Event-Based Deblurring Supervision via Event-Guided Reblurring” has been selected for...',
          description: "",
          section: "News",},{id: "projects-development-of-data-augmentation-and-sensor-fusion-technologies-for-robust-autonomous-driving",
          title: 'Development of Data Augmentation and Sensor Fusion Technologies for Robust Autonomous Driving',
          description: "Project Leader · December 2024 – December 2025 · Funded by 42DOT",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-computer-vision-research-based-on-multimodal-cameras-for-robust-autonomous-driving",
          title: 'Computer Vision Research Based on Multimodal Cameras for Robust Autonomous Driving',
          description: "Project Member · March 2022 – February 2026 · Funded by the Korea Government (MSIT)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-development-of-a-humanoid-robot-pilot-based-on-natural-language-processing-knowledge-base",
          title: 'Development of a Humanoid Robot Pilot Based on Natural Language Processing Knowledge Base...',
          description: "Project Member · March 2022 – February 2024 · Funded by Agency for Defense Development (ADD)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-future-mobility-testbed-development-through-it-ai-and-robotics",
          title: 'Future Mobility Testbed Development through IT, AI, and Robotics',
          description: "Project Member · March 2022 – January 2023 · Funded by KAIST Institute",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Yuhwan_Jeong_CV.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%65%6F%6E%67%79%68%39%38@%6B%61%69%73%74.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=12QxXIsAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jeongyh98", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yuhwan-jeong-a0380132b", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/jyhwan98", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
