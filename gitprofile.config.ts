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
          title: 'Baja SAE Steering Wheel',
          description:
            'Steering wheel designed and fabricated for custom-built off-roading buggy within the UWaterloo Baja SAE design team.',
          imageUrl:
            '/gitportfolio/BajaSteeringWheel.jpg',
          link: '/gitportfolio/projects/BajaSteeringWheel.jpg',
          skills: ['Surface Modelling', 'FEA (SOLIDWORKS Simulation)', 'Mass Optimization'],
          slug: 'baja-steering-wheel',
            details: {
            subtitle: 'University of Waterloo · Baja SAE',
          
            overview: `Designed and fabricated a custom steering wheel for the University of Waterloo Baja SAE team, a student-led engineering team that designs, builds, and races an off-road competition vehicle.
            
            The design needed to meet the following requirements: 
                 •  Accomodate range of hand sizes & be ergonomic
                 •  Withstand linear and rotational forces from steering use
                 •  Fit in car with adequate room for passenger
                 •  Lightweight
                 
            This project involved three iterations, a topology study for mass optimization, a load study, and in-house fabrication (TIG welding, waterjet, FDM 3D printing).`,
          
            sections: [
              {
                title: 'Prototyping',
                text: '',
                images: [
                  {
                    src: '/gitportfolio/SteeringWheelIteration1.jpg',
                    caption: 'Iteration 1',
              
                    transitionToNext: {
                      title: 'Ergonomic & Assembly Refinement',
                      text: ` • Surface modelled thumb rests - eliminated sharp edge
                          • Screw-bolt handle mounting - quick assembly
                          • Round top design change - allows for hand-over-hand steering.`,
                    },
                  },
                  {
                    src: '/gitportfolio/SteeringWheelIteration2.png',
                    caption: 'Iteration 2',
              
                    transitionToNext: {
                      title: 'Frame Optimization',
                      text: ` • Simplified frame design - ergonomic improvement & weight reduction.`,
                    },
                  },
                  {
                    src: '/gitportfolio/SteeringWheelIteration3.jpg',
                    caption: 'Iteration 3',
                  },
                ],
              },
              {
                title: 'Validation & Analysis',
                text: `Finite Element Analysis (FEA) and a Topology Optimization Study were performed to validate the structural integrity of the steering wheel and to minimize weight. Through this I was able to identify points of concentrated stress on the frame, and decrease the overall steering wheel mass.
                 
                 • Reduced frame mass by 35% through SOLIDWORKS Simulation topology study which identified material that could be removed without compromising structural performance.
                 • Calculated maximum steering torque using a torque wrench and a welded jig mounted to steering column.
                 • Modified frame structure and fillets increasing Factor of Safety (FOS) from .89 to 1.351, passing safety guidelines.
                 `,
                subsections: [
                {
                  title: 'Topology Optimization',
                  text: `Additional explanation of the topology optimization process.`,
                  images: [
                    {
                      src: '/gitportfolio/PreTop.png',
                      caption: 'Pre-Topology Optimization',
                      
                      transitionToNext: {
                      title: '',
                      text: ``,
                      },
                    },
                    {
                      src: '/gitportfolio/Top.png',
                      caption: 'Topology Optimization Results',
                      
                      transitionToNext: {
                      title: '',
                      text: ``,
                      },
                    },
                    {
                      src: '/gitportfolio/PostTop.png',
                      caption: 'Post-Topology Optimization Frame',
                    },
                  ],
                },
                 {
                  title: 'Load Study',
                  text: 'How target Factor of Safety and specific load cases were defined, and results.',
                  images: [
                    {
                      src: '/gitportfolio/TorqueJig.png',
                      caption: 'Welded Jig for Rotational Force Measurement',
                    },
                    {
                      src: '/gitportfolio/TorqueSketch.jpg',
                      caption: 'Concept Sketch of Torque Jig',
                    },
                    {
                      src: '/gitportfolio/FEAFrame.png',
                      caption: 'FOS Post-Modification',
                    },
                  ],
                },
              ],
            },
              {
                title: 'Manufacturing',
                text: 'The frame was waterjet in 6061 Aluminum, chosen for its strength, corrosion resistance, affordability, and availability. The handle is 3D printed in PLA, with 6 perimiter walls to allow for sanding and overall durability to sharp impact.',
              },
              {
                title: 'Results & Takeaways',
                text: '',
              },
            ],
          },
        },
        {
          title: 'Fuel Line Connection Checker',
          description:
            'Countermeasures to eliminate safety and productivity risks from disconnected vapour lines in vehicle assembly.',
          imageUrl:
             '/gitportfolio/Fuel Line Checker R1.jpg',
          link: '/gitportfolio/projects/FuelChecker.html',
          skills: ['Arduino IDE Coding', 'Circuit Design', 'Iterative Rapid Prototyping'],
          excludeSkills: ['Iterative Rapid Prototyping'],
          slug: 'fuel-line-connection-checker',
            details: {
            subtitle: 'Toyota Motor Manufacturing Canada',
          
            overview: '',
          
            sections: [
              {
                title: 'Breaking Down the Problem',
                text: '',
              },
              {
                title: 'Design Requirements',
                text: '',
              },
              {
                title: 'Development',
                text: '',
              },
              {
                title: 'Results & Takeaways',
                text: '',
              },
              {
                title: 'Further Development',
                text: '',
              },
            ],
          },
        },
        {
          title: 'Autonomous Block Sorting Robot',
          description:
            'VEX IQ robot that identifies LEGO blocks by colour or dimensions and sorts them into designated compartments.',
          imageUrl:
            '/gitportfolio/VEXRobot.jpg',
          link: '/gitportfolio/public/VEXRobot.jpg',
          skills: ['Mechanical Design', 'VEXcode', 'Systems Integration', 'Leadership'],
          slug: 'autonomous-block-sorter',
            details: {
            subtitle: 'University of Waterloo · Mechanical Engineering',
          
            overview: '',
          
            sections: [
              {
                title: 'Design Requirements',
                text: '',
              },
              {
                title: 'Development',
                text: '',
              },
              {
                title: 'My Contributions',
                text: '',
              },
              {
                title: 'Results & Takeaways',
                text: '',
              },
              {
                title: 'The Team',
                text: '',
              },
            ],
          },
        },
        {
          title: 'AGV Pneumatic Transfer Clamp',
          description:
            'Stopper-clamp designed to secure Automated Guided Vehicle (AGV) carrying rear suspension member.',
          imageUrl:
            '/gitportfolio/AGVTransferClamp.png',
          link: '/gitportfolio/public/AGVTransferClamp.png',
          skills: ['DFMA', '3D Printing', 'Equipment Integration'],
          excludeSkills: ['Equipment Integration'],
          slug: 'agv-pneumatic-transfer-clamp',
            details: {
            subtitle: '',
          
            overview: '',
          
            sections: [
              {
                title: 'Design Requirements',
                text: '',
              },
              {
                title: 'Development',
                text: '',
              },
              {
                title: 'Results & Takeaways',
                text: '',
              },
            ],
          },
        },
        {
          title: 'Ceramic Chess Set',
          description: 'Stoneware handmade chess set made using slab and wheel thrown techniques.',
          imageUrl: '/gitportfolio/ChessSet.JPG',
          link: '/gitportfolio/ChessSet.JPG',
          category: 'art',
          details: {
          subtitle: '',
        
          overview: '',
        
          sections: [
            {
              title: 'Techniques & Inspiration',
              text: '',
            },
          ],
        },
        },
        {
          title: 'LivinStudios - Small Business',
          description: 'Self-operated small pottery business.',
          imageUrl: '/gitportfolio/LivinStudios.jpg',
          link: '/gitportfolio/LivinStudios.jpg',
          category: 'art',
          details: {
          subtitle: '',
        
          overview: '',
        
          sections: [
            {
              title: 'Techniques & Inspiration',
              text: '',
            },
          ],
        },
        },
        {
          title: 'Plant Etagere',
          description: 'Wooden plant stand made from recycled pressboard and veneer.',
          imageUrl: '/gitportfolio/PlantEtagere.png',
          link: '/gitportfolio/PlantEtagere.png',
          category: 'art',
          details: {
          subtitle: '',
        
          overview: '',
        
          sections: [
            {
              title: 'Techniques & Inspiration',
              text: '',
            },
          ],
        },
        },
        {
          title: 'Japanese-Inspired Tea Set',
          description: 'Ceramic tea set thrown on the wheel.',
          imageUrl: '/gitportfolio/Teapot.jpg',
          link: '/gitportfolio/Teapot.jpg',
          category: 'art',
          details: {
          subtitle: '',
        
          overview: '',
        
          sections: [
            {
              title: 'Techniques & Inspiration',
              text: '',
            },
          ],
        },
        },
        {
          title: 'SkateRacks - Small Business',
          description: '3D Printed skateboard holder.',
          imageUrl: '/gitportfolio/SkateRack.png',
          link: '/gitportfolio/SkateRack.png',
          category: 'art',
          details: {
          subtitle: '',
        
          overview: '',
        
          sections: [
            {
              title: 'Techniques & Inspiration',
              text: '',
            },
          ],
        },
        },
        {
          title: 'FoodBox',
          description: 'Community food pantry hosted publicly during pandemic.',
          imageUrl: '/gitportfolio/FoodBox.png',
          link: '/gitportfolio/FoodBox.png',
          category: 'art',
          details: {
          subtitle: '',
        
          overview: '',
        
          sections: [
            {
              title: 'Techniques & Inspiration',
              text: '',
            },
          ],
        },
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
      '/gitportfolio/Engineering Resume1.0.pdf', // Empty fileUrl will hide the ` Resume` button.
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
