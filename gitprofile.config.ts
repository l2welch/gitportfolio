// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'l2welch', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/gitportfolio/',
  projects: {
    github: {
      display: false, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'automatic', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: true, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['arifszn/gitprofile', 'arifszn/pandora'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'Technical Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [
        {
          title: 'Fuel Line Connection Checker',
          description:
            'Temporary and long-term countermeasures to eliminate safety and productivity risks from disconnected vapour lines in vehicle assembly.',
          imageUrl:
             '/gitportfolio/Fuel Line Checker R1.jpg',
          link: '/gitportfolio/projects/FuelChecker.html',
          skills: ['Arduino IDE Coding', 'Circuit Design', 'Iterative Rapid Prototyping'],
          excludeSkills: ['Iterative Rapid Prototyping'],
        },
        {
          title: 'Baja SAE Steering Wheel',
          description:
            'Steering wheel designed and fabricated for custom-built off-roading buggy within the UWaterloo Baja SAE design team.',
          imageUrl:
            '/gitportfolio/BajaSteeringWheel.jpg',
          link: '/gitportfolio/projects/BajaSteeringWheel.jpg',
          skills: ['Surface Modelling', 'FEA (SOLIDWORKS Simulation)', 'Mass Optimization'],
        },
        {
          title: 'AGV Pneumatic Transfer Clamp',
          description:
            'Stopper-clamp designed to secure Automated Guided Vehicle (AGV) carrying rear suspension member to perform manual suspension assembly.',
          imageUrl:
            '/gitportfolio/AGVTransferClamp.png',
          link: '/gitportfolio/public/AGVTransferClamp.png',
          skills: ['DFMA', '3D Printing', 'Equipment Integration'],
          excludeSkills: ['Equipment Integration'],
        },
        {
          title: 'Autonomous Block Sorting Robot',
          description:
            'Autonomous VEX IQ robot that identifies LEGO blocks by colour or dimensions and sorts them into three designated compartments.',
          imageUrl:
            '/gitportfolio/VEXRobot.jpg',
          link: '/gitportfolio/public/VEXRobot.jpg',
          skills: ['Mechanical Design', 'VEXcode', 'Systems Integration', 'Leadership'],
        },
        {
          title: '"Formula Snail" Toy Design',
          description:
            'Build-your-own roller-coaster toy powered by a torsional spring and inspired by childhood fascination of the speedy propulsion mechanism inside tape measures.',
          imageUrl:
            '/gitportfolio/FormulaSnail.jpg',
          link: '/gitportfolio/public/FormulaSnail.jpg',
          skills: ['Leadership', 'Iterative Design'],
          excludeSkills: ['Iterative Design'],
        },
        {
          title: 'meep',
          description:
            'meep meep',
          imageUrl:
            'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg',
          link: 'https://example.com',
        },
        {
          title: 'Ceramic Chess Set',
          description: 'Stoneware handmade chess set made using slab and wheel thrown techniques.',
          imageUrl: '/gitportfolio/ChessSet.JPG',
          link: '/gitportfolio/ChessSet.JPG',
          category: 'art',
        },
        {
          title: 'LivinStudios - Small Business',
          description: 'Self-operated small pottery business.',
          imageUrl: '/gitportfolio/LivinStudios.jpg',
          link: '/gitportfolio/LivinStudios.jpg',
          category: 'art',
        },
        {
          title: 'Plant Etagere',
          description: 'Wooden plant stand made from recycled pressboard and veneer.',
          imageUrl: '/gitportfolio/PlantEtagere.jpg',
          link: '/gitportfolio/PlantEtagere.png',
          category: 'art',
        },
        {
          title: 'Japanese-Inspired Tea Set',
          description: 'Ceramic tea set thrown on the wheel.',
          imageUrl: '/gitportfolio/Teapot.jpg',
          link: '/gitportfolio/Teapot.jpg',
          category: 'art',
        },
        {
          title: 'SkateRacks',
          description: '3D Printed skateboard holder.',
          imageUrl: '/gitportfolio/SkateRack.jpg',
          link: '/gitportfolio/SkateRack.png',
          category: 'art',
        },
        {
          title: 'FoodBox',
          description: 'Community food pantry hosted publicly during pandemic.',
          imageUrl: '/gitportfolio/FoodBox.png',
          link: '/gitportfolio/FoodBox.png',
          category: 'art',
        },
      ],
    },
  },
  seo: { title: 'Livia Welch Awesome Portfolio', description: 'Check out the things I have made!', imageURL: '' },
  social: {
    linkedin: 'https://www.linkedin.com/in/livia-welch/',
    email: 'livia.welch3@gmail.com',
  },
  resume: {
    fileUrl:
      '/gitportfolio/Engineering Resume1.0.pdf', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'DFMA',
    'SOLIDWORKS Simulation (FEA)',
    'AutoCAD',
    'MATLAB',
    'C++',
    'Web Design (HTML, CSS)',
    'Rapid Prototyping (3D Printing, Laser Cutting)',
    'TIG Welding',
    'Manufacturing/Machining (Lathe, CNC mill)',
  ],
  experiences: [
    {
      company: 'Toyota Motor Manufacturing Canada',
      position: 'Engineering Analyst',
      from: 'September 2026',
      to: 'Present',
      companyLink: 'https://tmmc.ca/en/',
    },
    {
      company: 'RWDI',
      position: 'Model Builder',
      from: 'January 2026',
      to: 'April 2026',
      companyLink: 'https://rwdi.com/',
    },
    {
      company: 'University of Toronto',
      position: 'Research Assistant',
      from: 'October 2024',
      to: 'April 2025',
      companyLink: 'https://pisquared.burnescenter.org/',
    },
    {
      company: 'IPEA Srl',
      position: 'R&D Intern',
      from: 'January 2025',
      to: 'March 2025',
      companyLink: 'https://www.ipea.it/en/',
    },
    {
      company: 'Impact Skateboard Club',
      position: 'Skateboarding Instructor',
      from: 'April 2022',
      to: 'December 2023',
      companyLink: 'https://www.impactskateclub.com/',
    },
  ],
  certifications: [
    {
      name: 'Lorem ipsum',
      body: 'Lorem ipsum dolor sit amet',
      year: 'March 2022',
      link: 'https://example.com',
    },
  ],
  educations: [
    {
      institution: 'University of Waterloo',
      degree: 'BACs. Mechanical Engineering',
      from: '2025',
      to: 'Present',
    },
    {
      institution: 'Northern Secondary School',
      degree: 'High School Degree',
      from: '2020',
      to: '2024',
    },
  ],

  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: 'arifszn', // to hide blog section, keep it empty
    limit: 2, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'procyon',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'halloween',
      'forest',
      'aqua',
      'black',
      'sunset',
      'caramellatte',
    ],
  },

  enablePWA: false,
};

export default CONFIG;
