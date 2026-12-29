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
          skills: ['Structural Analysis', 'FEA (SOLIDWORKS Simulation)', 'Surface Modelling', 'Mass Optimization'],
          slug: 'baja-steering-wheel',
            details: {
            subtitle: 'University of Waterloo · Baja SAE',
          
            overview: `Designed and fabricated a custom steering wheel for the University of Waterloo Baja SAE team, a student-led engineering team that designs, builds, and races an off-road competition vehicle.
            
            The design needed to meet the following requirements: 
                 •  Accomodate range of hand sizes & be ergonomic
                 •  Withstand axial and torsional forces from steering use
                 •  Fit in car with adequate room for passenger
                 •  Lightweight
                 
            This project involved three iterations, a topology study for mass optimization, a load study, and in-house fabrication (TIG welding, waterjet, FDM 3D printing).`,
          
            sections: [
              {
                title: 'Prototyping',
                text: `Iteration 1 -> Iteration 2: Ergonomic & Assembly Refinement
                          • Surface modelled thumb rests - eliminated sharp edge
                          • Screw-bolt handle mounting - quick assembly
                          • Round top design change - allows for hand-over-hand steering.
                          
                      Iteration 2 -> Iteration 3: Frame Optimization
                      • Simplified frame design - ergonomic improvement & weight reduction.`,
                images: [
                  {
                    src: '/gitportfolio/SteeringWheelIteration1.jpg',
                    caption: 'Iteration 1',
                    transitionToNext: { text: '' },
                  },
                  {
                    src: '/gitportfolio/SteeringWheelIteration2.png',
                    caption: 'Iteration 2',
                    transitionToNext: { text: '' },
                  },
                  {
                    src: '/gitportfolio/SteeringWheelIteration3.jpg',
                    caption: 'Iteration 3',
                  },
                ],
                subsections: [
                {
                  title: 'Topology Optimization',
                  text: 'Reduced frame mass by 35% through SOLIDWORKS Simulation topology study which identified material that could be removed without compromising structural performance.',
                  images: [
                    {
                      src: '/gitportfolio/PreTop.png',
                      caption: 'Pre-Topology Optimization',
                      fit: 'contain',
                      
                      transitionToNext: {
                      title: '',
                      text: ``,
                      },
                    },
                    {
                      src: '/gitportfolio/Top.png',
                      caption: 'Topology Optimization Results',
                      fit: 'contain',
                      
                      transitionToNext: {
                      title: '',
                      text: ``,
                      },
                    },
                    {
                      src: '/gitportfolio/PostTop.png',
                      caption: 'Post-Topology Optimization Frame',
                      fit: 'contain',
                    },
                  ],
                },
              ],
              },
              
              {
                title: 'Validation & Analysis',
              
                text: `The structural integrity of the frame was assessed through a combination of physical testing, hand calculations and Finite Element Analysis (FEA) in SOLIDWORKS Simulation. Two loading conditions were investigated: torsional loading during steering and axial loading from sudden deceleration.
              
                       Given the assumptions made in load calculations and emphasis on weight reduction, a FOS between 1.0 and 2.0 was considered a reasonable design target, with 1.0 representing the theoretical yield threshold.`,
              
                subsections: [
                  {
                    title: 'Experimental Torque Measurement',
              
                    text: `To measure realistic steering loads, I made a waterjet/welded jig that mounted directly to the steering column through a quick-release adapter. A torque wrench was used to measure steering resistance with the vehicle stationary on a high-friction concrete surface.
              
                    A maximum steering torque of approximately 150 Nm (110 ft-lb) was measured. This was increased to 200 Nm for simulation to account for variations in tire grip, steering interference and potential kickback.`,
              
                    images: [
                      {
                        src: '/gitportfolio/TorqueJig.jpg',
                        caption: 'Custom Welded Torque Measurement Jig',
                      },
                      {
                        src: '/gitportfolio/TorqueSketch.png',
                        caption: 'Experimental Torque Measurement Method',
                      },
                    ],
                  },
              
                  {
                    title: 'Torsional Load Analysis',
              
                    text: `A static FEA study was conducted using a 6061-T6 aluminum frame, with fixtures at the central mounting holes and a 200 Nm torque applied tangentially along the gripping portion of the outer frame.
              
                    The initial simulation identified a stress concentration at a frame fillet, exceeding the material's yield strength. Increasing the frame thickness from 1/4" to 3/8" reduced peak stress by approximately 33%.
              
                    • Initial maximum von Mises stress: 347.9 MPa
                    • Revised maximum von Mises stress: 231.8 MPa
                    • Minimum Factor of Safety: 1.19`,
              
                    images: [
                      {
                        src: '/gitportfolio/Screenshot 2026-12-28 202608.png',
                        caption: 'Initial Frame — 347.9 MPa Peak Stress',
                        fit: 'contain',
                      },
                      {
                        src: '/gitportfolio/Screenshot 2026-12-28 202904.png',
                        caption: 'Revised Frame — 231.8 MPa Peak Stress',
                        fit: 'contain',
                      },
                    ],
                  },
              
                  {
                    title: 'Axial Load Analysis',
              
                    text: `An axial load case was developed to estimate the force exerted by the driver on the steering wheel during sudden vehicle deceleration.
              
                    Assuming a maximum vehicle speed of 39 km/h and a stopping distance of 0.5 m:
              
                    a = v² / 2d = 117.3 m/s²
              
                    For a 60 kg driver restrained by a harness, an effective arm mass of 4–6 kg was assumed to load the steering wheel.
              
                    F = ma ≈ 470–704 N
              
                    A conservative design load of 1,000 N was selected relative to this estimate to account for uncertainties in posture, restraint and load transfer.
              
                    The simulation applied this force perpendicular to the frame, with fixtures representing the central mounting holes and quick-release interface.
              
                    • Applied axial load: 1,000 N
                    • Maximum von Mises stress: 102.7 MPa
                    • Minimum Factor of Safety: 2.68`,
              
                    images: [
                      {
                        src: '/gitportfolio/Screenshot 2026-12-28 213107.png',
                        caption: 'Axial Load Simulation — 1,000 N Applied Load',
                        fit: 'contain',
                      },
                    ],
                  },
              
                  {
                    title: 'Analysis Results',
              
                    text: `Torsional loading was identified as the governing load condition, producing a Factor of Safety of 1.19, compared with 2.68 under axial loading.
              
                    The revised frame remained below the material's yield strength in both modeled load cases. The torsional result, however, remained below the preferred FOS of 2.0. Given the importance of mass optimization in Baja SAE, and the ease of steering wheel replacement, this was considered an acceptable design outcome. A second steering wheel was manufactured as a readily available replacement in case of failure during competition.`,
                  },
                ],
              },
              {
                title: 'Manufacturing',
                text: 'The frame was waterjet in 6061 Aluminum, chosen for its strength, corrosion resistance, affordability, and availability. The handle was 3D printed in PLA, with 6 perimiter walls to allow for sanding and overall durability to sharp impact.',
              },
              {
                title: 'Results & Takeaways',
                text: `• FEA: Accurate constraints, load cases and force application areas are essential for realistic simulation results.
                        • Physical Testing: Measured loads provide more reliable simulation inputs than theoretical estimates alone.
                        • Factor of Safety: Targets should consider load uncertainty, material properties, consequences of failure and weight constraints.
                        • Design Trade-offs: Improving strength, reducing weight and simplifying manufacturing often involve compromises.
                        • Systems Integration: Failure at the steering column highlighted the importance of considering surrounding components and how they interact with the design.
                        • Prototyping: Physical prototypes reveal ergonomic and assembly issues that are not always apparent in CAD.`,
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
          skills: ['Arduino IDE Coding', 'Circuit Design', 'Iterative Rapid Prototyping', 'Human-Centered Design'],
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
