/* =====================================================================
   PROJECT DATA: the ONLY file you need to edit to add or change projects.

   status: 'online'   → the card gets a LAUNCH button that opens `url`
           'offline'  → no button; the dropdown shows the details instead

   To add a project, copy one whole { ... } block below, paste it after the
   last one (don't forget the comma), and change the text.
   Screenshots (optional): put them in assets/img/ and list them under `images`.

   CERTIFICATES and ACTIVITIES are the two lists at the bottom of this file.
   ===================================================================== */

window.SITE = {
  name: 'Iqbal Faisal Qazi',
  github: 'https://github.com/iqbalfaisalqazi',                    // set to '' to hide
  linkedin: 'https://www.linkedin.com/in/iqbal-faisal-0b46083ba/', // set to '' to hide
  updated: '2026-12-31',
};

window.PROJECTS = [
  /* ───────────────────────── ACADEMIC PROJECTS (added Dec 2026) ───────────────────────── */
  {
    id: 'win10-malware-investigation',
    title: 'Windows 10 Malware Investigation',
    tagline: 'Forensic investigation of an infected Windows 10 virtual machine',
    status: 'offline',
    url: '',
    repo: '',

    period: 'Dec 2026',
    role: 'Investigator (individual coursework)',
    kind: 'Digital forensics',
    org: 'Asia Pacific University, Advanced Forensic Methods (AFM)',
    stack: ['FTK Imager', 'Volatility 3', 'Autopsy', 'VMware', 'Kali Linux', 'VirusTotal', 'Command Prompt', 'PowerShell'],
    summary:
      'An investigation of an infected Windows 10 virtual machine using three sources of evidence: live system data, RAM and the hard disk. Comparing the sources exposed disguised malware and a keylogger, and the findings were written up in a forensic report.',
    features: [
      'Captured RAM with a VMware snapshot, collected live system data and made a verified disk image.',
      'Checked evidence with SHA-256 hashes and kept a chain of custody log.',
      'Analysed RAM in Volatility 3 and the disk in FTK Imager and Autopsy.',
      'Found malware disguised as Microsoft Edge that started at every login. It appeared in all three sources.',
      'Found Award Keylogger Pro on the disk, with its logs and saved screenshots.',
      'Traced two downloaded files back to the websites they came from, and built a timeline of events.',
    ],
    images: [
      { src: 'assets/img/afm2-ram-fake-edge.jpg', alt: 'Terminal output showing the fake Microsoft Edge process and a suspicious domain in memory', caption: 'The fake Edge process (PID 5020) found in RAM' },
      { src: 'assets/img/afm2-keylogger-log.jpg', alt: 'Autopsy showing the text of a keylogger log', caption: 'Award Keylogger Pro log recovered in Autopsy' },
      { src: 'assets/img/afm2-hash-match.jpg', alt: 'FTK Imager verification window showing matching hashes', caption: 'Disk image verified: hashes match' },
    ],
  },
  {
    id: 'volatility-memory-forensics',
    title: 'Memory Forensics with Volatility 3',
    tagline: 'Research report and hands-on analysis of a Windows memory dump',
    status: 'offline',
    url: '',
    repo: '',

    period: 'Nov 2026',
    role: 'Researcher and analyst (individual coursework)',
    kind: 'Digital forensics research',
    org: 'Asia Pacific University, Advanced Forensic Methods (AFM)',
    stack: ['Volatility 3', 'Linux terminal', 'Git', 'Python 3', 'pip'],
    summary:
      'A research report and demonstration on finding signs of an attack in a Windows memory dump. It compares Volatility 3 with other tools and looks at its limits, evidence integrity and legal admissibility.',
    features: [
      'Compared Volatility 3 with Volatility 2, Belkasoft and Magnet AXIOM.',
      'Covered legal admissibility, including Section 90A of the Malaysian Evidence Act 1950.',
      'Installed Volatility 3 on a Linux VM and fixed the network problem that blocked the install.',
      'Analysed a Windows 7 SP1 memory dump with info, pslist, cmdline, netscan and malfind.',
      'Identified user activity from command lines, and possible code injection in svchost.exe.',
      'Documented a hashdump failure and traced it to a library error.',
    ],
    images: [
      { src: 'assets/img/afm1-windows-info.jpg', alt: 'Volatility windows.info output for Windows 7 SP1', caption: 'System identified as Windows 7 SP1' },
      { src: 'assets/img/afm1-command-lines.jpg', alt: 'Volatility windows.cmdline output listing WinRAR and DumpIt', caption: 'Command lines show WinRAR and DumpIt in use' },
      { src: 'assets/img/afm1-malfind.jpg', alt: 'Volatility malfind output flagging svchost.exe', caption: 'malfind flags possible injected code in svchost.exe' },
    ],
  },
  {
    id: 'novatech',
    title: 'NovaTech IT Project Management System',
    tagline: 'Web system that follows an IT project from request to completion',
    status: 'offline',   // PHP + MySQL: cannot run on GitHub Pages. Set to 'online' and fill in url if it gets hosted.
    url: '',
    repo: '',

    period: 'Dec 2026',
    role: 'Gantt chart and latest prototype (group project)',
    kind: 'Web application',
    org: 'Asia Pacific University, Systems Development Methods (SDM)',
    stack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'XAMPP'],
    summary:
      'A working prototype for a fictional IT company, NovaTech Solutions. It covers client requests, proposals, sprints, change requests, payments and suppliers in one place. It runs locally on a XAMPP server, so it is shown here with screenshots. All names and figures are sample data.',
    features: [
      'My part: created the project Gantt chart and coded the latest working prototype.',
      'Seven user roles, each with its own pages: client, project manager, engineer, finance, administrator, sponsor and supplier.',
      'Task board with To Do, In Progress, Testing and Done columns for each sprint.',
      'Performance dashboard with payments, milestones and client ratings.',
      'MySQL database with 23 linked tables and hashed passwords.',
    ],
    images: [
      { src: 'assets/img/novatech-client-dashboard.jpg', alt: 'NovaTech client dashboard with two projects and a list of project requests', caption: 'Client dashboard' },
      { src: 'assets/img/novatech-task-board.jpg', alt: 'NovaTech task board with four columns of tasks', caption: 'Sprint task board' },
      { src: 'assets/img/novatech-performance-dashboard.jpg', alt: 'NovaTech performance dashboard with a bar chart of payments', caption: 'Performance dashboard' },
    ],
  },
  {
    id: 'ctf-challenges',
    title: 'CTF and Cyber Defence Simulations',
    tagline: 'Hands-on security events: SecLeaf Q4 Operations and Kaspersky KIPS',
    status: 'offline',
    url: '',
    repo: '',

    period: 'Oct 2026 – Nov 2026',
    role: 'Participant',
    kind: 'Security competition and simulation',
    org: 'SecLeaf, Kaspersky and FSEC-SS (APU)',
    stack: ['Capture the Flag', 'Incident decisions', 'Teamwork'],
    summary:
      'Two practical security events taken alongside my degree: the SecLeaf Q4 Operations CTF, and the Kaspersky Interactive Protection Simulation (KIPS) at Asia Pacific University.',
    features: [
      'Took part in the SecLeaf Q4 Operations CTF on 31 October 2026.',
      'Took part in KIPS at APU on 13 November 2026 with team PKboys, held by FSEC-SS in collaboration with Kaspersky.',
      "The team's KIPS certificate recognises its decision-making, technical competence and working cyber security strategy.",
      'The certificates are in the Certificates section below.',
    ],
    images: [],
  },
  {
    id: 'linux-tools-menu',
    title: 'Linux Tools Menu',
    tagline: 'Menu-driven Bash script for common Linux system tools',
    status: 'offline',
    url: '',
    repo: '',

    period: 'Dec 2026',
    role: 'Testing and documentation (individual coursework)',
    kind: 'Bash script',
    org: 'Asia Pacific University, Linux Fundamentals (ACCE)',
    stack: ['Bash', 'grep', 'find', 'ps', 'df', 'free', 'apropos'],
    summary:
      'A menu-driven Bash script that runs common Linux system tools, such as disk usage, memory usage, file search and file counting, and logs every action. I ran and tested it on a Linux machine and documented the results.',
    features: [
      'Eight tools plus a keyword search for commands.',
      'Checks user input, reports error codes and has a debug mode.',
      'Keeps a log with the date and time of every action.',
      'Tested with normal use, invalid input and a failed action.',
    ],
    images: [
      { src: 'assets/img/linux-menu.jpg', alt: 'Terminal showing the Linux Tools Menu options', caption: 'The menu' },
      { src: 'assets/img/linux-failed-action.jpg', alt: 'Terminal showing a file search that fails with code 1', caption: 'Test: a failed action reports its error code' },
      { src: 'assets/img/linux-log.jpg', alt: 'Terminal showing the timestamped log file', caption: 'The log after the test run' },
    ],
  },

  /* ───────────────────────── ONLINE ───────────────────────── */
  {
    id: 'testing-system',
    title: 'MDCAT & ECAT Testing System',
    tagline: 'Web-based practice tests for medical and engineering entrance exams',
    status: 'online',

    // ▼▼▼ LIVE URL (js/projects.js, the `url:` line below) ▼▼▼
    url: 'http://203.80.128.100/exam_ccp/',
    // ▲▲▲ ─────────────────────────────────────────────── ▲▲▲

    repo: '',   // optional "Source code" button: paste a public GitHub repo link here

    period: 'Aug 2026 – Sep 2026',
    role: 'Web Developing Intern',
    kind: 'Web application',
    org: 'Cadet College Petaro',
    stack: ['PHP', 'JavaScript', 'MySQL'],
    summary:
      'A web-based testing platform that helps cadets prepare for medical (MDCAT) and engineering (ECAT) entrance exams and assess how they are performing. Built as an internship project and delivered as a complete system.',
    features: [
      'Built from scratch with PHP, JavaScript and MySQL.',
      'Lets cadets practise for MDCAT and ECAT and measure their own performance.',
      'Deployed under faculty supervision.',
      'Received high appreciation for technical competence and professionalism in delivering the complete system.',
    ],
    images: [],
  },

  /* ───────────────────────── ONLINE ───────────────────────── */
  {
    id: 'petaro-website',
    title: 'Cadet College Petaro Website',
    tagline: 'WordPress website for the college',
    status: 'online',

    // ▼▼▼ LIVE URL (js/projects.js, the `url:` line below) ▼▼▼
    url: 'https://ccpetaro.edu.pk',
    // ▲▲▲ ─────────────────────────────────────────────── ▲▲▲

    repo: '',

    period: 'Aug 2025 – Sep 2025',
    role: 'WordPress Developer',
    kind: 'Website (CMS)',
    org: 'Cadet College Petaro',
    stack: ['WordPress', 'Elementor', 'ElementsKit'],
    summary:
      'The college website, built in WordPress, a content management system. Pages were laid out with the Elementor page builder, together with the ElementsKit add-on and other plugins.',
    features: [
      'Built on WordPress, a content management system (CMS).',
      'Pages designed with the Elementor page builder.',
      'Extra elements and layouts from the ElementsKit add-on and other plugins.',
    ],
    images: [],
  },

  /* ───────────────────────── OFFLINE ───────────────────────── */
  {
    id: 'digital-umbrella',
    title: 'Digital Umbrella',
    tagline: 'Graphic design work for brand visibility',
    status: 'offline',
    url: '',
    repo: '',

    period: 'Jun 2024 – Jul 2024',
    role: 'Graphic Design',
    kind: 'Graphic design',
    org: 'Digital Umbrella',
    stack: ['Photoshop', 'Canva'],
    summary:
      'A month of graphic design projects, worked on for 5 hours every day. The aim was a better user experience and stronger brand visibility.',
    features: [
      'Dedicated 5 hours daily over a month to graphic design projects.',
      'Designed with Photoshop and Canva.',
      'Focused on enhancing user experience and raising brand visibility.',
    ],
    images: [],
  },
];

