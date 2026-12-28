/* English version · edite aqui.
 *
 * data    : textos dos arquivos de dados (perfil, trajetória, projetos, certificados) por id ou por posição.
 * ui      : frases fixas da interface, "português exato": "inglês".
 * rules   : frases com números, como "11 aprendizados".
 * Se faltar tradução de uma frase, o site simplesmente mostra o português dela.
 */
(function () {
  "use strict";
  window.PORTFOLIO_I18N = window.PORTFOLIO_I18N || {};
  window.PORTFOLIO_I18N.en = {
    data: {
      owner: {role:"Junior Full Stack Developer", location:"Santo André, SP · Brazil", tagline:"Web applications from database to interface", bio:"I’m looking for my first junior full stack or back-end role. I build APIs with Node.js, NestJS and TypeScript, and interfaces with React and Next.js.", bioLong:"I’m from Santo André and earned my technical diploma in Systems Development at SENAI A. Jacob Lafer. I enjoy figuring out what happens behind the scenes, testing ideas and learning from others. I want to pursue a career in back-end development, and I also enjoy building user interfaces."},
      skillCategories: {"languages": "Programming Languages", "frameworks": "Frameworks, Runtimes & Platforms", "database": "Databases, Caching & ORM", "security": "Security & Authentication", "frontend": "Frontend & UI", "devops": "DevOps, CI/CD & Tools", "libraries": "Libraries & Testing", "devices": "Embedded & IoT", "architecture": "Architecture & Engineering Patterns", "ai": "Artificial Intelligence"},
      stats: [{label:"Experience · calendar years"},{label:"Projects and exercises"},{label:"Public commits · 12 months"}],
      skills: {architecture:["MVC", "OOP", "SOLID", "Design Patterns", "Clean Code", "Monorepo", "Multi-tenancy", "Microservices", "APIs REST", "JSON", "CSV", "TDD", "Scrum", "Design Thinking"]},
      timeline: [{
  "period": "Present",
  "company": "Looking for new opportunities",
  "role": "Full Stack or Back-End Development",
  "desc": "I’m seeking my first software development role to put the skills I have built through technical training and projects into practice. I want to contribute to a team, learn from real challenges and deliver useful, thoughtful solutions.",
  "achievements": []
},
        {period:"Nov/2025 – Present",role:"Operations Manager",company:"AXTRON.IO · Remote",desc:"At Axtron.IO, I lead a remote team producing digital advertising materials. I organize the workflow, assign tasks and follow deliveries through to completion, keeping the team aligned on priorities and deadlines.",achievements:["I align priorities and deadlines with the team, monitor progress and help resolve issues that could affect deliveries.","I guide new team members through production processes and support their transition to independent work."],stack:["Team management","Communication","Organization"]},
      ],
      education: [{
  "title": "Systems Development Technician",
  "school": "SENAI · A. Jacob Lafer",
  "year": "Jan/2025 – Dec/2026",
  "description": "During my technical training, I worked in teams on applications from database design to the user interface. For Nexly, my approved capstone, I helped connect scheduling, inventory and sales. One challenge was updating stock when a service was completed.",
  "achievements": [
    "I built catalog and rental features for ARQON using PHP and MySQL.",
    "I represented class 2IEDS in discussions with teachers.",
    "I won first place with Bulk in the startup ideation challenge at Santo André Technology Park."
  ]
},
        {title:"High School",school:"SESI 221",year:"Jan/2013 – Dec/2026",description:"I completed high school at SESI 221 while studying Systems Development at SENAI."},
        {title:"Advanced Computing",school:"All Net",year:"2023",description:"I learned to use Excel formulas, create Word documents and prepare PowerPoint presentations for everyday administrative work."}
      ],
      polyglot: { title: "Languages", subtitle: "Communication and learning", languages: [{ name: "Portuguese", level: "Native" }, { name: "English", level: "Basic · technical reading" }] },
      rarities: { legendary: { label: "Legendary", plural: "Legendary", note: "Main degree" }, epic: { label: "Epic", plural: "Epic", note: "Featured courses" }, uncommon: { label: "Uncommon", plural: "Uncommon", note: "Basic courses" } },
      projects: {
"coding-agent-harness": {
  "desc": "A workflow for Codex and Claude Code that connects MVP scoping to delivery review, with human direction and acceptance criteria.",
  "longDesc": "I created Coding Agent Harness to organize coding agents across software projects. It brings together profiles, skills and tools for scoping, implementation and verification.\n\nA local queue tracks dependencies, evidence and acceptance. The person responsible reviews decisions and results before proceeding.",
  "status": "Personal project",
  "categoryLabel": "Software engineering",
  "galleryLabels": [
    "Project presentation",
    "Human-directed workflow",
    "Engineering coverage"
  ],
  "mediaNote": "Repository captures and illustrations identified in the captions.",
  "case": {
    "role": "Orchestration structure and documentation",
    "team": "Personal project",
    "problem": "Multi-stage agent workflows need shared context, clear responsibilities and observable acceptance criteria.",
    "solution": "I organized a per-project workflow for Codex and Claude Code, with profiles and skills selected for the task.",
    "decisions": [
      "I separated essential skills from specialty packs so only the needed resources are activated.",
      "I documented skill provenance and hash checks, along with execution records, resumption and acceptance."
    ],
    "result": "The repository includes installation, queue operation and validation guides. Each run requires human review."
  }
},
"senai-bank": {
  "desc": "An academic mobile finance app with a dashboard, transactions and statements, built with React Native and SQLite.",
  "longDesc": "SENAI Bank simulates an educational banking workflow. The app includes email and PIN format validation, income and expense entry, statements and a balance dashboard.\n\nIts SQLite model connects customers, accounts and transactions. The documentation covers SQL queries and primary and foreign keys.",
  "status": "Academic project",
  "categoryLabel": "Mobile",
  "galleryLabels": [
    "Dashboard illustration based on the source code"
  ],
  "mediaNote": "Repository captures and illustrations identified in the captions.",
  "case": {
    "role": "Mobile interface and relational modeling",
    "team": "Academic project · SENAI",
    "problem": "The exercise calls for recording transactions and viewing account balances on a mobile interface.",
    "solution": "The app organizes access, the financial dashboard, transaction entry and statements into navigable screens.",
    "decisions": [
      "The data model relates customers, accounts and transactions through primary and foreign keys.",
      "SQLite stores data locally. The dashboard calculates income, expenses and balance from transactions."
    ],
    "result": "The repository documents Expo setup, tables and sample SQL queries. The dashboard image is an illustration based on the source code."
  }
},
"plano-testes-software": {
  "desc": "A test plan and GOT matrix for an e-commerce checkout, covering six discount, shipping and cart-validation scenarios.",
  "longDesc": "This exercise applies black-box testing to shopping cart totals. The plan identifies business rules, expected results and boundary cases.\n\nThe README records a Jest stage and subsequent fixes. In the version reviewed, the cart code still contains intentional faults and the referenced Jest suite is absent. The images preserve the documented history.",
  "status": "Academic exercise",
  "categoryLabel": "Software quality",
  "galleryLabels": [
    "Jest result recorded in the README",
    "Automated run recorded in the README",
    "Manual black-box execution",
    "Initial run with failures"
  ],
  "mediaNote": "Repository captures and illustrations identified in the captions.",
  "case": {
    "role": "Test planning and execution",
    "team": "Academic exercise",
    "problem": "Discount, shipping and rounding rules can produce incorrect totals at boundary values.",
    "solution": "I structured a test plan and GOT matrix to compare expected and actual results across six checkout scenarios.",
    "decisions": [
      "The cases cover the R$ 100 shipping boundary, the PROMO10 coupon, invalid input, rounding and paid shipping.",
      "The manual Node.js run logs results. The README images show the documented progression with Jest."
    ],
    "result": "The manual run of the reviewed version differed from expectations at the shipping boundary and for the discount. The referenced automated suite is absent from the repository."
  }
},
"sistemx": {
  "desc": "An academic inventory dashboard with an Express API, SQLite, stock indicators and total inventory value.",
  "longDesc": "Our SENAI technical-course team built SistemX to organize small-business inventory. The interface lists products, shows categories and highlights items with fewer than five units.\n\nThe Node.js server exposes routes to list, create and delete products. The interface also offers editing, which still requires a PUT route on the server.",
  "status": "Academic project",
  "categoryLabel": "Full Stack",
  "galleryLabels": [
    "SistemX inventory dashboard"
  ],
  "mediaNote": "Repository captures and illustrations identified in the captions.",
  "case": {
    "role": "Team development",
    "team": "Mariana F. Nascimento, Gustavo Barreto, Vinicius Vila Nova and Nicolas Tukaze",
    "problem": "Small inventories need a shared product list and clear low-stock indicators.",
    "solution": "Our team built a web dashboard connected to an Express API with SQLite persistence.",
    "decisions": [
      "The database stores each product's name, price, category and quantity.",
      "The interface calculates inventory value from price and quantity and flags stock below five units."
    ],
    "result": "The available code implements listing, creation and deletion. Editing is present in the interface and depends on the server's PUT route."
  }
},
"studentid": {
  "desc": "A mobile student-identification prototype with live form updates, background switching and field reset.",
  "longDesc": "I developed StudentID as an individual React Native and Expo exercise. The screen accepts a name and course and immediately displays the entered information.\n\nThe exercise uses native components, useState and StyleSheet. Controls change the background color and clear the fields.",
  "status": "Completed",
  "categoryLabel": "Mobile",
  "galleryLabels": [
    "StudentID interface capture",
    "Illustration of inputs and output"
  ],
  "mediaNote": "Repository captures and illustrations identified in the captions.",
  "case": {
    "role": "Mobile interface development",
    "team": "Individual exercise",
    "problem": "The exercise calls for a simple screen to identify a student and review entered information.",
    "solution": "I built a form with a live name and course preview, background switching and field reset.",
    "decisions": [
      "I used useState to synchronize input values and background color with the interface.",
      "I organized styles with StyleSheet and separated the color and reset actions."
    ],
    "result": "The README describes four functional checks for the form and buttons."
  }
},
"saeb": {
  "desc": "An academic PHP and MySQL school management system for student, guardian and meeting records.",
  "longDesc": "EscolaConecta adapts a repair-shop application to a school setting. It links students and guardians and organizes meeting schedules and history.\n\nThe dashboard shows totals and upcoming meetings. The documentation covers local XAMPP setup and identifies security limitations to address before public deployment.",
  "status": "Academic project",
  "categoryLabel": "Full Stack",
  "galleryLabels": [
    "Main dashboard",
    "Student records",
    "Guardians · details hidden",
    "Scheduling",
    "History",
    "Login screen"
  ],
  "mediaNote": "Project captures. Identification and contact details are hidden in the guardians image.",
  "case": {
    "role": "Web and database development",
    "team": "Academic project",
    "problem": "School staff need to consult related records and track scheduled meetings in one place.",
    "solution": "I adapted a PHP application to manage students, guardians and meetings with MySQL.",
    "decisions": [
      "The application uses PHP sessions and password hashing and verification functions.",
      "Main operations use prepared statements. The README identifies needed improvements in authorization, CSRF protection and encryption-key management."
    ],
    "result": "The repository includes the application, database structure and local setup instructions. This teaching version should not be used with real personal data."
  }
},
  "nexly": {
    "desc": "I developed APIs and business rules connecting scheduling, inventory and sales in a multi-tenant application.",
    "longDesc": "For my SENAI capstone, I focused on the backend using NestJS, TypeScript, Prisma and PostgreSQL.\n\nI implemented rules to deduct supplies when an appointment is completed and worked on authentication and tenant isolation.",
    "status": "Capstone passed",
    "categoryLabel": "Full Stack",
    "galleryLabels": [
      "Nexly dashboard with demo data",
      "Nexly appointment calendar with demo data",
      "Inventory management in Nexly with demo data",
      "Nexly point of sale with demo data"
    ],
    "mediaNote": "Product screens with fictional data.",
    "case": {
      "role": "Back-end development and API integration",
      "team": "NexusTech",
      "problem": "Separate schedules, sales and stock records make it hard to track supplies.",
      "solution": "We connected appointments to inventory and point of sale.",
      "decisions": [
        "We used PostgreSQL row-level security to isolate tenants.",
        "Completing a service deducts supplies from inventory. Staff can check remaining stock and record sales at the point of sale."
      ],
      "result": "The team passed the SENAI capstone."
    }
  },
  "arqon": {
    "desc": "Academic rental platform with catalog, authentication and administration, built in PHP and MySQL.",
    "longDesc": "ARQON was one of my first complete applications: a rental platform for luxury clothing and artifacts.\n\nThe academic project uses PHP with MVC architecture, MySQL and JavaScript. It includes a catalog, authentication and an admin panel.\n\nThis project is where I started to understand how important it is to organize requirements, routes and responsibilities before the code grows. The repository documents the implementation.",
    "status": "Completed",
    "categoryLabel": "Full Stack",
    "galleryLabels": [
      "ARQON platform home page",
      "ARQON clothing and artifacts catalog",
      "ARQON product page"
    ],
    "mediaNote": "Screens from the rental platform.",
    "case": {
      "role": "Full Stack development",
      "team": "",
      "problem": "Rental customers and administrators need access to the same catalog.",
      "solution": "I built catalog filters, a checkout flow and an admin dashboard.",
      "decisions": [
        "I separated controllers and models using PHP MVC.",
        "The storefront and admin panel share a MySQL catalog. Customers filter items and review their details before starting a rental."
      ],
      "result": "The academic project was completed."
    }
  },
  "zenith": {
    "desc": "I’m building a workspace for tasks, goals, routines and calendars.",
    "longDesc": "I wanted to plan tasks and appointments without switching between tools.\n\nI organized the Next.js frontend and NestJS API in one monorepo and integrated NexusAuth. The web, desktop and mobile clients are at different stages of development.",
    "status": "Personal project · In development",
    "categoryLabel": "Full Stack",
    "galleryLabels": ["Early prototype · Home", "Early prototype · Report", "Early prototype · Settings"],
      "case": {
      "role": "Full stack development",
      "team": "Solo project",
      "problem": "I wanted to plan tasks and appointments without switching between tools.",
      "solution": "I’m building a workspace for tasks, goals, routines and calendars.",
      "decisions": [
        "I organized the Next.js frontend and NestJS API in one monorepo and integrated NexusAuth.",
        "The inbox captures tasks before they have a date. Today brings tasks and routines together, while the weekly review highlights unfinished work."
      ],
      "result": "The web, desktop and mobile clients are at different stages of development."
    }
  },
  "nexusauth": {
    "desc": "I built an authentication and authorization service with NestJS, OAuth, JWT and session management.",
    "longDesc": "I wanted to avoid rebuilding sign-in and permissions for each application.\n\nI centralized sessions in NexusAuth and exposed public keys through a JWKS endpoint. Integrated APIs can validate tokens and enforce role-based permissions.",
    "status": "Personal project",
    "categoryLabel": "Backend",
    "case": {
      "role": "Back-end development",
      "team": "Solo project",
      "problem": "I wanted to avoid rebuilding sign-in and permissions for each application.",
      "solution": "I built an authentication and authorization service with NestJS, OAuth, JWT and session management.",
      "decisions": [
        "I centralized sessions in NexusAuth and exposed public keys through a JWKS endpoint.",
        "The SDK connects apps to a shared API. Sessions identify the tenant and user role. Webhooks notify connected apps of account events."
      ],
      "result": "Integrated APIs can validate tokens and enforce role-based permissions."
    }
  },
  "estudos-python": {
    "title": "Algorithms in Python",
    "desc": "Search and data structure exercises that go with my Python studies.",
    "longDesc": "Study repository based on the book Grokking Algorithms.\n\nIt holds binary search exercises, data organization and small experiments in Python. I use them to better understand the fundamentals behind real applications.",
    "status": "Ongoing study",
    "categoryLabel": "Backend",
    "galleryLabels": [
      "Illustration of binary search over a sorted list of numbers"
    ]
  },
  "cosmos": {
    "title": "Galaxy Portfolio",
    "desc": "My previous portfolio, with navigation through a galaxy drawn on Canvas 2D.",
    "longDesc": "This is the code of my previous portfolio.\n\nThe Home is an interactive galaxy on Canvas 2D, with navigation stars and a direct menu always available. The 3D cube on the About page revives my earlier portfolio. The site uses HTML, CSS and JavaScript, with shared components.\n\nIt also has an offline reading version and a printable professional summary.",
    "status": "Evolving",
    "categoryLabel": "Frontend",
    "galleryLabels": [
      "Interactive galaxy on the home page of this portfolio"
    ]
  },
  "keeper": {
    "title": "KEEPER",
    "desc": "Access control with plate reading, QR codes and facial verification.",
    "longDesc": "Access control with plate reading, QR codes and facial verification.\n\nI helped build the screens and integrate the employee app, gate terminal and admin dashboard.",
    "status": "Academic project",
    "categoryLabel": "Python",
    "case": {
      "role": "Full Stack development and integration",
      "team": "NexusTech",
      "problem": "Gate staff need to match a vehicle to employee authorization.",
      "solution": "We integrated plate recognition, QR codes and employee confirmation.",
      "decisions": [
        "We used SQLite to share records across three applications.",
        "The QR credential refreshes every 30 seconds. The gate matches the credential with the plate read by OCR. Administrators can review access logs."
      ],
      "result": "The dashboard lets administrators review access records."
    },
    "galleryLabels": [
      "Employee sign-in",
      "Administrator sign-in"
    ]
  },
  "apice": {
    "title": "Ápice",
    "desc": "Offline study planner with weekly goals.",
    "longDesc": "Offline study planner with weekly goals.\n\nI built Ápice to prioritize subjects, track study sessions and review progress for each profile.",
    "status": "Personal project",
    "categoryLabel": "React",
    "case": {
      "role": "Design and development",
      "team": "Solo",
      "problem": "I needed to plan study sessions without an internet connection.",
      "solution": "I combined weekly goals, focus sessions and reports by profile.",
      "decisions": [
        "I used Dexie to persist data in IndexedDB."
      ],
      "result": "I can log study sessions offline and export a backup."
    },
    "mediaNote": "App icon."
  },
  "bank24horas": {
    "title": "Bank24Horas",
    "desc": "Academic ATM simulation.",
    "longDesc": "Academic ATM simulation.\n\nThe project connects banking screens to PHP scripts and a database.",
    "status": "Academic project",
    "categoryLabel": "PHP"
  },
  "capital": {
    "title": "CAPITAL",
    "desc": "Personal finance dashboard in development.",
    "longDesc": "Personal finance dashboard in development.\n\nThe project separates the interface from the financial data API.",
    "status": "Personal project",
    "categoryLabel": "NestJS"
  },
  "isobara": {
    "title": "Isobara Weather",
    "desc": "I brought forecasts, air quality and INMET alerts together in a web dashboard and a command-line app.",
    "longDesc": "Comparing weather in two cities meant combining data from different sources.\n\nI separated API requests from data processing and used CSV for local history. My final Codédex Python project supports city comparisons and seven-day forecasts.",
    "status": "Personal project",
    "categoryLabel": "Python",
    "case": {
      "role": "Python and JavaScript development",
      "team": "Solo project",
      "problem": "Comparing weather in two cities meant combining data from different sources.",
      "solution": "I brought forecasts, air quality and INMET alerts together in a web dashboard and a command-line app.",
      "decisions": [
        "I separated API requests from data processing and used CSV for local history.",
        "The dashboard combines Open-Meteo forecasts, air quality estimates and INMET alerts. Favorites and the latest forecast stay in the browser."
      ],
      "result": "My final Codédex Python project supports city comparisons and seven-day forecasts."
    },
    "galleryLabels": [
      "Weather dashboard",
      "City comparison",
      "Search history"
    ]
  },
  "purple-talent": {
    "title": "Purple Talent",
    "desc": "Cybersecurity recruiting platform combining job openings, practical challenges and mentor reviews.",
    "longDesc": "Our Saga SENAI team developed a platform for the CTI Brasil talent program. Each opening combines a questionnaire with an optional case study reviewed by mentors.\n\nMentors can compare evidence and reasoning and record feedback. The team decides who moves forward.",
    "status": "Academic team project",
    "categoryLabel": "Full Stack",
    "galleryLabels": [
      "Activity dashboard",
      "CTF challenge catalog",
      "My applications",
      "Candidate dossier"
    ],
    "case": {
      "role": "Development",
      "team": "Saga SENAI · A. Jacob Lafer",
      "problem": "How can recruiters see how a candidate thinks beyond a challenge score?",
      "solution": "Our Saga SENAI team developed a platform for the CTI Brasil talent program. Each opening combines a questionnaire with an optional case study reviewed by mentors.",
      "decisions": [
        "The Flask application uses SQLite to store applications and track recruitment stages.",
        "Candidates can save drafts and review answers before submitting. Reviewers can consult each candidate’s history in a single dossier."
      ],
      "result": "Mentors can compare evidence and reasoning and record feedback. The team decides who moves forward."
    }
  },
  "nexustech": {
    "title": "NexusTech",
    "desc": "A collection of SENAI team projects.",
    "longDesc": "A collection of SENAI team projects.\n\nThe pages describe the projects and each member’s contributions.",
    "status": "Academic project",
    "categoryLabel": "Next.js"
  },
  "arduino": {
    "title": "Arduino",
    "desc": "Embedded systems experiments.",
    "longDesc": "Embedded systems experiments.\n\nThe code controls traffic lights and a pedestrian countdown.",
    "status": "Academic project",
    "categoryLabel": "Arduino"
  },
  "orbitek": {
    "title": "Orbitek",
    "desc": "Corporate registration for the União Química project.",
    "longDesc": "Corporate registration for the União Química project.\n\nThe forms connect the web interface to a database using PHP.",
    "status": "Academic project",
    "categoryLabel": "PHP"
  },
  "max-titanium": {
    "title": "Max Titanium",
    "desc": "Supplement storefront study.",
    "longDesc": "Supplement storefront study.\n\nI practiced arranging product images on a static page.",
    "status": "Study",
    "categoryLabel": "HTML"
  },
  "senai-pcd": {
    "title": "SENAI PCD",
    "desc": "Website about workplace inclusion.",
    "longDesc": "Website about workplace inclusion.\n\nI organized information about accessibility and employment opportunities on a web page.",
    "status": "Academic project",
    "categoryLabel": "HTML"
  },
  "sapiens": {
    "title": "SAPIENS",
    "desc": "Animated particle experiment.",
    "longDesc": "Animated particle experiment.\n\nI used JavaScript to configure the particles and display their count.",
    "status": "Study",
    "categoryLabel": "HTML"
  },
  "itau": {
    "title": "Itaú",
    "desc": "Academic banking interface prototype.",
    "longDesc": "Academic banking interface prototype.\n\nThe repository documents the proposed screens in a PDF.",
    "status": "Academic project",
    "categoryLabel": "PDF"
  },
  "estudos-java": {
    "title": "Java",
    "desc": "Java fundamentals exercises.",
    "longDesc": "Java fundamentals exercises.\n\nI practiced variables and text output through Codédex exercises.",
    "status": "Study",
    "categoryLabel": "Java"
  },
  "estudos-logica": {
    "title": "Programming logic",
    "desc": "Programming logic exercises.",
    "longDesc": "Programming logic exercises.\n\nThis collection tracks my algorithm and object orientation studies.",
    "status": "Study",
    "categoryLabel": "Portugol"
  },
  "estudos-nodejs": {
    "title": "Node.js",
    "desc": "API and data collection studies.",
    "longDesc": "API and data collection studies.\n\nThe collection includes a headline monitor and a product management app.",
    "status": "Study",
    "categoryLabel": "Node.js"
  },
  "estudos-php": {
    "title": "PHP",
    "desc": "Forms and persistence exercises.",
    "longDesc": "Forms and persistence exercises.\n\nI practiced authentication and record management in a library app.",
    "status": "Study",
    "categoryLabel": "PHP"
  },
  "html-css": {
    "title": "HTML and CSS",
    "desc": "Web pages and interface exercises.",
    "longDesc": "Web pages and interface exercises.\n\nI explored site layouts, calculators and Canvas animation.",
    "status": "Study",
    "categoryLabel": "HTML"
  },
  "python-fizzbuzz": {
    "title": "FizzBuzz",
    "desc": "Codédex divisibility exercise.",
    "longDesc": "Codédex divisibility exercise.\n\nI used a loop and conditions to detect multiples of three, five or both.",
    "status": "Study",
    "categoryLabel": "Python"
  },
  "estudos-javascript": {
    "playground": {
      "lang": "html",
      "files": [
        {
          "name": "index.html",
          "lang": "html",
          "code": "<h2>My list</h2>\r\n\r\n    <ul id=\"lista\"></ul>\r\n    \r\n    <button onclick=\"adicionarItem()\">Add item</button>\r\n\r\n    <script>\r\n        function adicionarItem() {\r\n            const lista = document.getElementById('lista');\r\n            const novoItem = document.createElement('li');\r\n            novoItem.textContent = 'New item';\r\n            lista.appendChild(novoItem);\r\n        }\r\n    </script>"
        }
      ]
    },
    "title": "Dynamic list",
    "desc": "DOM element creation exercise.",
    "longDesc": "DOM element creation exercise.\n\nClicking the button creates a new list item without reloading the page.",
    "status": "Study",
    "categoryLabel": "HTML"
  }
},
      projectTags: { "Algoritmos": "Algorithms", "Estruturas de dados": "Data structures", "Lógica": "Logic", "Terminal": "Terminal" },
      certs: {
  "sesi-221": {
    "title":"High School", "kind":"Certificate of completion", "school":"SESI 221", "place":"Santo André, SP",
    "period":"2026","statusLabel":"Completed","emblemRing":"HIGH SCHOOL · SESI 221 · ",
    "summary": "I completed high school at SESI 221 while studying Systems Development at SENAI, balancing schoolwork and team assignments.", "learned":[]
  },
  "senai": {
    "kind": "Technical diploma",
    "school": "SENAI · A. Jacob Lafer",
    "place": "Santo André, SP",
    "period": "Jan/2025 – Dec/2026",
    "statusLabel": "Completed",
    "title": "Systems Development Technician",
    "emblemRing": "SYSTEMS DEVELOPMENT TECHNICIAN · ",
    "summary": "At SENAI, I progressed from programming logic to building complete systems. I studied data structures, Python, web development and databases through exercises and team projects. I learned to divide tasks, integrate components and review work with classmates. For Nexly, my approved capstone, I worked on connecting scheduling, inventory and sales, including deducting supplies when an appointment is completed.",
    "learned": ["Programming logic", "Python", "Data structures", "HTML", "CSS", "JavaScript", "PHP and MVC", "MySQL", "Data modeling", "REST APIs", "Git and GitHub", "Scrum", "Teamwork", "Next.js and NestJS"],
    "photoCaptions": ["Nexly · capstone dashboard", "Nexly · scheduling", "Nexly · inventory", "Nexly · point of sale", "ARQON · catalog", "ARQON · product"]
  },
  "info-avancada": {
    "kind": "Short course",
    "school": "All Net",
    "place": "—",
    "period": "2023",
    "statusLabel": "Completed",
    "title": "Advanced Computing",
    "emblemRing": "ADVANCED COMPUTING · ",
    "summary": "At All Net, I learned to organize data and use formulas in Excel, prepare documents in Word and present information in PowerPoint for administrative work.",
    "learned": [
      "Word",
      "Excel and formulas",
      "PowerPoint",
      "Office procedures"
    ],
    "photoCaptions": []
  },
  "criacao-jogos": {
    "kind": "Short course",
    "school": "Gamers de Negócios",
    "place": "—",
    "period": "2024",
    "statusLabel": "Completed",
    "title": "Game Development",
    "emblemRing": "GAME DEVELOPMENT · ",
    "summary": "In the Game Development course at Gamers de Negócios, I studied programming logic through game creation. I practiced translating rules and player actions into sequences of instructions, organizing conditions, loops and game states. This foundation helped me structure interactions, challenges and game responses, identify errors and adjust behavior during testing.",
    "learned": [
      "Programming logic",
      "Algorithms and sequences",
      "Variables and game states",
      "Conditions and decision-making",
      "Loops",
      "Functions and code organization",
      "Events and player interaction",
      "Game rules and mechanics",
      "Testing and debugging"
    ],
    "photoCaptions": []
  },
  "codedex-python": {
    "kind": "Online course",
    "school": "Codédex",
    "place": "Online",
    "period": "Dec 2026",
    "statusLabel": "Completed",
    "title": "Python",
    "emblemRing": "PYTHON · ",
    "summary": "I completed the course with Isobara Weather, integrating weather services in Python and charting historical CSV data.",
    "learned": [
      "Python",
      "APIs and JSON",
      "CSV",
      "Automated testing"
    ],
    "photoCaptions": []
  },
  "codedex-js": {
    "kind": "Online course",
    "school": "Codédex",
    "place": "Online",
    "period": "2026",
    "statusLabel": "Completed",
    "title": "JavaScript",
    "emblemRing": "JAVASCRIPT · ",
    "summary": "I practiced JavaScript through interactive Codédex exercises. On the web, it lets interfaces respond to user actions.",
    "learned": [
      "JavaScript"
    ],
    "photoCaptions": []
  },
  "alinhamento-estrategico-aplicado-a-gestao": {
    "title": "Strategic Alignment in Management",
    "kind": "Additional course",
    "emblemRing": "STRATEGIC ALIGNMENT IN MANAGEMENT · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Aligning priorities and tasks is part of my role at Axtron.IO, where I coordinate team deliveries.",
    "learned": [],
    "photoCaptions": []
  },
  "cidadania-digital-e-uso-consciente-da-internet": {
    "title": "Digital Citizenship and Responsible Internet Use",
    "kind": "Additional course",
    "emblemRing": "DIGITAL CITIZENSHIP AND RESPONSIBLE INTERNET USE · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Digital citizenship includes assessing sources, protecting personal data and considering the impact of sharing information online.",
    "learned": [],
    "photoCaptions": []
  },
  "competencia-transversal-fundamentos-de-logistica": {
    "title": "Core Skills - Logistics Fundamentals",
    "kind": "Additional course",
    "emblemRing": "CORE SKILLS - LOGISTICS FUNDAMENTALS · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Logistics connects material flows with inventory control. Nexly illustrates this by recording supplies used during each appointment.",
    "learned": [],
    "photoCaptions": []
  },
  "competencia-transversal-logica-de-programacao": {
    "title": "Core Skills - Programming Logic",
    "kind": "Additional course",
    "emblemRing": "CORE SKILLS - PROGRAMMING LOGIC · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Breaking a problem into steps and defining conditions helps turn requirements into code. I practiced this reasoning in Portugol.",
    "learned": [],
    "photoCaptions": []
  },
  "competencia-transversal-seguranca-no-trabalho": {
    "title": "Core Skills - Workplace Safety",
    "kind": "Additional course",
    "emblemRing": "CORE SKILLS - WORKPLACE SAFETY · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Accident prevention starts with recognizing risks and sharing procedures with the team.",
    "learned": [],
    "photoCaptions": []
  },
  "design-thinking": {
    "title": "Design Thinking",
    "kind": "Additional course",
    "emblemRing": "DESIGN THINKING · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Understanding the intended user comes before defining a feature. Prototypes help test ideas and identify changes.",
    "learned": [],
    "photoCaptions": []
  },
  "desvendando-a-descarbonizacao": {
    "title": "Understanding Decarbonization",
    "kind": "Additional course",
    "emblemRing": "UNDERSTANDING DECARBONIZATION · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Decarbonization involves identifying sources of emissions and evaluating ways to reduce the environmental impact of production.",
    "learned": [],
    "photoCaptions": []
  },
  "desvendando-a-industria-4-0": {
    "title": "Understanding Industry 4.0",
    "kind": "Additional course",
    "emblemRing": "UNDERSTANDING INDUSTRY 4.0 · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Industry 4.0 connects software with physical processes through sensors, automation and data exchange.",
    "learned": [],
    "photoCaptions": []
  },
  "desvendando-data-centers": {
    "title": "Understanding Data Centers",
    "kind": "Additional course",
    "emblemRing": "UNDERSTANDING DATA CENTERS · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Servers, networks and storage support applications. Power and cooling are also essential to data center operations.",
    "learned": [],
    "photoCaptions": []
  },
  "desvendando-o-esg": {
    "title": "Understanding ESG",
    "kind": "Additional course",
    "emblemRing": "UNDERSTANDING ESG · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Environmental, social and governance criteria help assess how organizations make decisions and monitor their impact.",
    "learned": [],
    "photoCaptions": []
  },
  "empreender-senai": {
    "title": "SENAI Entrepreneurship",
    "kind": "Additional course",
    "emblemRing": "SENAI ENTREPRENEURSHIP · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Entrepreneurship starts with understanding a problem and who faces it. In the Bulk challenge, our team proposed a way to reduce food waste.",
    "learned": [],
    "photoCaptions": []
  },
  "excel-basico": {
    "title": "Excel Basics",
    "kind": "Additional course",
    "emblemRing": "EXCEL BASICS · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Spreadsheets help organize records, calculate values and compare data. These skills complement my advanced computing training.",
    "learned": [],
    "photoCaptions": []
  },
  "fluencia-fundamentos-da-inteligencia-artificial": {
    "title": "AI Literacy - Artificial Intelligence Fundamentals",
    "kind": "Additional course",
    "emblemRing": "AI LITERACY - ARTIFICIAL INTELLIGENCE FUNDAMENTALS · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Understanding the role of data and the limits of models helps determine when to use AI and how to review its output.",
    "learned": [],
    "photoCaptions": []
  },
  "fundamentos-da-gestao-de-projetos-aplicados-na-industria": {
    "title": "Industrial Project Management Fundamentals",
    "kind": "Additional course",
    "emblemRing": "INDUSTRIAL PROJECT MANAGEMENT FUNDAMENTALS · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Breaking work into milestones, assigning responsibilities and tracking deadlines connects planning with daily teamwork.",
    "learned": [],
    "photoCaptions": []
  },
  "geracao-de-valor-circular-e-modelos-de-negocios": {
    "title": "Circular Value Creation and Business Models",
    "kind": "Additional course",
    "emblemRing": "CIRCULAR VALUE CREATION AND BUSINESS MODELS · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Circular models keep products and materials in use longer. The Bulk proposal addresses this by helping prevent food waste.",
    "learned": [],
    "photoCaptions": []
  },
  "gestao-do-tempo": {
    "title": "Time Management",
    "kind": "Additional course",
    "emblemRing": "TIME MANAGEMENT · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "When coordinating my team, I prioritize requests, track deadlines and redistribute tasks as needed.",
    "learned": [],
    "photoCaptions": []
  },
  "por-dentro-da-computacao-quantica": {
    "title": "Introduction to Quantum Computing",
    "kind": "Additional course",
    "emblemRing": "INTRODUCTION TO QUANTUM COMPUTING · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Quantum computing explores ways to represent and process information that differ from classical bits.",
    "learned": [],
    "photoCaptions": []
  },
  "por-dentro-da-seguranca-cibernetica": {
    "title": "Introduction to Cybersecurity",
    "kind": "Additional course",
    "emblemRing": "INTRODUCTION TO CYBERSECURITY · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Authentication and authorization address different problems. In NexusAuth, I worked with sessions and role-based permissions to control access.",
    "learned": [],
    "photoCaptions": []
  },
  "etica-na-inteligencia-artificial": {
    "title": "Ethics in Artificial Intelligence",
    "kind": "Additional course",
    "emblemRing": "ETHICS IN ARTIFICIAL INTELLIGENCE · ",
    "school": "SENAI São Paulo",
    "statusLabel": "Completed",
    "summary": "Privacy, bias and human accountability matter when evaluating AI use and reviewing model outputs.",
    "learned": [],
    "photoCaptions": []
  },
  "ingles-10": {
    "title": "English 10",
    "kind": "Additional course",
    "emblemRing": "ENGLISH 10 · ",
    "school": "LinkedIn · Courses",
    "statusLabel": "Completed",
    "summary": "My focus in English is reading technical documentation, error messages and code examples.",
    "learned": [],
    "photoCaptions": []
  },
  "python-programming": {
    "title": "Python Programming",
    "kind": "Additional course",
    "emblemRing": "PYTHON PROGRAMMING · ",
    "school": "LinkedIn · Courses",
    "statusLabel": "Completed",
    "summary": "I use Python for algorithms and data processing. In Isobara Weather, Python connects API requests with local history.",
    "learned": [],
    "photoCaptions": []
  }
},
      recommendations: {
  "Paulo Camargo": {
    "role": "University lecturer at Anhanguera Educacional",
    "text": "In classroom projects, he demonstrates commitment, responsibility and close attention to requirements.",
    "relation": "Taught me at SENAI"
  },
  "Gustavo Barreto": {
    "role": "Student at SENAI São Paulo",
    "text": "One of the things I value most is his willingness to teach and help others.",
    "relation": "Reported to me at Axtron.IO"
  },
  "Diogo Nascimento": {
    "role": "Computer science teacher at Instituto J&F",
    "text": "Breno knows how to work in a team, interact with different audiences and communicate ideas clearly and respectfully, qualities that make a difference in any workplace.",
    "relation": "Taught me"
  },
  "Raul Porto Lopes": {
    "role": "Vocational instructor III at SENAI São Paulo and teaching assistant at Senac",
    "text": "He consistently showed commitment to his projects, working to deliver quality solutions and improve his technical skills.",
    "relation": "Taught me"
  }
},
      recs: {
        defaults: { relation: "Was my teacher", role: "Role", date: "Month/Year" }
      }
    },

    ui: {
      "Sou de Santo André e concluí o Técnico em Desenvolvimento de Sistemas no SENAI A. Jacob Lafer.": "I’m from Santo André and completed the Systems Development technical program at SENAI A. Jacob Lafer.",
      "Atualmente, sou gerente de operações na Axtron.IO. Coordeno uma equipe remota de produção de materiais digitais, organizo prioridades e acompanho as entregas. Essa experiência me ensinou a comunicar expectativas, colaborar e resolver problemas junto com outras pessoas.": "I currently work as Operations Manager at Axtron.IO. I lead a remote digital production team, set priorities and follow deliveries. This experience has strengthened my communication, collaboration and problem-solving skills.",
      "Na tecnologia, gosto de transformar uma ideia em um sistema que funcione de ponta a ponta. No SENAI e nos meus projetos, pratiquei desde a modelagem de dados até a construção de interfaces e APIs. Quero seguir no desenvolvimento back-end, mantendo a visão do produto e a atenção a quem vai usá-lo.": "In technology, I enjoy turning an idea into a working system from end to end. At SENAI and in my projects, I practiced everything from data modeling to building interfaces and APIs. I want to pursue back-end development while keeping the product and its users in view.",
      "Disponível para vagas": "Open to opportunities",
      "Back-End com NestJS": "Back end with NestJS",
      "Interfaces com React": "Interfaces with React",
      "Desenvolvo interfaces com React e APIs com Node.js e TypeScript. No Nexly, automatizei a baixa de estoque dos produtos usados em cada atendimento.": "I build interfaces with React and APIs with Node.js and TypeScript. For Nexly, I automated inventory deductions for products used during each appointment.",
      "Objetivo": "Career goal", "Experiência e formação": "Experience and education", "Ano do projeto": "Project year",
      "Busco minha primeira vaga como desenvolvedor Full Stack ou Back-End Júnior. Desenvolvo APIs com Node.js, NestJS e TypeScript e interfaces com React e Next.js.": "I’m looking for my first junior full stack or back-end role. I build APIs with Node.js, NestJS and TypeScript, and interfaces with React and Next.js.",
      "Sou de Santo André e me formei em Desenvolvimento de Sistemas no SENAI A. Jacob Lafer.": "I’m from Santo André, where I earned my technical diploma in Systems Development at SENAI A. Jacob Lafer.",
      "Hoje sou gerente de operações na Axtron.IO, onde coordeno uma equipe de produção de materiais digitais. Organizo as entregas, acompanho o trabalho de cada pessoa e ajudo quem está chegando a ganhar autonomia.": "I’m an operations manager at Axtron.IO, where I lead a team that produces digital content. I plan deliveries, follow each person’s progress and help new team members work independently.",
      "Gosto de entender o caminho que uma informação percorre da tela até o banco de dados. É por isso que quero seguir carreira em back-end. Também gosto de criar interfaces e de trocar ideias com quem vai usar o que desenvolvo.": "I like tracing how information travels from the screen to the database. That curiosity is what draws me to back-end development. I also enjoy building interfaces and exchanging ideas with the people who will use them.",
      "Hospedagem prevista": "Hosting planned",
      "Desenvolvedor Full Stack": "Full Stack Developer", "Next.js, NestJS e TypeScript": "Next.js, NestJS and TypeScript", "Do banco de dados à interface": "From database to interface", "Aberto a vaga júnior": "Open to junior roles",
      "Pular para o conteúdo": "Skip to content", "Navegação principal": "Main navigation", "Seções": "Sections", "Menu": "Menu", "Abrir menu": "Open menu", "Fechar menu": "Close menu",
      "breno., início": "breno., home", "Sobre": "About", "Trajetória": "Journey", "Projetos": "Projects", "Certificados": "Certificates", "Contato": "Contact", "Início": "Home", "Recomendações": "Recommendations",
      "Currículo": "Résumé", "Baixar currículo": "Download résumé", "Falar comigo": "Get in touch", "Ações rápidas": "Quick actions",
      "Santo André, SP · Brasil": "Santo André, SP · Brazil", "Disponível para vaga júnior": "Available for junior roles",
      "Ver projetos": "View projects", "role para explorar": "scroll to explore", "Perfis profissionais": "Professional profiles",
      "Estudo Desenvolvimento de Sistemas no SENAI e construo aplicações web completas, da interface ao banco de dados.": "I study Systems Development at SENAI and build complete web applications, from the interface to the database.",
      "Quem sou, o que estudo e as ferramentas que uso no dia a dia.": "Who I am, what I study and the tools I use every day.",
      "Sou de Santo André, estudo Desenvolvimento de Sistemas no SENAI e construo aplicações web completas, do banco de dados à interface. Hoje desenvolvo o Nexly, meu TCC em equipe, e busco minha primeira vaga em desenvolvimento.": "I'm from Santo André, I study Systems Development at SENAI and I build complete web applications, from the database to the interface. Right now I'm building Nexly, my team capstone project, and looking for my first development job.",
      "mim": "me", "Tecnologias": "Technologies", "Agora": "Now", "Idiomas": "Languages",
      "Desenvolvendo APIs e testes automatizados": "Developing APIs and automated tests", "Aprimorando o Zenith": "Improving Zenith", "Procurando a primeira vaga júnior": "Looking for my first junior role",
      "Experiência e formação em ordem cronológica. Clique em um cartão para ver os detalhes.": "Experience and education in chronological order. Click a card to see the details.",
      "Experiência": "Experience", "Formação": "Education", "Atual": "Current", "Ver detalhes": "See details", "Ocultar detalhes": "Hide details",
      "Os destaques primeiro. O resto está na busca: procure por tecnologia, assunto ou nome.": "Highlights first. The rest is in the search: look by technology, topic or name.",
      "Buscar projeto, tecnologia ou assunto…": "Search by project, technology or topic…", "Buscar projetos": "Search projects", "Limpar busca": "Clear search",
      "Tipo de projeto": "Project type", "Todos": "All", "Destaques": "Featured",  "Rodar no navegador": "Run in the browser", "Repositório": "Repository",
      "Rode no navegador": "Run in the browser", "Ordenar": "Sort by", "Destaque": "Featured", "Mais recentes": "Most recent", "A–Z": "A–Z", "Limpar filtros": "Clear filters",
      "projetos no total · busque para achar os demais": "projects in total · search to find the rest", "projetos encontrados": "projects found", "projeto encontrados": "project found", "Nenhum resultado": "No results",
      "Nenhum projeto encontrado": "No projects found", "Tente outra palavra ou remova algum filtro.": "Try another word or remove a filter.",
      "Em destaque": "Featured", "Todos os projetos": "All projects", "Resultados": "Results", "Estudo de caso": "Case study", "Detalhes": "Details", "Código": "Code", "Do curso": "From the course",
      "Abrir demo": "Open demo", "Demo em breve": "Demo coming soon", "Abrir e executar": "Open and run", "Ver todos no GitHub": "See everything on GitHub",
      "Ver o certificado deste projeto": "See this project's certificate", "exemplo": "example", "Menos": "Less",
      "TCC em equipe": "Team capstone", "Em desenvolvimento": "In development", "Operando no mercado": "Live in the market", "Projeto acadêmico": "Academic project", "Projeto pessoal": "Personal project", "Projeto de curso": "Course project",
      "Atividade recente": "Recent activity", "O gráfico de contribuições aparece aqui assim que o site for publicado, e se atualiza sozinho todos os dias.": "The contribution graph shows up here once the site is published, and it updates itself every day.",
      "Gráfico de contribuições no GitHub": "GitHub contribution graph", "contribuições": "contributions", "repositórios públicos": "public repositories", "estrelas": "stars", "menos": "less", "mais": "more",
      "hoje": "today", "ontem": "yesterday", "há mais de um ano": "over a year ago",
      "Uma coleção de cartas: quanto mais rara, mais importante na minha formação.": "A card collection: the rarer the card, the more important it is in my training.",
      "Raridades": "Rarities", "Lendário": "Legendary", "Épico": "Epic", "Incomum": "Uncommon",
      "Clique em uma carta para ver fotos e o que aprendi.": "Click a card to see photos and what I learned.", "Abrir pacote de cartas": "Open card pack",
      "Formação principal · 01": "Main degree · 01", "Cursos de destaque · 03": "Featured courses · 03", "Cursos básicos · 03": "Basic courses · 03",
      "Progresso do curso": "Course progress", "Abrir a carta e ver as fotos": "Open the card and see the photos", "Destaque": "Featured",
      "Concluído": "Completed", "Em andamento": "In progress", "Dez/2026": "Dec/2026", "Jan/2025": "Jan/2025",
      "Fotos": "Photos", "Carta 3D": "3D card", "Foto anterior": "Previous photo", "Próxima foto": "Next photo", "Fechar": "Close", "Período": "Period", "Situação": "Status", "Local": "Location", "Tipo": "Type",
      "O que aprendi": "What I learned", "Projetos entregues neste curso": "Projects delivered in this course", "Executar": "Run", "Abrir": "Open",
      "Conteúdo de exemplo. Edite em src/app/data/certificates.js": "Example content. Edit it in src/app/data/certificates.js", "Esc para fechar": "Press Esc to close",
      "Arraste para girar": "Drag to rotate", "Virar a carta": "Flip the card", "Coleção 2026": "2026 Collection",
      "Clique no pacote para abrir": "Click the pack to open it", "Pular": "Skip", "Ver a coleção": "See the collection", "Abertura do pacote de cartas": "Card pack opening", "cartas": "cards",
      "Quem": "Who", "recomenda": "recommends", "O que professores e colegas disseram sobre meu trabalho, direto do LinkedIn.": "What teachers and colleagues said about my work, straight from LinkedIn.",
      "Anterior": "Previous", "Próxima": "Next", "Próximo": "Next",
      "Cole aqui a recomendação do LinkedIn. Ela aparece neste cartão, com o nome e o cargo de quem recomendou.": "Paste the LinkedIn recommendation here. It shows on this card, with the name and role of the person who wrote it.",
      "Um segundo exemplo de recomendação. Você pode ter quantas quiser: o carrossel acompanha.": "A second example recommendation. You can have as many as you like: the carousel keeps up.",
      "Recomendações de colegas e de quem trabalhou com você também entram aqui.": "Recommendations from colleagues and people you worked with can go here too.",
      "Nome do professor": "Teacher's name", "Nome da pessoa": "Person's name", "Cargo": "Role", "Empresa": "Company", "Foi meu professor · Mês/Ano": "Was my teacher · Month/Year", "Orientou meu projeto · Mês/Ano": "Supervised my project · Month/Year", "Trabalhamos juntos · Mês/Ano": "We worked together · Month/Year",
      "Professor de Desenvolvimento de Sistemas · SENAI · A. Jacob Lafer": "Systems Development teacher · SENAI · A. Jacob Lafer", "Instrutor técnico · SENAI · A. Jacob Lafer": "Technical instructor · SENAI · A. Jacob Lafer",
      "Vamos": "Let's", "conversar?": "talk?", "Escreva sua mensagem": "Write your message",
      "Busco uma oportunidade em desenvolvimento back-end ou full stack. Se você está recrutando, quero conhecer a vaga e a equipe.": "I'm looking for a back-end or full-stack role. If you're hiring, I'd love to hear about the position and your team.",
      "Vamos construir": "Let's build", "algo juntos.": "something together.", "Copiar e-mail": "Copy e-mail", "Enviar mensagem": "Send message", "E-mail copiado": "E-mail copied",
      "Localização": "Location", "Disponibilidade": "Availability", "Vaga júnior em desenvolvimento": "Junior role in development",
      "Mensagem": "Message", "Prefere escrever aqui?": "Prefer to write here?", "Conte sobre a vaga ou o projeto. Eu respondo por e-mail, normalmente em até dois dias úteis.": "Tell me about the role or the project. I reply by e-mail, usually within two business days.",
      "Vaga júnior": "Junior role", "Projetos e freelas": "Projects and freelance work", "Dúvidas sobre meu trabalho": "Questions about my work",
      "Nome": "Name", "Seu nome": "Your name", "E-mail": "E-mail", "voce@empresa.com": "you@company.com", "Assunto": "Subject", "Vaga": "Role", "Projeto": "Project", "Outro": "Other",
      "Olá, Breno! Gostaria de conversar sobre…": "Hi, Breno! I'd like to talk about…", "O FormSubmit encaminha sua mensagem e seus dados de contato para o meu e-mail.": "FormSubmit forwards your message and contact details to my email.",
      "Mensagem enviada!": "Message sent!", "Obrigado pelo contato. Respondo em breve.": "Thanks for reaching out. I'll reply soon.", "Enviar outra": "Send another",
      "Digite seu nome.": "Enter your name.", "Digite um e-mail válido.": "Enter a valid e-mail.", "Escreva pelo menos 10 caracteres.": "Write at least 10 characters.",
      "Não consegui enviar agora. Tente de novo ou escreva direto para": "I couldn't send it right now. Try again or write straight to", "o meu e-mail": "my e-mail",
      "Tudo em uma página.": "Everything on one page.", "Formação, experiência, projetos e tecnologias em PDF, para você guardar ou encaminhar.": "Education, experience, projects and technologies in a PDF, to keep or forward.",
      "Em atualização": "Being updated", "Baixar PDF": "Download PDF", "Ver online": "View online", "Atualizado": "Updated", "Currículo em atualização. Em breve aqui.": "Résumé being updated. Coming soon.",
      "HTML, CSS e JavaScript": "HTML, CSS and JavaScript", "Voltar ao topo ↑": "Back to top ↑", "Voltar ao portfólio": "Back to portfolio", "← Voltar ao portfólio": "← Back to portfolio", "Você está em": "You are here",
      "Essa página não existe ou foi movida.": "This page doesn't exist or was moved.",
      "Sobre o projeto": "About the project", "Telas": "Screens", "Categoria": "Category", "Ano": "Year", "Meu papel": "My role", "Equipe": "Team", "Ver código no GitHub": "View code on GitHub",
      "Estudo de caso completo, com problema, decisões e resultado, em breve.": "Full case study, with problem, decisions and outcome, coming soon.",
      "O problema": "The problem", "A solução": "The solution", "Contexto": "Context", "Decisões técnicas": "Technical decisions", "Resultado": "Outcome",
      "Restaurar": "Reset", "Copiar": "Copy", "Código copiado": "Code copied", "limpar": "clear", "terminal": "terminal", "console": "console", "pré-visualização": "preview", "Editor de código": "Code editor",
      "O código roda só no seu navegador, em área isolada.": "The code runs only in your browser, in an isolated area.", "Projeto de exemplo · O código roda só no seu navegador, em área isolada.": "Example project · The code runs only in your browser, in an isolated area.",
      "Carregando Python… (só na primeira vez)": "Loading Python… (first time only)", "[fim do programa]": "[end of program]", "Não foi possível carregar o Python. Verifique a conexão.": "Couldn't load Python. Check your connection.",
      "Em evolução": "Evolving", "Português": "Portuguese", "Inglês": "English", "Nativo": "Native", "Idioma": "Language",
      "Mês/Ano": "Month/Year", "Instituição do curso": "Course provider", "Resultado": "Outcome", "Foto": "Photo", "Painel do curso": "Course dashboard",
      "Equipe acadêmica": "Academic team"
    },

    rules: [
      [/^Tecnologias: (.+)$/, "Technologies: $1"],
      [/^Cursos de destaque · (\d+)$/, "Featured courses · $1"],
      [/^Cursos básicos · (\d+)$/, "Basic courses · $1"],
      [/^(\d+) aprendizados$/, "$1 things learned"],
      [/^1 projeto usa (.+)$/, "1 project uses $1"],
      [/^(\d+) projetos usam (.+)$/, "$1 projects use $2"],
      [/^Mostrar mais \((\d+)\)$/, "Show more ($1)"],
      [/^(\d+) cartas$/, "$1 cards"],
      [/^(\d+) contribuições em (.+)$/, "$1 contributions on $2"],
      [/^(\d+) dias atrás$/, "$1 days ago"],
      [/^(\d+) meses atrás$/, "$1 months ago"],
      [/^atualizado (.+)$/, function (m, T) { return "updated " + T(m[1]); }],
      [/^Atualizado automaticamente em (.+)\.$/, "Updated automatically on $1."],
      [/^Atualizado em (.+)$/, "Updated on $1"],
      [/^Abrir certificado (.+), raridade (.+)$/, function (m, T) { return "Open certificate " + m[1] + ", rarity " + T(m[2]); }],
      [/^Fotos de (.+)$/, "Photos of $1"],
      [/^Foto (\d+)$/, "Photo $1"],
      [/^Coloque o arquivo em (.+)$/, "Put the file at $1"],
      [/^Imagem do projeto (.+)$/, "Image of the $1 project"],
      [/^Tela do projeto (.+)$/, "Screen of the $1 project"],
      [/^Tela (\d+) de (.+)$/, "Screen $1 of $2"],
      [/^Ver perfil no LinkedIn de (.+)$/, "See $1's LinkedIn profile"],
      [/^(Incomum|Épico|Lendário)(!?)( Sua carta mais rara\.)? · (\d+\/\d+)( · clique para a próxima)?$/, function (m, T) {
        return T(m[1]) + m[2] + (m[3] ? " Your rarest card." : "") + " · " + m[4] + (m[5] ? " · click for the next" : "");
      }],
      [/^Lendário! (.+)$/, function (m, T) { return "Legendary! " + m[1]; }],
      [/^(Lendário|Épico|Incomum) · (.+)$/, function (m, T) { return T(m[1]) + " · " + T(m[2]); }],
      [/^(.+) · Mês\/Ano$/, function (m, T) { return T(m[1] + " · Mês/Ano"); }],
      [/^(.+) projetos? em destaque$/, "$1 featured projects"],
      [/^© (\d+) (.+)$/, "© $1 $2"],
      [/^Mensagem · (.+)$/, "Message · $1"]
    ]
  };
})();
