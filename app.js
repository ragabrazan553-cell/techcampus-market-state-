    const CATEGORIES = [
      {
        name: `Tutoring`,
        icon: `book-open`,
        summary: `One-on-one and small-group coaching for programming, math, circuits, and exam review.`,
        priceRange: `130 – 150 EGP`,
        tags: [`HTML/CSS`, `C++`, `Calculus II`, `Data Structures`]
      },
      {
        name: `Graphic Design`,
        icon: `palette`,
        summary: `Event posters, student club logos, social graphics, and polished visual assets.`,
        priceRange: `180 – 250 EGP`,
        tags: [`Logos`, `Posters`, `Brand Kits`, `Figma`]
      },
      {
        name: `Printing & Binding`,
        icon: `printer`,
        summary: `Fast laser printing, color A3/A1 plotting, and spiral binding on campus.`,
        priceRange: `2 – 45 EGP`,
        tags: [`Laser Print`, `Spiral Binding`, `A1 Plotting`, `Color Sheets`]
      },
      {
        name: `Programming & Web`,
        icon: `code-2`,
        summary: `Responsive front-end prototypes, portfolio builds, and debugging walkthroughs.`,
        priceRange: `150 – 450 EGP`,
        tags: [`HTML5`, `CSS Grid`, `JavaScript`, `Git`]
      },
      {
        name: `CAD & Lab Support`,
        icon: `cpu`,
        summary: `AutoCAD 2D/3D engineering drawings, PCB layouts, and circuit simulation help.`,
        priceRange: `200 – 220 EGP`,
        tags: [`AutoCAD`, `Proteus`, `PCB Layout`, `3D Parts`]
      },
      {
        name: `Writing & Slides`,
        icon: `file-text`,
        summary: `Graduation report formatting, technical proofreading, and clean slide decks.`,
        priceRange: `100 – 120 EGP`,
        tags: [`Slide Decks`, `LaTeX/Word`, `Proofreading`, `Lab Reports`]
      }
    ];

    const BASE_SERVICES = [
      {
        id: `srv-web-tutor`,
        title: `Web Development I & Responsive HTML/CSS/JS Tutoring`,
        category: `Tutoring`,
        price: 150,
        unit: `per hour`,
        turnaround: `Same day`,
        rating: 4.9,
        reviewsCount: 24,
        featured: true,
        description: `Hands-on tutoring covering semantic HTML5, responsive Flexbox and CSS Grid layouts, DOM manipulation, and client-side form validation for IT Second Level coursework.`,
        deliverables: [`60-minute live coding session`, `Annotated starter template`, `Validation checklist PDF`],
        provider: {
          name: `Youssef El-Mansy`,
          department: `Information Technology — Third Level`,
          email: `youssef.mansy@batu.edu.eg`,
          location: `Building B — IT Lab 202`,
          officeHours: `Sun & Tue, 12:00 PM – 4:00 PM`,
          responseTime: `Under 30 mins`,
          completedOrders: 31,
          bio: `Senior IT student specializing in front-end engineering and peer mentoring for Web Development I teams.`
        },
        reviews: [
          { author: `Mariam H.`, note: `Helped our team fix responsive grid overflow before our lab review.`, rating: 5 },
          { author: `Karim T.`, note: `Clear explanation of JavaScript form validation without extra frameworks.`, rating: 5 }
        ]
      },
      {
        id: `srv-poster-design`,
        title: `UI/UX & Technical Event Poster Design`,
        category: `Graphic Design`,
        price: 180,
        unit: `per project`,
        turnaround: `24 hours`,
        rating: 4.8,
        reviewsCount: 19,
        featured: true,
        description: `Clean modern posters, presentation covers, and mobile UI mockups built in Figma and Illustrator for university clubs, hackathons, and project showcases.`,
        deliverables: [`Print-ready PDF (300 DPI)`, `Editable Figma source link`, `2 revision rounds`],
        provider: {
          name: `Mariam Hassan`,
          department: `Information Technology — Second Level`,
          email: `mariam.hassan@batu.edu.eg`,
          location: `Central Library — Design Corner`,
          officeHours: `Mon & Wed, 11:00 AM – 3:00 PM`,
          responseTime: `Within 1 hour`,
          completedOrders: 22,
          bio: `IT student and campus media lead designing crisp event visuals and clean UI prototypes.`
        },
        reviews: [
          { author: `Ziad F.`, note: `Delivered our Robotics Club poster in less than a day with sharp typography.`, rating: 5 }
        ]
      },
      {
        id: `srv-laser-print`,
        title: `High-Speed Laser Printing & Spiral Binding`,
        category: `Printing & Binding`,
        price: 2,
        unit: `per page`,
        turnaround: `2 hours`,
        rating: 4.9,
        reviewsCount: 47,
        featured: true,
        description: `Crisp B&W or color laser printing for lab manuals, lecture slides, and project reports with transparent front cover and spiral coil binding ready between lectures.`,
        deliverables: [`80gsm A4 clean print`, `Clear PVC front cover`, `Durable spiral binding`],
        provider: {
          name: `Omar Abdelrahman`,
          department: `Industrial Technology — Second Level`,
          email: `omar.abdelrahman@batu.edu.eg`,
          location: `Main Cafeteria Pickup Kiosk`,
          officeHours: `Sun – Thu, 9:00 AM – 4:00 PM`,
          responseTime: `Under 15 mins`,
          completedOrders: 64,
          bio: `Reliable campus print coordinator offering fast turnaround so you never miss a lab submission.`
        },
        reviews: [
          { author: `Hagar M.`, note: `Printed and bound 60 pages in 20 minutes right before my seminar.`, rating: 5 }
        ]
      },
      {
        id: `srv-cpp-coach`,
        title: `C++ & Data Structures Lab Coaching`,
        category: `Tutoring`,
        price: 140,
        unit: `per hour`,
        turnaround: `Same day`,
        rating: 4.8,
        reviewsCount: 16,
        featured: false,
        description: `Step-by-step debugging and walkthroughs for pointers, linked lists, stacks, queues, and recursion assignments in C++.`,
        deliverables: [`1-on-1 debugging session`, `Memory diagram notes`, `Practice test problems`],
        provider: {
          name: `Salma El-Sayed`,
          department: `Information Technology — Fourth Level`,
          email: `salma.elsayed@batu.edu.eg`,
          location: `Building B — Study Hall 105`,
          officeHours: `Mon & Thu, 1:00 PM – 4:30 PM`,
          responseTime: `Within 45 mins`,
          completedOrders: 19,
          bio: `Fourth-level IT honor student and competitive programming mentor.`
        },
        reviews: [
          { author: `Nourhan A.`, note: `Pointers finally made sense after one session.`, rating: 5 }
        ]
      },
      {
        id: `srv-autocad-draw`,
        title: `AutoCAD 2D/3D Technical Drawing & Plotting`,
        category: `CAD & Lab Support`,
        price: 220,
        unit: `per project`,
        turnaround: `2 days`,
        rating: 4.7,
        reviewsCount: 14,
        featured: true,
        description: `Accurate orthographic projections, dimensioning, and 3D mechanical assemblies exported as DWG and scaled PDF sheets ready for engineering review.`,
        deliverables: [`Native .DWG CAD file`, `Scaled A3 PDF sheet`, `Layer & bill of materials check`],
        provider: {
          name: `Karim Tarek`,
          department: `Mechatronics — Third Level`,
          email: `karim.tarek@batu.edu.eg`,
          location: `Workshop Wing — Lab 108`,
          officeHours: `Sun & Wed, 10:00 AM – 2:30 PM`,
          responseTime: `Within 2 hours`,
          completedOrders: 17,
          bio: `Mechatronics student experienced in mechanical drafting and SolidWorks/AutoCAD workflows.`
        },
        reviews: [
          { author: `Ahmed G.`, note: `Clean layers and exact tolerances on our bracket assembly.`, rating: 5 }
        ]
      },
      {
        id: `srv-portfolio-web`,
        title: `Responsive Portfolio & Team Project Site Build`,
        category: `Programming & Web`,
        price: 450,
        unit: `per project`,
        turnaround: `3 days`,
        rating: 4.9,
        reviewsCount: 12,
        featured: false,
        description: `Custom lightweight multi-page HTML/CSS/JavaScript web application with mobile navigation, clean code structure, and deployment readiness for student showcases.`,
        deliverables: [`Organized HTML/CSS/JS files`, `Mobile-tested responsive views`, `Deployment walkthrough`],
        provider: {
          name: `Nourhan Adel`,
          department: `Information Technology — Third Level`,
          email: `nourhan.adel@batu.edu.eg`,
          location: `Building B — IT Lounge`,
          officeHours: `Tue & Thu, 11:00 AM – 3:00 PM`,
          responseTime: `Within 1 hour`,
          completedOrders: 15,
          bio: `Front-end developer building accessible, fast-loading student club and portfolio sites.`
        },
        reviews: [
          { author: `Farah S.`, note: `Super readable code and zero layout issues on phones.`, rating: 5 }
        ]
      },
      {
        id: `srv-slide-deck`,
        title: `Project Presentation Deck & Report Formatting`,
        category: `Writing & Slides`,
        price: 120,
        unit: `per deck`,
        turnaround: `24 hours`,
        rating: 4.8,
        reviewsCount: 21,
        featured: true,
        description: `Transform rough technical notes into cohesive seminar slides or cleanly numbered university reports with table of contents, figure captions, and consistent spacing.`,
        deliverables: [`12–18 formatted slides`, `Consistent typography & diagrams`, `PDF + PowerPoint files`],
        provider: {
          name: `Hagar Mostafa`,
          department: `Renewable Energy — Third Level`,
          email: `hagar.mostafa@batu.edu.eg`,
          location: `Central Library — 2nd Floor`,
          officeHours: `Sun – Wed, 12:00 PM – 3:00 PM`,
          responseTime: `Under 1 hour`,
          completedOrders: 28,
          bio: `Detail-oriented technical presenter helping engineering teams communicate project results clearly.`
        },
        reviews: [
          { author: `Omar A.`, note: `Turned our messy lab results into a crisp 15-slide defense deck.`, rating: 5 }
        ]
      },
      {
        id: `srv-pcb-proteus`,
        title: `PCB Layout & Proteus Circuit Simulation Help`,
        category: `CAD & Lab Support`,
        price: 200,
        unit: `per session`,
        turnaround: `24 hours`,
        rating: 4.9,
        reviewsCount: 11,
        featured: false,
        description: `Guided circuit troubleshooting, schematic capture, and single/double-layer PCB routing review in Proteus and EasyEDA for microcontroller lab projects.`,
        deliverables: [`Verified schematic file`, `Gerber export check`, `Component footprint verification`],
        provider: {
          name: `Ahmed Gamal`,
          department: `Industrial Electronics — Fourth Level`,
          email: `ahmed.gamal@batu.edu.eg`,
          location: `Electronics Lab 301`,
          officeHours: `Mon & Wed, 1:00 PM – 5:00 PM`,
          responseTime: `Within 1 hour`,
          completedOrders: 14,
          bio: `Embedded systems enthusiast assisting teams with hardware simulation and PCB fabrication prep.`
        },
        reviews: [
          { author: `Youssef M.`, note: `Found a trace short before we sent our board out for etching.`, rating: 5 }
        ]
      },
      {
        id: `srv-club-brand`,
        title: `Student Club Logo & Identity Kit`,
        category: `Graphic Design`,
        price: 250,
        unit: `per project`,
        turnaround: `2 days`,
        rating: 4.7,
        reviewsCount: 9,
        featured: false,
        description: `Original vector emblem, color palette, and social avatar suite tailored for student clubs, technical societies, and graduation teams.`,
        deliverables: [`SVG & PNG transparent logos`, `Color & font mini-guide`, `3 initial concepts`],
        provider: {
          name: `Ziad Fathy`,
          department: `Information Technology — Second Level`,
          email: `ziad.fathy@batu.edu.eg`,
          location: `Student Union Room 12`,
          officeHours: `Tue & Thu, 10:00 AM – 2:00 PM`,
          responseTime: `Within 2 hours`,
          completedOrders: 11,
          bio: `Visual designer crafting memorable geometric marks for campus communities.`
        },
        reviews: [
          { author: `Mariam H.`, note: `Minimalist badge looked awesome on our club hoodies and website.`, rating: 5 }
        ]
      },
      {
        id: `srv-calc-math`,
        title: `Calculus II & Engineering Math Review Sessions`,
        category: `Tutoring`,
        price: 130,
        unit: `per hour`,
        turnaround: `Same day`,
        rating: 4.8,
        reviewsCount: 18,
        featured: false,
        description: `Focused exam preparation covering integration techniques, differential equations, matrices, and step-by-step solved past-paper drills.`,
        deliverables: [`Solved worksheet packet`, `Formula summary sheet`, `60-min interactive Q&A`],
        provider: {
          name: `Nada Ibrahim`,
          department: `Renewable Energy — Third Level`,
          email: `nada.ibrahim@batu.edu.eg`,
          location: `Building A — Quiet Study Zone`,
          officeHours: `Sun & Tue, 10:30 AM – 2:30 PM`,
          responseTime: `Within 30 mins`,
          completedOrders: 25,
          bio: `Peer math tutor breaking down complex engineering calculus into repeatable steps.`
        },
        reviews: [
          { author: `Karim T.`, note: `Boosted my midterm confidence with clear step-by-step examples.`, rating: 5 }
        ]
      },
      {
        id: `srv-a1-plotting`,
        title: `A3 / A1 Engineering Blueprint & Color Poster Printing`,
        category: `Printing & Binding`,
        price: 45,
        unit: `per sheet`,
        turnaround: `4 hours`,
        rating: 4.7,
        reviewsCount: 15,
        featured: false,
        description: `Large-format crisp line plotting for CAD schematics, architecture layouts, and graduation project showcase posters on matte coated paper.`,
        deliverables: [`140gsm matte coated sheet`, `Exact scale verification`, `Protective cardboard tube`],
        provider: {
          name: `Mostafa Khalil`,
          department: `Mechatronics — Second Level`,
          email: `mostafa.khalil@batu.edu.eg`,
          location: `Engineering Annex — Print Counter`,
          officeHours: `Sun – Thu, 9:30 AM – 3:30 PM`,
          responseTime: `Under 30 mins`,
          completedOrders: 20,
          bio: `Large-format student print operator supporting engineering and design exhibitions.`
        },
        reviews: [
          { author: `Ahmed G.`, note: `Crisp lines and accurate colors for our project expo poster.`, rating: 5 }
        ]
      },
      {
        id: `srv-eng-proof`,
        title: `Technical English Proofreading & Lab Report Review`,
        category: `Writing & Slides`,
        price: 100,
        unit: `per project`,
        turnaround: `24 hours`,
        rating: 4.9,
        reviewsCount: 13,
        featured: true,
        description: `Grammar, clarity, and structure editing for English technical reports, project abstracts, and student CVs without altering your authentic technical voice.`,
        deliverables: [`Tracked-changes document`, `Clean final copy`, `Abstract polish notes`],
        provider: {
          name: `Farah El-Shenawy`,
          department: `Information Technology — Fourth Level`,
          email: `farah.shenawy@batu.edu.eg`,
          location: `Online or Central Library`,
          officeHours: `Mon – Thu, 11:00 AM – 4:00 PM`,
          responseTime: `Within 1 hour`,
          completedOrders: 18,
          bio: `Senior IT student helping peers write concise, publication-grade English documentation.`
        },
        reviews: [
          { author: `Salma E.`, note: `Made our project abstract concise and professional overnight.`, rating: 5 }
        ]
      }
    ];

    const DEFAULT_REQUESTS = [
      {
        id: `REQ-2026-1042`,
        serviceId: `srv-web-tutor`,
        serviceTitle: `Web Development I & Responsive HTML/CSS/JS Tutoring`,
        studentName: `Tariq Mansour`,
        email: `tariq.mansour@batu.edu.eg`,
        date: `2026-12-09`,
        quantity: 2,
        total: 300,
        handoff: `Campus Library / Lab Meetup`,
        status: `Confirmed`
      },
      {
        id: `REQ-2026-1039`,
        serviceId: `srv-laser-print`,
        serviceTitle: `High-Speed Laser Printing & Spiral Binding`,
        studentName: `Laila Mahmoud`,
        email: `laila.mahmoud@batu.edu.eg`,
        date: `2026-12-08`,
        quantity: 45,
        total: 90,
        handoff: `Campus Library / Lab Meetup`,
        status: `Ready for Pickup`
      }
    ];

    let appState = {
      activePage: `home`,
      selectedServiceId: `srv-web-tutor`,
      searchQuery: ``,
      activeCategory: `All`,
      sortBy: `featured`,
      customServices: [],
      requests: [...DEFAULT_REQUESTS],
      contactMessages: [],
      users: [
        {
          name: `Demo Student`,
          email: `demo.student@batu.edu.eg`,
          studentId: `20240100`,
          department: `Information Technology`,
          level: `Second Level`,
          password: `student123`
        }
      ],
      currentUser: null
    };

    const PAGE_FILES = {
      home: `index.html`,
      services: `services.html`,
      details: `details.html`,
      request: `request.html`,
      "add-service": `add-service.html`,
      categories: `categories.html`,
      about: `about.html`,
      contact: `contact.html`,
      login: `login.html`,
      register: `register.html`
    };
    const APP_STATE_KEY = `techcampus-market-state`;

    function escapeHtml(str) {
      if (str === null || str === undefined) return ``;
      return String(str)
        .replace(/&/g, `&amp;`)
        .replace(/</g, `&lt;`)
        .replace(/>/g, `&gt;`)
        .replace(/"/g, `&quot;`)
        .replace(/'/g, `&#39;`);
    }

    function getAllServices() {
      return [...appState.customServices, ...BASE_SERVICES];
    }

    function getServiceById(id) {
      const list = getAllServices();
      return list.find(function (s) { return s.id === id; }) || list[0];
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
    }

    async function persistAppState() {
      persistSessionAppState();
      if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
        try {
          await window.notebookAppApi.setAppState(appState);
        } catch (err) {
          /* Ignore storage errors gracefully */
        }
      }
    }

    function persistSessionAppState() {
      try {
        window.sessionStorage.setItem(APP_STATE_KEY, JSON.stringify(appState));
      } catch (err) {
        if (err.name !== `SecurityError`) {
          console.warn(`Unable to preserve marketplace state between pages.`, err);
        }
      }
    }

    function restoreAppState(saved) {
      if (!saved || typeof saved !== `object`) return;
      if (Array.isArray(saved.customServices)) appState.customServices = saved.customServices;
      if (Array.isArray(saved.requests)) appState.requests = saved.requests;
      if (Array.isArray(saved.contactMessages)) appState.contactMessages = saved.contactMessages;
      if (Array.isArray(saved.users) && saved.users.length > 0) appState.users = saved.users;
      if (saved.currentUser) appState.currentUser = saved.currentUser;
      if (typeof saved.selectedServiceId === `string`) appState.selectedServiceId = saved.selectedServiceId;
      if (typeof saved.searchQuery === `string`) appState.searchQuery = saved.searchQuery;
      if (typeof saved.activeCategory === `string`) appState.activeCategory = saved.activeCategory;
      if (typeof saved.sortBy === `string`) appState.sortBy = saved.sortBy;
    }

    const ICON_CONTENT = {
      layers: `<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>`,
      menu: `<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>`,
      "arrow-left": `<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`,
      "check-circle-2": `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
      search: `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>`,
      "clipboard-check": `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><path d="m9 14 2 2 4-4"/>`,
      users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
      "map-pin": `<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`,
      clock: `<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
      mail: `<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>`,
      "book-open": `<path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1Z"/>`,
      palette: `<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2a10 10 0 1 0 10 10c0-1.1-.9-2-2-2h-2.1a2 2 0 0 1-1.4-3.4A2 2 0 0 0 15.1 3H12Z"/>`,
      printer: `<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>`,
      "code-2": `<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>`,
      cpu: `<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>`,
      "file-text": `<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M8 9h2"/>`,
      star: `<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.107 4.267a2 2 0 0 0 1.506 1.094l4.71.684a.53.53 0 0 1 .294.904l-3.408 3.32a2 2 0 0 0-.575 1.77l.804 4.69a.53.53 0 0 1-.77.56l-4.214-2.216a2 2 0 0 0-1.862 0l-4.214 2.216a.53.53 0 0 1-.77-.56l.804-4.69a2 2 0 0 0-.575-1.77l-3.408-3.32a.53.53 0 0 1 .294-.904l4.71-.684a2 2 0 0 0 1.506-1.094z"/>`,
      "user-check": `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>`,
      "search-x": `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="m9 9 4 4"/><path d="m13 9-4 4"/>`
    };

    function refreshIcons() {
      document.querySelectorAll(`i[data-lucide]`).forEach(function (placeholder) {
        const iconName = placeholder.getAttribute(`data-lucide`);
        const content = ICON_CONTENT[iconName];
        if (!content) throw new Error(`Unknown icon: ${iconName}`);

        const icon = document.createElementNS(`http://www.w3.org/2000/svg`, `svg`);
        icon.setAttribute(`xmlns`, `http://www.w3.org/2000/svg`);
        icon.setAttribute(`width`, `24`);
        icon.setAttribute(`height`, `24`);
        icon.setAttribute(`viewBox`, `0 0 24 24`);
        icon.setAttribute(`fill`, `none`);
        icon.setAttribute(`stroke`, `currentColor`);
        icon.setAttribute(`stroke-width`, `2`);
        icon.setAttribute(`stroke-linecap`, `round`);
        icon.setAttribute(`stroke-linejoin`, `round`);
        icon.setAttribute(`class`, `lucide lucide-${iconName}`);
        Array.from(placeholder.attributes).forEach(function (attribute) {
          if (attribute.name !== `data-lucide` && attribute.name !== `class`) {
            icon.setAttribute(attribute.name, attribute.value);
          }
        });
        if (placeholder.hasAttribute(`class`)) {
          icon.classList.add(...placeholder.className.split(/\s+/).filter(Boolean));
        }
        icon.innerHTML = content;
        placeholder.replaceWith(icon);
      });
    }

    function toggleMobileMenu() {
      const drawer = document.getElementById(`mobile-drawer`);
      const btn = document.getElementById(`mobile-menu-toggle`);
      if (!drawer || !btn) return;
      const isOpen = drawer.classList.toggle(`open`);
      btn.setAttribute(`aria-expanded`, isOpen ? `true` : `false`);
    }

    function closeMobileMenu() {
      const drawer = document.getElementById(`mobile-drawer`);
      const btn = document.getElementById(`mobile-menu-toggle`);
      if (drawer) drawer.classList.remove(`open`);
      if (btn) btn.setAttribute(`aria-expanded`, `false`);
    }

    function navigateTo(pageId, options) {
      const target = Object.prototype.hasOwnProperty.call(PAGE_FILES, pageId) ? pageId : `home`;

      if (options && options.serviceId) {
        appState.selectedServiceId = options.serviceId;
      }
      if (options && typeof options.category === `string`) {
        appState.activeCategory = options.category;
      }

      appState.activePage = target;
      closeMobileMenu();
      if (document.body.dataset.page !== target) {
        const destination = new URL(PAGE_FILES[target], window.location.href);
        if (options && options.serviceId) destination.searchParams.set(`serviceId`, options.serviceId);
        if (options && typeof options.category === `string`) destination.searchParams.set(`category`, options.category);
        persistAppState();
        window.location.assign(destination.href);
        return;
      }

      const sections = document.querySelectorAll(`.view-section`);
      sections.forEach(function (sec) {
        sec.classList.toggle(`active`, sec.id === `view-` + target);
      });

      const navButtons = document.querySelectorAll(`.nav-link[data-page]`);
      navButtons.forEach(function (btn) {
        const isCurrent = btn.getAttribute(`data-page`) === target;
        btn.classList.toggle(`active`, isCurrent);
        if (isCurrent) {
          btn.setAttribute(`aria-current`, `page`);
        } else {
          btn.removeAttribute(`aria-current`);
        }
      });

      renderCurrentView(target);
      window.scrollTo({ top: 0, behavior: `smooth` });
      persistAppState();
    }

    function renderCurrentView(page) {
      renderHeaderAuth();
      if (page === `home`) renderHomeView();
      if (page === `services`) renderServicesView();
      if (page === `details`) renderDetailsView();
      if (page === `request`) renderRequestView();
      if (page === `add-service`) renderAddServiceView();
      if (page === `categories`) renderCategoriesView();
      if (page === `contact`) renderContactTickets();
      refreshIcons();
    }

    function renderHeaderAuth() {
      const container = document.getElementById(`header-auth-area`);
      if (!container) return;

      if (appState.currentUser) {
        const initials = appState.currentUser.name
          .split(` `)
          .slice(0, 2)
          .map(function (w) { return w.charAt(0).toUpperCase(); })
          .join(``);
        container.innerHTML = `
          <div class="user-pill">
            <span class="user-avatar" aria-hidden="true">${escapeHtml(initials || `S`)}</span>
            <span class="hide-sm">${escapeHtml(appState.currentUser.name)}</span>
            <button type="button" class="link-more" style="min-height:32px;padding:0 var(--space-xs);font-size:0.8125rem;" onclick="logoutUser()">Sign out</button>
          </div>
        `;
      } else {
        const loginActive = appState.activePage === `login` ? `active` : ``;
        const regActive = appState.activePage === `register` ? `btn-primary` : `btn-secondary`;
        container.innerHTML = `
          <button type="button" class="nav-link ${loginActive}" data-page="login" onclick="navigateTo('login')">Login</button>
          <button type="button" class="btn ${regActive} btn-sm" onclick="navigateTo('register')">Register</button>
        `;
      }
    }

    function createServiceCardHtml(srv) {
      return `
        <div class="card-wrapper">
          <article class="tile compact clickable service-card" onclick="openServiceDetails('${escapeHtml(srv.id)}')">
            <div>
              <div class="service-top" style="margin-bottom: var(--space-sm);">
                <span class="chip">${escapeHtml(srv.category)}</span>
                <span class="rating-badge" aria-label="Rated ${srv.rating} out of 5">
                  <span class="rating-star" aria-hidden="true"><i data-lucide="star" style="width:14px;height:14px;fill:currentColor;"></i></span>
                  <span>${Number(srv.rating).toFixed(1)}</span>
                  <span style="color: var(--on-surface-variant); font-weight: 400;">(${srv.reviewsCount})</span>
                </span>
              </div>
              <h3 class="service-title">${escapeHtml(srv.title)}</h3>
              <p class="service-desc" style="margin-top: var(--space-sm);">${escapeHtml(srv.description)}</p>
            </div>

            <div>
              <div class="provider-line" style="margin-bottom: var(--space-sm);">
                <i data-lucide="user-check" style="width:14px;height:14px;" aria-hidden="true"></i>
                <span>${escapeHtml(srv.provider.name)} · ${escapeHtml(srv.turnaround)}</span>
              </div>
              <div class="service-meta">
                <div>
                  <span class="price-figure">${escapeHtml(srv.price)} EGP</span>
                  <span class="price-unit">/ ${escapeHtml(srv.unit)}</span>
                </div>
                <div class="service-actions" onclick="event.stopPropagation()">
                  <button type="button" class="btn btn-secondary btn-sm" onclick="openServiceDetails('${escapeHtml(srv.id)}')">Details</button>
                  <button type="button" class="btn btn-primary btn-sm" onclick="requestSpecificService('${escapeHtml(srv.id)}')">Request</button>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    }

    function openServiceDetails(serviceId) {
      navigateTo(`details`, { serviceId: serviceId });
    }

    function requestSpecificService(serviceId) {
      navigateTo(`request`, { serviceId: serviceId });
    }

    function openCategoryServices(categoryName) {
      appState.searchQuery = ``;
      navigateTo(`services`, { category: categoryName });
    }

    /* PAGE 1: HOME */
    function renderHomeView() {
      const all = getAllServices();
      const kpiServices = document.getElementById(`kpi-services-count`);
      const kpiProviders = document.getElementById(`kpi-providers-count`);
      const kpiRating = document.getElementById(`kpi-avg-rating`);
      const kpiRequests = document.getElementById(`kpi-requests-count`);

      const uniqueProviders = new Set(all.map(function (s) { return s.provider.name; }));
      const avgRating = all.reduce(function (sum, s) { return sum + Number(s.rating); }, 0) / Math.max(all.length, 1);

      if (kpiServices) kpiServices.textContent = String(all.length);
      if (kpiProviders) kpiProviders.textContent = String(uniqueProviders.size);
      if (kpiRating) kpiRating.textContent = avgRating.toFixed(1);
      if (kpiRequests) kpiRequests.textContent = String(36 + appState.requests.length);

      const featuredGrid = document.getElementById(`home-featured-grid`);
      if (featuredGrid) {
        const featured = all.filter(function (s) { return s.featured; }).slice(0, 6);
        featuredGrid.innerHTML = featured.map(createServiceCardHtml).join(``);
      }

      const catGrid = document.getElementById(`home-categories-grid`);
      if (catGrid) {
        catGrid.innerHTML = CATEGORIES.map(function (cat) {
          const count = all.filter(function (s) { return s.category === cat.name; }).length;
          return `
            <article class="tile compact clickable" onclick="openCategoryServices('${escapeHtml(cat.name)}')">
              <div class="service-top" style="margin-bottom: var(--space-sm);">
                <span class="chip">${count} ${count === 1 ? `service` : `services`}</span>
                <i data-lucide="${escapeHtml(cat.icon)}" style="width:20px;height:20px;color:var(--primary);" aria-hidden="true"></i>
              </div>
              <h3 class="service-title">${escapeHtml(cat.name)}</h3>
              <p class="service-desc" style="margin: var(--space-xs) 0 var(--space-md);">${escapeHtml(cat.summary)}</p>
              <button type="button" class="link-more" style="padding-left:0;" onclick="event.stopPropagation(); openCategoryServices('${escapeHtml(cat.name)}')">Browse ${escapeHtml(cat.name)}</button>
            </article>
          `;
        }).join(``);
      }
    }

    /* PAGE 2: SERVICES LIST / SEARCH */
    function handleServiceSearch(val) {
      appState.searchQuery = val;
      renderServicesCatalog();
    }

    function handleServiceSort(val) {
      appState.sortBy = val;
      renderServicesCatalog();
    }

    function setCategoryFilter(catName) {
      appState.activeCategory = catName;
      renderServicesView();
    }

    function resetServiceFilters() {
      appState.searchQuery = ``;
      appState.activeCategory = `All`;
      appState.sortBy = `featured`;
      renderServicesView();
    }

    function renderServicesView() {
      const searchInput = document.getElementById(`services-search-input`);
      const sortSelect = document.getElementById(`services-sort-select`);
      const chipContainer = document.getElementById(`services-category-chips`);

      if (searchInput) searchInput.value = appState.searchQuery;
      if (sortSelect) sortSelect.value = appState.sortBy;

      if (chipContainer) {
        const allCats = [`All`].concat(CATEGORIES.map(function (c) { return c.name; }));
        chipContainer.innerHTML = allCats.map(function (cat) {
          const activeClass = appState.activeCategory === cat ? `active` : ``;
          return `<button type="button" class="filter-chip ${activeClass}" onclick="setCategoryFilter('${escapeHtml(cat)}')">${escapeHtml(cat)}</button>`;
        }).join(``);
      }

      renderServicesCatalog();
    }

    function renderServicesCatalog() {
      const grid = document.getElementById(`services-catalog-grid`);
      const summary = document.getElementById(`services-results-summary`);
      if (!grid) return;

      const query = appState.searchQuery.trim().toLowerCase();
      let list = getAllServices().filter(function (srv) {
        const matchesCat = appState.activeCategory === `All` || srv.category === appState.activeCategory;
        if (!matchesCat) return false;
        if (!query) return true;
        const haystack = [
          srv.title,
          srv.category,
          srv.description,
          srv.provider.name,
          srv.provider.department
        ].join(` `).toLowerCase();
        return haystack.indexOf(query) >= 0;
      });

      if (appState.sortBy === `price-asc`) {
        list.sort(function (a, b) { return a.price - b.price; });
      } else if (appState.sortBy === `price-desc`) {
        list.sort(function (a, b) { return b.price - a.price; });
      } else if (appState.sortBy === `rating-desc`) {
        list.sort(function (a, b) { return b.rating - a.rating; });
      } else {
        list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
      }

      if (summary) {
        summary.textContent = `Showing ${list.length} ${list.length === 1 ? `service` : `services`}` +
          (appState.activeCategory !== `All` ? ` in ${appState.activeCategory}` : ``) +
          (query ? ` matching “${appState.searchQuery.trim()}”` : ``);
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <i data-lucide="search-x" style="width:32px;height:32px;color:var(--on-surface-variant);" aria-hidden="true"></i>
            <h3>No student services match your filter</h3>
            <p>Try clearing your search keyword or switching back to all categories to view available student listings.</p>
            <button type="button" class="btn btn-primary" onclick="resetServiceFilters()">Show all services</button>
          </div>
        `;
        refreshIcons();
        return;
      }

      grid.innerHTML = list.map(createServiceCardHtml).join(``);
      refreshIcons();
    }

    /* PAGE 3: SERVICE DETAILS */
    function renderDetailsView() {
      const container = document.getElementById(`service-details-container`);
      if (!container) return;

      const srv = getServiceById(appState.selectedServiceId);
      const related = getAllServices()
        .filter(function (s) { return s.category === srv.category && s.id !== srv.id; })
        .slice(0, 3);

      const deliverablesHtml = (srv.deliverables || []).map(function (item) {
        return `
          <li>
            <i data-lucide="check-circle-2" class="check-icon" style="width:18px;height:18px;" aria-hidden="true"></i>
            <span>${escapeHtml(item)}</span>
          </li>
        `;
      }).join(``);

      const reviewsHtml = (srv.reviews && srv.reviews.length > 0)
        ? srv.reviews.map(function (rev) {
            return `
              <div style="padding-block: var(--space-sm); border-bottom: 1px solid var(--outline-variant);">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
                  <strong>${escapeHtml(rev.author)}</strong>
                  <span class="rating-badge">
                    <span class="rating-star" aria-hidden="true"><i data-lucide="star" style="width:14px;height:14px;fill:currentColor;"></i></span>
                    <span>${Number(rev.rating).toFixed(1)}</span>
                  </span>
                </div>
                <p style="margin:0;color:var(--on-surface-variant);font-size:0.9375rem;">${escapeHtml(rev.note)}</p>
              </div>
            `;
          }).join(``)
        : `<p style="color:var(--on-surface-variant);margin:0;">New student listing — be the first classmate to book and leave a review.</p>`;

      container.innerHTML = `
        <div class="two-col-grid">
          <div style="display:grid;gap:var(--space-lg);">
            <div class="tile">
              <div class="service-top" style="margin-bottom: var(--space-md);">
                <span class="chip">${escapeHtml(srv.category)}</span>
                <span class="rating-badge">
                  <span class="rating-star" aria-hidden="true"><i data-lucide="star" style="width:15px;height:15px;fill:currentColor;"></i></span>
                  <span>${Number(srv.rating).toFixed(1)} (${srv.reviewsCount} reviews)</span>
                </span>
              </div>
              <h1 id="details-title" class="section-heading" style="font-size: clamp(1.625rem, 1.3rem + 1vw, 2.25rem); margin-bottom: var(--space-md);">${escapeHtml(srv.title)}</h1>
              <p style="color:var(--on-surface-variant);font-size:1.0625rem;line-height:1.6;margin:0 0 var(--space-lg);max-width:65ch;">${escapeHtml(srv.description)}</p>

              <h3 style="font-family:var(--font-headline);margin:0 0 var(--space-sm);font-size:1.125rem;">What is included</h3>
              <ul class="check-list">${deliverablesHtml}</ul>
            </div>

            <div class="tile">
              <h3 style="font-family:var(--font-headline);margin:0 0 var(--space-sm);font-size:1.125rem;">Peer Reviews</h3>
              ${reviewsHtml}
            </div>
          </div>

          <aside style="display:grid;gap:var(--space-lg);">
            <div class="tile">
              <div style="color:var(--on-surface-variant);font-size:0.875rem;font-weight:500;">Student rate</div>
              <div style="margin:var(--space-xs) 0 var(--space-md);">
                <span class="price-figure" style="font-size:2.25rem;">${escapeHtml(srv.price)} EGP</span>
                <span class="price-unit">/ ${escapeHtml(srv.unit)}</span>
              </div>

              <div style="display:grid;gap:var(--space-sm);padding-block:var(--space-md);border-top:1px solid var(--outline-variant);border-bottom:1px solid var(--outline-variant);margin-bottom:var(--space-lg);font-size:0.9375rem;">
                <div style="display:flex;justify-content:space-between;gap:var(--space-sm);">
                  <span style="color:var(--on-surface-variant);">Turnaround</span>
                  <strong>${escapeHtml(srv.turnaround)}</strong>
                </div>
                <div style="display:flex;justify-content:space-between;gap:var(--space-sm);">
                  <span style="color:var(--on-surface-variant);">Response time</span>
                  <strong>${escapeHtml(srv.provider.responseTime)}</strong>
                </div>
                <div style="display:flex;justify-content:space-between;gap:var(--space-sm);">
                  <span style="color:var(--on-surface-variant);">Completed orders</span>
                  <strong>${escapeHtml(srv.provider.completedOrders)}</strong>
                </div>
              </div>

              <button type="button" class="btn btn-primary" style="width:100%;" onclick="requestSpecificService('${escapeHtml(srv.id)}')">
                Request This Service
              </button>
            </div>

            <div class="tile">
              <p class="eyebrow">Service provider</p>
              <h3 style="font-family:var(--font-headline);margin:0 0 var(--space-xs);font-size:1.25rem;">${escapeHtml(srv.provider.name)}</h3>
              <p style="color:var(--primary);font-weight:500;font-size:0.875rem;margin:0 0 var(--space-md);">${escapeHtml(srv.provider.department)}</p>
              <p style="color:var(--on-surface-variant);font-size:0.9375rem;margin:0 0 var(--space-md);">${escapeHtml(srv.provider.bio)}</p>

              <ul class="check-list" style="font-size:0.875rem;">
                <li>
                  <i data-lucide="mail" class="check-icon" style="width:16px;height:16px;color:var(--primary);" aria-hidden="true"></i>
                  <span>${escapeHtml(srv.provider.email)}</span>
                </li>
                <li>
                  <i data-lucide="map-pin" class="check-icon" style="width:16px;height:16px;color:var(--primary);" aria-hidden="true"></i>
                  <span>${escapeHtml(srv.provider.location)}</span>
                </li>
                <li>
                  <i data-lucide="clock" class="check-icon" style="width:16px;height:16px;color:var(--primary);" aria-hidden="true"></i>
                  <span>${escapeHtml(srv.provider.officeHours)}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        ${related.length > 0 ? `
          <div style="margin-top: var(--space-2xl);">
            <div class="section-header-row">
              <div>
                <h2 class="section-heading">More in ${escapeHtml(srv.category)}</h2>
              </div>
              <button type="button" class="link-more" onclick="openCategoryServices('${escapeHtml(srv.category)}')">Browse category</button>
            </div>
            <div class="card-grid">${related.map(createServiceCardHtml).join(``)}</div>
          </div>
        ` : ``}
      `;
    }

    /* PAGE 4: SERVICE REQUEST */
    function renderRequestView() {
      const selectEl = document.getElementById(`req-service-select`);
      if (selectEl) {
        const all = getAllServices();
        selectEl.innerHTML = all.map(function (s) {
          const selected = s.id === appState.selectedServiceId ? `selected` : ``;
          return `<option value="${escapeHtml(s.id)}" ${selected}>${escapeHtml(s.title)} (${s.price} EGP / ${escapeHtml(s.unit)})</option>`;
        }).join(``);
      }

      const dateInput = document.getElementById(`req-delivery-date`);
      if (dateInput && !dateInput.value) {
        dateInput.value = `2026-12-10`;
      }

      if (appState.currentUser) {
        const nameEl = document.getElementById(`req-student-name`);
        const emailEl = document.getElementById(`req-student-email`);
        const idEl = document.getElementById(`req-student-id`);
        if (nameEl && !nameEl.value) nameEl.value = appState.currentUser.name;
        if (emailEl && !emailEl.value) emailEl.value = appState.currentUser.email;
        if (idEl && !idEl.value) idEl.value = `${appState.currentUser.studentId} — ${appState.currentUser.department}`;
      }

      updateRequestEstimate();
      renderRecentRequests();
    }

    function handleRequestServiceChange(serviceId) {
      appState.selectedServiceId = serviceId;
      updateRequestEstimate();
    }

    function updateRequestEstimate() {
      const card = document.getElementById(`request-summary-card`);
      const qtyInput = document.getElementById(`req-quantity`);
      if (!card) return;

      const srv = getServiceById(appState.selectedServiceId);
      const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : `1`, 10) || 1);
      const total = srv.price * qty;

      card.innerHTML = `
        <p class="eyebrow">Booking summary</p>
        <h3 style="font-family:var(--font-headline);margin:0 0 var(--space-xs);font-size:1.25rem;">${escapeHtml(srv.title)}</h3>
        <p style="color:var(--on-surface-variant);font-size:0.875rem;margin:0 0 var(--space-md);">Provider: ${escapeHtml(srv.provider.name)} (${escapeHtml(srv.provider.department)})</p>
        <div style="display:grid;gap:var(--space-sm);padding-block:var(--space-md);border-top:1px solid var(--outline-variant);border-bottom:1px solid var(--outline-variant);font-size:0.9375rem;">
          <div style="display:flex;justify-content:space-between;">
            <span style="color:var(--on-surface-variant);">Unit rate</span>
            <span>${srv.price} EGP / ${escapeHtml(srv.unit)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span style="color:var(--on-surface-variant);">Quantity</span>
            <span>${qty}</span>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span style="color:var(--on-surface-variant);">Expected turnaround</span>
            <span>${escapeHtml(srv.turnaround)}</span>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:var(--space-md);">
          <span style="font-weight:500;">Estimated Total</span>
          <span class="price-figure">${total} EGP</span>
        </div>
      `;
    }

    function renderRecentRequests() {
      const listEl = document.getElementById(`recent-requests-list`);
      if (!listEl) return;

      if (appState.requests.length === 0) {
        listEl.innerHTML = `<p style="color:var(--on-surface-variant);margin:0;font-size:0.875rem;">No service requests submitted yet.</p>`;
        return;
      }

      listEl.innerHTML = appState.requests.slice(0, 4).map(function (req) {
        return `
          <div style="padding-block:var(--space-sm);border-bottom:1px solid var(--outline-variant);font-size:0.875rem;">
            <div style="display:flex;justify-content:space-between;gap:var(--space-sm);font-weight:600;">
              <span>${escapeHtml(req.id)}</span>
              <span class="chip" style="padding:2px 8px;">${escapeHtml(req.status)}</span>
            </div>
            <div style="color:var(--on-surface);margin-top:2px;">${escapeHtml(req.serviceTitle)}</div>
            <div style="color:var(--on-surface-variant);margin-top:2px;">${escapeHtml(req.studentName)} · ${req.total} EGP · Due ${escapeHtml(req.date)}</div>
          </div>
        `;
      }).join(``);
    }

    function setFieldValidation(inputId, errorId, message) {
      const input = document.getElementById(inputId);
      const err = document.getElementById(errorId);
      if (input) input.classList.toggle(`is-invalid`, Boolean(message));
      if (err) err.textContent = message || ``;
    }

    function submitServiceRequest(event) {
      event.preventDefault();
      const serviceSelect = document.getElementById(`req-service-select`);
      const nameEl = document.getElementById(`req-student-name`);
      const emailEl = document.getElementById(`req-student-email`);
      const idEl = document.getElementById(`req-student-id`);
      const dateEl = document.getElementById(`req-delivery-date`);
      const qtyEl = document.getElementById(`req-quantity`);
      const handoffEl = document.getElementById(`req-handoff`);
      const notesEl = document.getElementById(`req-notes`);
      const feedbackEl = document.getElementById(`request-form-feedback`);

      let valid = true;

      if (!serviceSelect || !serviceSelect.value) {
        setFieldValidation(`req-service-select`, `err-req-service`, `Select a student service from the list.`);
        valid = false;
      } else {
        setFieldValidation(`req-service-select`, `err-req-service`, ``);
      }

      if (!nameEl || nameEl.value.trim().length < 3) {
        setFieldValidation(`req-student-name`, `err-req-name`, `Enter your full name (at least 3 characters).`);
        valid = false;
      } else {
        setFieldValidation(`req-student-name`, `err-req-name`, ``);
      }

      if (!emailEl || !isValidEmail(emailEl.value)) {
        setFieldValidation(`req-student-email`, `err-req-email`, `Enter a valid university email address.`);
        valid = false;
      } else {
        setFieldValidation(`req-student-email`, `err-req-email`, ``);
      }

      if (!idEl || idEl.value.trim().length < 4) {
        setFieldValidation(`req-student-id`, `err-req-id`, `Include your Student ID and academic level.`);
        valid = false;
      } else {
        setFieldValidation(`req-student-id`, `err-req-id`, ``);
      }

      if (!dateEl || !dateEl.value) {
        setFieldValidation(`req-delivery-date`, `err-req-date`, `Choose a target delivery date.`);
        valid = false;
      } else {
        setFieldValidation(`req-delivery-date`, `err-req-date`, ``);
      }

      const qtyVal = qtyEl ? parseInt(qtyEl.value, 10) : 0;
      if (!qtyVal || qtyVal < 1) {
        setFieldValidation(`req-quantity`, `err-req-qty`, `Quantity must be at least 1.`);
        valid = false;
      } else {
        setFieldValidation(`req-quantity`, `err-req-qty`, ``);
      }

      if (!notesEl || notesEl.value.trim().length < 15) {
        setFieldValidation(`req-notes`, `err-req-notes`, `Provide at least 15 characters describing your request.`);
        valid = false;
      } else {
        setFieldValidation(`req-notes`, `err-req-notes`, ``);
      }

      if (!valid) {
        if (feedbackEl) {
          feedbackEl.innerHTML = `<div class="status-banner error"><strong>Please fix the highlighted fields</strong> before sending your service request.</div>`;
        }
        return;
      }

      if (feedbackEl) feedbackEl.innerHTML = ``;

      const srv = getServiceById(serviceSelect.value);
      const refId = `REQ-2026-` + String(1043 + appState.requests.length);
      const newReq = {
        id: refId,
        serviceId: srv.id,
        serviceTitle: srv.title,
        studentName: nameEl.value.trim(),
        email: emailEl.value.trim(),
        date: dateEl.value,
        quantity: qtyVal,
        total: srv.price * qtyVal,
        handoff: handoffEl ? handoffEl.value : `Campus Library / Lab Meetup`,
        status: `Submitted`
      };

      appState.requests.unshift(newReq);
      persistAppState();
      renderRecentRequests();

      const modal = document.getElementById(`request-success-modal`);
      const modalBody = document.getElementById(`modal-success-body`);
      const modalSummary = document.getElementById(`modal-success-summary`);

      if (modalBody) {
        modalBody.textContent = `Reference ${refId} was sent to ${srv.provider.name} (${srv.provider.email}). Expect a reply within ${srv.provider.responseTime}.`;
      }
      if (modalSummary) {
        modalSummary.innerHTML = `
          <div style="display:grid;gap:6px;font-size:0.9375rem;">
            <div><strong>Service:</strong> ${escapeHtml(srv.title)}</div>
            <div><strong>Requester:</strong> ${escapeHtml(newReq.studentName)}</div>
            <div><strong>Delivery:</strong> ${escapeHtml(newReq.date)} · ${escapeHtml(newReq.handoff)}</div>
            <div><strong>Estimated Total:</strong> ${newReq.total} EGP (${newReq.quantity} × ${srv.price} EGP)</div>
          </div>
        `;
      }
      if (modal) modal.classList.add(`open`);

      if (notesEl) notesEl.value = ``;
      refreshIcons();
    }

    function resetRequestForm() {
      const form = document.getElementById(`service-request-form`);
      const feedbackEl = document.getElementById(`request-form-feedback`);
      if (form) form.reset();
      if (feedbackEl) feedbackEl.innerHTML = ``;
      [`req-service-select`, `req-student-name`, `req-student-email`, `req-student-id`, `req-delivery-date`, `req-quantity`, `req-notes`].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.classList.remove(`is-invalid`);
      });
      [`err-req-service`, `err-req-name`, `err-req-email`, `err-req-id`, `err-req-date`, `err-req-qty`, `err-req-notes`].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.textContent = ``;
      });
      renderRequestView();
    }

    function closeSuccessModal() {
      const modal = document.getElementById(`request-success-modal`);
      if (modal) modal.classList.remove(`open`);
    }

    function closeSuccessModalAndBrowse() {
      closeSuccessModal();
      navigateTo(`services`);
    }

    /* PAGE 5: ADD SERVICE */
    function renderAddServiceView() {
      const countBadge = document.getElementById(`custom-services-count-note`);
      if (countBadge) {
        const c = appState.customServices.length;
        countBadge.textContent = `${c} custom ${c === 1 ? `listing` : `listings`} posted`;
      }
      if (appState.currentUser) {
        const provEl = document.getElementById(`new-srv-provider`);
        const emailEl = document.getElementById(`new-srv-email`);
        const deptEl = document.getElementById(`new-srv-dept`);
        if (provEl && !provEl.value) provEl.value = appState.currentUser.name;
        if (emailEl && !emailEl.value) emailEl.value = appState.currentUser.email;
        if (deptEl && !deptEl.value) deptEl.value = `${appState.currentUser.department} — ${appState.currentUser.level}`;
      }
    }

    function submitNewService(event) {
      event.preventDefault();
      const titleEl = document.getElementById(`new-srv-title`);
      const catEl = document.getElementById(`new-srv-category`);
      const turnEl = document.getElementById(`new-srv-turnaround`);
      const priceEl = document.getElementById(`new-srv-price`);
      const unitEl = document.getElementById(`new-srv-unit`);
      const descEl = document.getElementById(`new-srv-desc`);
      const delivEl = document.getElementById(`new-srv-deliverables`);
      const provEl = document.getElementById(`new-srv-provider`);
      const emailEl = document.getElementById(`new-srv-email`);
      const deptEl = document.getElementById(`new-srv-dept`);
      const locEl = document.getElementById(`new-srv-location`);
      const feedbackEl = document.getElementById(`add-service-feedback`);

      let valid = true;

      if (!titleEl || titleEl.value.trim().length < 5) {
        setFieldValidation(`new-srv-title`, `err-new-title`, `Enter a descriptive service title (min 5 characters).`);
        valid = false;
      } else {
        setFieldValidation(`new-srv-title`, `err-new-title`, ``);
      }

      if (!catEl || !catEl.value) {
        setFieldValidation(`new-srv-category`, `err-new-category`, `Select a category for your listing.`);
        valid = false;
      } else {
        setFieldValidation(`new-srv-category`, `err-new-category`, ``);
      }

      if (!turnEl || turnEl.value.trim().length < 3) {
        setFieldValidation(`new-srv-turnaround`, `err-new-turnaround`, `Specify expected turnaround (e.g., 24 hours).`);
        valid = false;
      } else {
        setFieldValidation(`new-srv-turnaround`, `err-new-turnaround`, ``);
      }

      const priceVal = priceEl ? Number(priceEl.value) : 0;
      if (!priceVal || priceVal <= 0) {
        setFieldValidation(`new-srv-price`, `err-new-price`, `Enter a valid positive rate in EGP.`);
        valid = false;
      } else {
        setFieldValidation(`new-srv-price`, `err-new-price`, ``);
      }

      if (!descEl || descEl.value.trim().length < 20) {
        setFieldValidation(`new-srv-desc`, `err-new-desc`, `Write at least 20 characters explaining what is included.`);
        valid = false;
      } else {
        setFieldValidation(`new-srv-desc`, `err-new-desc`, ``);
      }

      if (!provEl || provEl.value.trim().length < 3) {
        setFieldValidation(`new-srv-provider`, `err-new-provider`, `Enter your student name.`);
        valid = false;
      } else {
        setFieldValidation(`new-srv-provider`, `err-new-provider`, ``);
      }

      if (!emailEl || !isValidEmail(emailEl.value)) {
        setFieldValidation(`new-srv-email`, `err-new-email`, `Enter a valid university email address.`);
        valid = false;
      } else {
        setFieldValidation(`new-srv-email`, `err-new-email`, ``);
      }

      if (!valid) {
        if (feedbackEl) {
          feedbackEl.innerHTML = `<div class="status-banner error"><strong>Missing or invalid fields.</strong> Check the highlighted inputs below.</div>`;
        }
        return;
      }

      const delivList = (delivEl && delivEl.value.trim())
        ? delivEl.value.split(`,`).map(function (d) { return d.trim(); }).filter(Boolean)
        : [`Direct student session`, `Digital or campus handoff`, `Follow-up support`];

      const newService = {
        id: `srv-custom-` + Date.now(),
        title: titleEl.value.trim(),
        category: catEl.value,
        price: priceVal,
        unit: unitEl ? unitEl.value : `per project`,
        turnaround: turnEl.value.trim(),
        rating: 5.0,
        reviewsCount: 1,
        featured: true,
        description: descEl.value.trim(),
        deliverables: delivList,
        provider: {
          name: provEl.value.trim(),
          department: (deptEl && deptEl.value.trim()) ? deptEl.value.trim() : `Information Technology — Second Level`,
          email: emailEl.value.trim(),
          location: (locEl && locEl.value.trim()) ? locEl.value.trim() : `Campus Central Library`,
          officeHours: `By appointment (Sun – Thu)`,
          responseTime: `Under 1 hour`,
          completedOrders: 1,
          bio: `Verified campus student offering peer expertise on TechCampus Market.`
        },
        reviews: []
      };

      appState.customServices.unshift(newService);
      appState.selectedServiceId = newService.id;
      persistAppState();

      const form = document.getElementById(`add-service-form`);
      if (form) form.reset();
      renderAddServiceView();

      if (feedbackEl) {
        feedbackEl.innerHTML = `
          <div class="status-banner success">
            <div>
              <strong>Service published!</strong> “${escapeHtml(newService.title)}” is now live in the marketplace.
              <div style="margin-top: var(--space-sm); display: flex; gap: var(--space-md); flex-wrap: wrap;">
                <button type="button" class="btn btn-primary btn-sm" onclick="openServiceDetails('${escapeHtml(newService.id)}')">View Listing</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="navigateTo('services')">Open Services Catalog</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    /* PAGE 6: CATEGORIES */
    function renderCategoriesView() {
      const grid = document.getElementById(`categories-explorer-grid`);
      if (!grid) return;

      const all = getAllServices();
      grid.innerHTML = CATEGORIES.map(function (cat) {
        const items = all.filter(function (s) { return s.category === cat.name; });
        const tagsHtml = cat.tags.map(function (t) {
          return `<span class="chip neutral">${escapeHtml(t)}</span>`;
        }).join(``);
        const previewsHtml = items.slice(0, 2).map(function (s) {
          return `
            <div style="display:flex;justify-content:space-between;gap:var(--space-sm);padding-block:6px;border-top:1px solid var(--outline-variant);font-size:0.875rem;">
              <span style="color:var(--on-surface);">${escapeHtml(s.title)}</span>
              <strong style="white-space:nowrap;">${s.price} EGP</strong>
            </div>
          `;
        }).join(``);

        return `
          <article class="tile compact clickable" style="display:flex;flex-direction:column;justify-content:space-between;gap:var(--space-md);" onclick="openCategoryServices('${escapeHtml(cat.name)}')">
            <div>
              <div class="service-top" style="margin-bottom:var(--space-sm);">
                <span class="chip">${items.length} ${items.length === 1 ? `listing` : `listings`}</span>
                <span style="font-size:0.8125rem;color:var(--on-surface-variant);font-weight:500;">${escapeHtml(cat.priceRange)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-xs);">
                <i data-lucide="${escapeHtml(cat.icon)}" style="width:22px;height:22px;color:var(--primary);" aria-hidden="true"></i>
                <h2 class="service-title" style="font-size:1.375rem;">${escapeHtml(cat.name)}</h2>
              </div>
              <p class="service-desc" style="margin-bottom:var(--space-md);">${escapeHtml(cat.summary)}</p>
              <div class="chip-bar" style="margin-bottom:var(--space-md);">${tagsHtml}</div>
            </div>
            <div>
              ${previewsHtml}
              <div style="margin-top:var(--space-sm);">
                <button type="button" class="link-more" style="padding-left:0;" onclick="event.stopPropagation(); openCategoryServices('${escapeHtml(cat.name)}')">Explore ${escapeHtml(cat.name)}</button>
              </div>
            </div>
          </article>
        `;
      }).join(``);
    }

    /* PAGE 8: CONTACT US */
    function renderContactTickets() {
      const list = document.getElementById(`contact-tickets-list`);
      if (!list) return;

      if (appState.currentUser) {
        const nameEl = document.getElementById(`contact-name`);
        const emailEl = document.getElementById(`contact-email`);
        if (nameEl && !nameEl.value) nameEl.value = appState.currentUser.name;
        if (emailEl && !emailEl.value) emailEl.value = appState.currentUser.email;
      }

      if (appState.contactMessages.length === 0) {
        list.innerHTML = `<p style="color:var(--on-surface-variant);margin:0;font-size:0.875rem;">No support tickets submitted in this session yet.</p>`;
        return;
      }

      list.innerHTML = appState.contactMessages.slice(0, 4).map(function (msg) {
        return `
          <div style="padding-block:var(--space-sm);border-bottom:1px solid var(--outline-variant);font-size:0.875rem;">
            <div style="display:flex;justify-content:space-between;font-weight:600;">
              <span>${escapeHtml(msg.ticketId)}</span>
              <span class="chip" style="padding:2px 8px;">Received</span>
            </div>
            <div style="margin-top:2px;">${escapeHtml(msg.topic)} — ${escapeHtml(msg.name)}</div>
          </div>
        `;
      }).join(``);
    }

    function submitContactForm(event) {
      event.preventDefault();
      const nameEl = document.getElementById(`contact-name`);
      const emailEl = document.getElementById(`contact-email`);
      const topicEl = document.getElementById(`contact-topic`);
      const msgEl = document.getElementById(`contact-message`);
      const feedbackEl = document.getElementById(`contact-form-feedback`);

      let valid = true;
      if (!nameEl || nameEl.value.trim().length < 2) {
        setFieldValidation(`contact-name`, `err-contact-name`, `Enter your name.`);
        valid = false;
      } else {
        setFieldValidation(`contact-name`, `err-contact-name`, ``);
      }

      if (!emailEl || !isValidEmail(emailEl.value)) {
        setFieldValidation(`contact-email`, `err-contact-email`, `Enter a valid email address.`);
        valid = false;
      } else {
        setFieldValidation(`contact-email`, `err-contact-email`, ``);
      }

      if (!topicEl || !topicEl.value) {
        setFieldValidation(`contact-topic`, `err-contact-topic`, `Select an inquiry topic.`);
        valid = false;
      } else {
        setFieldValidation(`contact-topic`, `err-contact-topic`, ``);
      }

      if (!msgEl || msgEl.value.trim().length < 15) {
        setFieldValidation(`contact-message`, `err-contact-message`, `Write at least 15 characters so our team can assist.`);
        valid = false;
      } else {
        setFieldValidation(`contact-message`, `err-contact-message`, ``);
      }

      if (!valid) {
        if (feedbackEl) {
          feedbackEl.innerHTML = `<div class="status-banner error"><strong>Form incomplete.</strong> Please correct the marked fields.</div>`;
        }
        return;
      }

      const ticketId = `SUP-` + String(201 + appState.contactMessages.length);
      appState.contactMessages.unshift({
        ticketId: ticketId,
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        topic: topicEl.value,
        message: msgEl.value.trim()
      });
      persistAppState();
      renderContactTickets();

      if (msgEl) msgEl.value = ``;
      if (topicEl) topicEl.value = ``;
      if (feedbackEl) {
        feedbackEl.innerHTML = `<div class="status-banner success"><div><strong>Support ticket ${escapeHtml(ticketId)} submitted.</strong> Our campus desk will respond within one academic day.</div></div>`;
      }
    }

    /* PAGE 9 & 10: LOGIN & REGISTER */
    function fillDemoLogin() {
      const emailEl = document.getElementById(`login-email`);
      const passEl = document.getElementById(`login-password`);
      if (emailEl) emailEl.value = `demo.student@batu.edu.eg`;
      if (passEl) passEl.value = `student123`;
    }

    function submitLoginForm(event) {
      event.preventDefault();
      const emailEl = document.getElementById(`login-email`);
      const passEl = document.getElementById(`login-password`);
      const feedbackEl = document.getElementById(`login-feedback`);

      let valid = true;
      if (!emailEl || !isValidEmail(emailEl.value)) {
        setFieldValidation(`login-email`, `err-login-email`, `Enter a valid university email.`);
        valid = false;
      } else {
        setFieldValidation(`login-email`, `err-login-email`, ``);
      }

      if (!passEl || passEl.value.length < 6) {
        setFieldValidation(`login-password`, `err-login-password`, `Password must be at least 6 characters.`);
        valid = false;
      } else {
        setFieldValidation(`login-password`, `err-login-password`, ``);
      }

      if (!valid) return;

      const emailLower = emailEl.value.trim().toLowerCase();
      const existing = appState.users.find(function (u) { return u.email.toLowerCase() === emailLower; });

      if (existing && existing.password !== passEl.value) {
        if (feedbackEl) {
          feedbackEl.innerHTML = `<div class="status-banner error"><strong>Incorrect password.</strong> Use the demo helper or verify your password.</div>`;
        }
        return;
      }

      const loggedUser = existing || {
        name: emailLower.split(`@`)[0].replace(/\./g, ` `),
        email: emailLower,
        studentId: `20240299`,
        department: `Information Technology`,
        level: `Second Level`
      };

      appState.currentUser = {
        name: loggedUser.name,
        email: loggedUser.email,
        studentId: loggedUser.studentId,
        department: loggedUser.department,
        level: loggedUser.level
      };
      persistAppState();
      renderHeaderAuth();

      if (feedbackEl) {
        feedbackEl.innerHTML = `
          <div class="status-banner success">
            <div>
              <strong>Signed in as ${escapeHtml(appState.currentUser.name)}.</strong> Your profile will auto-fill booking and service forms.
              <div style="margin-top:var(--space-sm);display:flex;gap:var(--space-sm);flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" onclick="navigateTo('services')">Explore Services</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="navigateTo('add-service')">Post a Service</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    function submitRegisterForm(event) {
      event.preventDefault();
      const nameEl = document.getElementById(`reg-name`);
      const emailEl = document.getElementById(`reg-email`);
      const idEl = document.getElementById(`reg-student-id`);
      const deptEl = document.getElementById(`reg-dept`);
      const levelEl = document.getElementById(`reg-level`);
      const passEl = document.getElementById(`reg-password`);
      const confirmEl = document.getElementById(`reg-confirm`);
      const termsEl = document.getElementById(`reg-terms`);
      const feedbackEl = document.getElementById(`register-feedback`);

      let valid = true;

      if (!nameEl || nameEl.value.trim().length < 3) {
        setFieldValidation(`reg-name`, `err-reg-name`, `Enter your full name (at least 3 characters).`);
        valid = false;
      } else {
        setFieldValidation(`reg-name`, `err-reg-name`, ``);
      }

      if (!emailEl || !isValidEmail(emailEl.value)) {
        setFieldValidation(`reg-email`, `err-reg-email`, `Enter a valid university email address.`);
        valid = false;
      } else {
        setFieldValidation(`reg-email`, `err-reg-email`, ``);
      }

      if (!idEl || idEl.value.trim().length < 4) {
        setFieldValidation(`reg-student-id`, `err-reg-id`, `Enter your Student ID.`);
        valid = false;
      } else {
        setFieldValidation(`reg-student-id`, `err-reg-id`, ``);
      }

      if (!passEl || passEl.value.length < 6) {
        setFieldValidation(`reg-password`, `err-reg-password`, `Password must be at least 6 characters.`);
        valid = false;
      } else {
        setFieldValidation(`reg-password`, `err-reg-password`, ``);
      }

      if (!confirmEl || confirmEl.value !== (passEl ? passEl.value : ``)) {
        setFieldValidation(`reg-confirm`, `err-reg-confirm`, `Passwords do not match.`);
        valid = false;
      } else {
        setFieldValidation(`reg-confirm`, `err-reg-confirm`, ``);
      }

      const termsErr = document.getElementById(`err-reg-terms`);
      if (!termsEl || !termsEl.checked) {
        if (termsErr) termsErr.textContent = `Please confirm the campus student guidelines.`;
        valid = false;
      } else if (termsErr) {
        termsErr.textContent = ``;
      }

      if (!valid) {
        if (feedbackEl) {
          feedbackEl.innerHTML = `<div class="status-banner error"><strong>Please check the highlighted registration fields.</strong></div>`;
        }
        return;
      }

      const newUser = {
        name: nameEl.value.trim(),
        email: emailEl.value.trim().toLowerCase(),
        studentId: idEl.value.trim(),
        department: deptEl ? deptEl.value : `Information Technology`,
        level: levelEl ? levelEl.value : `Second Level`,
        password: passEl.value
      };

      appState.users.push(newUser);
      appState.currentUser = {
        name: newUser.name,
        email: newUser.email,
        studentId: newUser.studentId,
        department: newUser.department,
        level: newUser.level
      };
      persistAppState();
      renderHeaderAuth();

      const form = document.getElementById(`register-form`);
      if (form) form.reset();

      if (feedbackEl) {
        feedbackEl.innerHTML = `
          <div class="status-banner success">
            <div>
              <strong>Account created!</strong> Welcome to TechCampus Market, ${escapeHtml(newUser.name)}.
              <div style="margin-top:var(--space-sm);display:flex;gap:var(--space-sm);flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" onclick="navigateTo('services')">Browse Services</button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="navigateTo('add-service')">Post Your First Service</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    function logoutUser() {
      appState.currentUser = null;
      persistAppState();
      renderHeaderAuth();
    }

    function resetDemoWorkspace(btn) {
      if (btn && btn.dataset.armed !== `true`) {
        btn.dataset.armed = `true`;
        btn.textContent = `Click again to confirm reset`;
        return;
      }
      if (btn) {
        btn.dataset.armed = `false`;
        btn.textContent = `Reset saved demo data`;
      }
      appState.customServices = [];
      appState.requests = [...DEFAULT_REQUESTS];
      appState.contactMessages = [];
      appState.currentUser = null;
      appState.searchQuery = ``;
      appState.activeCategory = `All`;
      appState.selectedServiceId = `srv-web-tutor`;
      persistAppState();
      navigateTo(`home`);
    }

    async function initApp() {
      try {
        const saved = window.sessionStorage.getItem(APP_STATE_KEY);
        if (saved) restoreAppState(JSON.parse(saved));
      } catch (err) {
        if (err.name !== `SecurityError`) {
          console.warn(`Unable to restore marketplace state from this tab.`, err);
        }
      }

      if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
        try {
          const saved = await window.notebookAppApi.getAppState();
          restoreAppState(saved);
        } catch (err) {
          /* Start cleanly with defaults */
        }
      }

      const currentPage = document.body.dataset.page || `home`;
      const params = new URLSearchParams(window.location.search);
      if (params.has(`serviceId`)) appState.selectedServiceId = params.get(`serviceId`);
      if (params.has(`category`)) appState.activeCategory = params.get(`category`);
      appState.activePage = currentPage;
      navigateTo(currentPage);

      if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
        window.notebookAppApi.notifyAppReady();
      }
    }

    window.addEventListener(`pagehide`, persistSessionAppState);

    document.addEventListener(`keydown`, function (e) {
      if (e.key === `Escape`) {
        closeSuccessModal();
      }
    });

    initApp();