/* =====================================================================
   CERTIFICATES: each one gets a dropdown with View and Download buttons.
   Put the PDF in assets/certificates/ and a picture of it in assets/img/.
   sha256 is the real hash of the PDF. If you replace a PDF, update it
   (Windows: certutil -hashfile file.pdf SHA256) or set it to ''.
   ===================================================================== */
window.CERTIFICATES = [
  {
    id: 'cert-kips',
    title: 'Kaspersky Interactive Protection Simulation',
    tagline: 'Team certificate, KIPS @ APU',
    type: 'Team award',
    issuer: 'Kaspersky',
    date: '13 Nov 2026',
    about: "Kaspersky's certificate for team PKboys, recognising the team's decision-making skills, technical competence and working cyber security strategy. It is titled Expert Certification and is awarded to the team for the simulation.",
    image: 'assets/img/cert-kaspersky.jpg',
    alt: 'Kaspersky KIPS certificate for team PKboys',
    file: 'assets/certificates/kaspersky-kips-team-award.pdf',
    sha256: 'de1155883cd5f74a6dda07f363046441e1cb3d0ff75339ae1f323192e53f5137',
  },
  {
    id: 'cert-fsec',
    title: 'KIPS Certificate of Participation',
    tagline: 'Forensic & Cybersecurity Research Centre, Student Section',
    type: 'Participation',
    issuer: 'FSEC-SS, Asia Pacific University',
    date: '13 Nov 2026',
    about: "For taking part in the Kaspersky Interactive Protection Simulation, held by FSEC-SS in collaboration with Kaspersky at Asia Pacific University.",
    image: 'assets/img/cert-fsec.jpg',
    alt: 'Certificate of participation from Asia Pacific University and FSEC-SS',
    file: 'assets/certificates/fsec-kaspersky-simulation.pdf',
    sha256: 'e8fced1f95dd29f47f3f516e47ed30e3777c3074d371a950e8c3a82c44d9df1e',
  },
  {
    id: 'cert-secleaf',
    title: 'SecLeaf Q4 Operations CTF',
    tagline: 'Capture the Flag competition',
    type: 'Participation',
    issuer: 'SecLeaf',
    date: '31 Oct 2026',
    about: "For actively participating in the SecLeaf Q4 Operations Capture the Flag event.",
    image: 'assets/img/cert-secleaf.jpg',
    alt: 'SecLeaf Q4 Operations CTF certificate of participation',
    file: 'assets/certificates/secleaf-q4-ctf-2026.pdf',
    sha256: '8b1de38931e136c8612e004fd94e70995c7d754d28e17fc78c6b49678bfe8ba2',
  },
  {
    id: 'cert-internship',
    title: 'Internship Completion Certificate',
    tagline: 'Computer Science / I.T. Department, Cadet College Petaro',
    type: 'Internship',
    issuer: 'Cadet College Petaro',
    date: '6 Aug – 12 Sep 2026',
    about: "For completing an internship in the Department of Computer Science / I.T. and developing the MDCAT & ECAT Testing System in PHP, JavaScript and MySQL.",
    image: 'assets/img/cert-internship.jpg',
    alt: 'Internship completion certificate from Cadet College Petaro',
    file: 'assets/certificates/internship-cadet-college-petaro.pdf',
    sha256: '2fa078cdb7b79f4286196b0e5b3b146a6db167aa77524c90c3f8b180b2c398f7',
  },
];

