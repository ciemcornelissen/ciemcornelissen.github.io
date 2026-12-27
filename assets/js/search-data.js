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
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Papers and preprints, grouped by year.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects and frameworks developed during my PhD",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Featured open-source projects and contributions hosted on GitHub.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-curriculum-vitae",
          title: "Curriculum Vitae",
          description: "World models, robot planning and multimodal self-supervised learning",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Teaching assistant and supervision experience at Ghent University",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-talks",
          title: "talks",
          description: "Recorded talks and invited presentations currently available on YouTube.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "post-in-field-grape-quality-mapping-with-illumination-invariant-ai",
        
          title: "In-Field Grape Quality Mapping with Illumination-Invariant AI",
        
        description: "Our new robotic system uses domain-adversarial learning to overcome changing sunlight, enabling robust, real-time mapping of grape yield, sugar, and acidity.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/hsi-grapes/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-excited-to-present-our-ohslic-algorithm-at-wacv-2025-rocket-adaptive-clustering-for-efficient-phenotype-segmentation-of-uav-hyperspectral-data",
          title: 'Excited to present our OHSLIC algorithm at WACV 2025! :rocket: Adaptive clustering for...',
          description: "",
          section: "News",},{id: "news-new-publication-in-neural-computing-and-applications-our-research-on-computational-fairness-in-adaptive-neural-networks-explores-resource-allocation-disparities-across-demographic-subgroups",
          title: 'New publication in Neural Computing and Applications! Our research on computational fairness in...',
          description: "",
          section: "News",},{id: "news-new-paper-published-in-ieee-internet-of-things-journal-tada-our-work-on-illumination-invariant-deep-learning-for-in-field-grape-yield-and-quality-mapping-is-now-available",
          title: 'New paper published in IEEE Internet of Things Journal! :tada: Our work on...',
          description: "",
          section: "News",},{id: "news-deep-dive-talk-at-fair-day-2025",
          title: 'Deep Dive Talk at FAIR Day 2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-new-blog-post-published-read-about-our-illumination-invariant-ai-system-for-in-field-grape-quality-mapping-grapes-robot",
          title: 'New blog post published! Read about our illumination-invariant AI system for in-field grape...',
          description: "",
          section: "News",},{id: "news-le-mumo-jepa-our-work-on-learning-from-multiple-sensors-was-accepted-at-the-cvpr-2026-urvis-workshop",
          title: 'Le MuMo JEPA, our work on learning from multiple sensors, was accepted at...',
          description: "",
          section: "News",},{id: "news-in-our-lafreewm-preprint-we-show-how-a-world-model-can-learn-from-video-and-use-a-small-set-of-labelled-actions-to-plan",
          title: 'In our LaFreeWM preprint, we show how a world model can learn from...',
          description: "",
          section: "News",},{id: "news-our-new-preprint-decouple-to-plan-recouple-to-control-is-out-watch-the-robot-trials-and-see-how-the-controller-adapts-when-an-object-moves",
          title: 'Our new preprint Decouple to Plan, Recouple to Control is out. Watch the...',
          description: "",
          section: "News",},{id: "projects-lisa-framework",
          title: 'LISA Framework',
          description: "Light-Invariant Spectral Autoencoder for precision viticulture",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_lisa/";
            },},{id: "projects-ohslic-algorithm",
          title: 'OHSLIC Algorithm',
          description: "Online Hyperspectral Superpixel Segmentation for UAV Phenotyping",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_ohslic/";
            },},{id: "projects-iot-robotic-grape-monitoring-system",
          title: 'IoT Robotic Grape Monitoring System',
          description: "Complete end-to-end system for autonomous vineyard sensing",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_grape_monitoring/";
            },},{id: "projects-le-mumo-jepa",
          title: 'Le MuMo JEPA',
          description: "Multi-modal self-supervised representation learning with learnable fusion tokens",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_lemumo_jepa/";
            },},{id: "projects-decouple-to-plan-recouple-to-control",
          title: 'Decouple to Plan, Recouple to Control',
          description: "Watch a robot arm follow a plan, then try steering the controller yourself in the interactive demo.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_decouple_recouple/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%63%69%65%6D.%63%6F%72%6E%65%6C%69%73%73%65%6E@%75%67%65%6E%74.%62%65", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ciemcornelissen", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0003-0149-6722", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Ciem-Cornelissen/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=UmGdnPYAAAAJ", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://research.ugent.be/web/person/ciem-cornelissen-1/nl", "_blank");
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