/* =====================================================================
   ACTIVITIES: volunteering, events, sports. `date` and `image` can be ''.
   ===================================================================== */
window.ACTIVITIES = [
  {
    id: 'act-tai-forum',
    title: 'T-AI Forum 2026',
    tagline: 'Volunteer, Technology Academia-Industry Forum',
    type: 'Volunteering',
    date: '19 Dec 2026',
    place: 'Asia Pacific University, Kuala Lumpur',
    points: [
      'Logistics volunteer, and helped the food team on the side.',
      'Forum presented by the Data Science Association Malaysia, themed "From AI Integration to Intelligent Transformation".',
      'Supported by the Ministry of Higher Education, MDEC and MIGHT.',
      'The programme included a national keynote by the Director-General of Higher Education, Datuk Professor Dr. Azlinda binti Azman.',
      'Certificate pending.',
    ],
    image: 'assets/img/tai-forum-2026.jpg',
    alt: 'Main screen of the T-AI Forum 2026',
  },
  {
    id: 'act-hlf',
    title: 'Happy Little Family (HLF)',
    tagline: 'Charity volunteering and donation coordination',
    type: 'Volunteering',
    date: 'Jul 2023 – Jul 2024',
    place: '',
    points: [
      'Volunteered for 4 hours once a month with charities supported by HLF, including planning and volunteer coordination.',
      'Led collaborative efforts to strategise, delegate tasks and supervise donation intake and outflow.',
      'The result was a doubling of donations.',
    ],
    image: '',
    alt: '',
  },
  {
    id: 'act-singhealth',
    title: 'SingHealth Cyberattack Case Study',
    tagline: 'Group report on the 2018 SingHealth data breach',
    type: 'Academic',
    date: 'Dec 2026',
    place: 'Asia Pacific University (ISFT module)',
    points: [
      'Group of 3. Researched and wrote the sections on data exposure, response and mitigation, and legal and reputational consequences.',
      'Referencing lead: managed the APA 7th Edition citations, the reference list and Turnitin checks.',
    ],
    image: '',
    alt: '',
  },
  {
    id: 'act-mun',
    title: 'Petaro MUN',
    tagline: 'Delegate of Germany, United Nations Security Council',
    type: 'Debate',
    date: '',
    place: '',
    points: ['Took part in the Petaro Model United Nations as the delegate of Germany.'],
    image: '',
    alt: '',
  },
  {
    id: 'act-sports',
    title: 'Sports and Training',
    tagline: 'Shooting, karate and strength training',
    type: 'Sports',
    date: '',
    place: '',
    points: [
      'Shooting sports: competitive and recreational marksman, trained in firearm safety and precision shooting.',
      'Karate: white belt, practising self-discipline, focus and physical fitness.',
      'Gym and strength training: a weekly routine focused on strength and conditioning.',
    ],
    image: '',
    alt: '',
  },
];
