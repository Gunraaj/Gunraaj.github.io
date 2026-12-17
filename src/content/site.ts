export interface Project {
    id: string;
    title: string;
    domainTags: string[];
    tools: string[];
    shortDescription: string;
    highlights: string[];
    links: { label: string; url: string; icon?: string }[];
    featured: boolean;
    enabled: boolean;
    heroImage?: string;
    gallery?: string[];
    liveUrl?: string;
    media?: {
        film?: { src: string; poster: string; title: string };
        clips?: { src: string; poster: string; title: string; caption: string }[];
    };
    details: {
        problem: string;
        objectives: string[];
        methodology: string[];
        results: string[];
        visuals: string[];
        codeSnippet?: {
            language: string;
            code: string;
            filename: string;
        };
        challenges?: string[];
        interdisciplinaryAnalysis?: string;
    };
}

export interface SiteConfig {
    profile: {
        name: string;
        title: string;
        program: string;
        institution: string;
        submissionDate: string;
        identityLine: string;
        philosophy: string;
        tagline: string;
        social: { email: string; linkedin: string; github: string; resume: string };
    };
    about: {
        intro: string;
        details: string[];
        quickFacts: { icon: string; text: string }[];
    };
    resume: {
        education: { degree: string; institution: string; period: string; details: string[] }[];
        jobProfile: string;
        specialization: string[];
        workExperience: { title: string; organization: string; period: string; type: string; details: string[] }[];
        areasOfInterest: string[];
        certifications: { title: string; issuer: string; year: string }[];
        awards: { title: string; description: string }[];
        volunteerExperience: { role: string; org: string; description: string }[];
        coCurricular: { activity: string; description: string }[];
        hobbies: { name: string; icon: string }[];
    };
    navigation: { label: string; href: string; enabled?: boolean }[];
    domains: { title: string; items: string[] }[];
    skills: { category: string; tools: string[] }[];
    advancedSkills: {
        technical: { name: string; proficiency: number; details: string; artefact?: string }[];
        soft: { name: string; evidence: string; artefact?: string }[];
        creative: { name: string; evidence: string; artefact?: string }[];
    };
    projects: Project[];
    experience: { org: string; location: string; roles: { title: string; category: string; date: string; details: string[] }[] }[];
    collaborativeExperiences: {
        title: string;
        context: string;
        role: string;
        teamDynamics: string;
        conflictResolution?: string;
        achievements: string[];
    }[];
}

export const siteConfig: SiteConfig = {
    profile: {
        name: "Gunraaj Singh",
        title: "Engineering Systems Builder · EV, Controls & Applied AI",
        program: "B.Tech - Electrical Engineering",
        institution: "Pandit Deendayal Energy University, Gandhinagar",
        submissionDate: "April 2026",
        identityLine: "Building EV powertrain models, control systems, and AI-assisted engineering tools.",
        philosophy: "B.Tech EE @ PDEU '27 · MATLAB/Simulink · Python/OpenCV · Control Systems",
        tagline: "Engineering hardware-software co-optimized systems.",
        social: {
            email: "gunraaj.connect@gmail.com",
            linkedin: "https://www.linkedin.com/in/gunraaj-singh/",
            github: "https://github.com/Gunraaj",
            resume: "/resume.pdf"
        }
    },
    about: {
        intro: "I am an Electrical Engineering student at Pandit Deendayal Energy University, focused on EV powertrain modeling, control systems, power electronics, and applied software tools for engineering workflows.",
        details: [
            "My work sits between physical systems and computation: MATLAB/Simulink models, motor-control logic, signal-processing pipelines, computer vision diagnostics, and practical UI systems. I build tools that make complex engineering behavior easier to simulate, measure, and explain.",
            "My approach to design and engineering draws from diverse interests. Strategic resource management in competitive gaming mirrors control system optimization, while visual narrative pacing directly influences how I structure user interfaces and motion graphics."
        ],
        quickFacts: [
            { icon: "🎓", text: "Electrical Engineering @ PDEU (2023-2027)" },
            { icon: "⚡", text: "EV Powertrain & Control Systems" },
            { icon: "🎨", text: "Design Systems & Visual Narrative" },
            { icon: "🏠", text: "IoT & Home Automation" }
        ]
    },
    resume: {
        education: [
            {
                degree: "B.Tech in Electrical Engineering",
                institution: "Pandit Deendayal Energy University (PDEU), Gandhinagar",
                period: "2023 - 2027 (Expected)",
                details: [
                    "Relevant Coursework: Power Electronics, Control Systems, Electrical Machines, Power Systems, Signals & Systems, Microprocessors, Data Structures",
                    "Active participant in technical clubs and hackathons",
                    "Focus on interdisciplinary projects bridging EE and CS"
                ]
            }
        ],
        jobProfile: "Engineering student specializing in Artificial Intelligence, Machine Learning, and embedded systems. Experience spans from EV powertrain simulation to full-stack AI productivity tools. Seeking roles where computational intelligence (AI/ML) can be applied to solve complex hardware, software, and systems engineering problems.",
        specialization: [
            "AI & Machine Learning - Neural-network-augmented control, computer vision for diagnostics, integrating LLMs into software platforms",
            "Embedded Systems & Software - ESP32 test automation, Python/Qt tooling, robust state machines",
            "EV Systems Engineering - Powertrain simulation, energy accounting, regenerative braking modeling in MATLAB/Simulink",
            "Control Systems & Automation - PID/PI loops, dynamic system modeling, and data-driven optimization"
        ],
        workExperience: [
            {
                title: "R&D Intern - Electrical, Electronics & Software Systems",
                organization: "BGauss Auto Private Limited",
                period: "Jun 2026 - Jul 2026",
                type: "Industry R&D",
                details: [
                    "Built a MATLAB/Simulink EV powertrain model (longitudinal dynamics, gradeability, traction limits, motor sizing, drive-cycle energy, regenerative braking, range) → acceleration verified to 0.19 s MAE across 6 real checkpoints",
                    "Developed a Python/Qt test-automation prototype for ESP32-class hardware (no-code sequence editor, structured serial protocol, CAN database signal conditions) → every test ends in an explicit Pass, Fail or Timeout with a full session log",
                    "Evaluated scan-to-CAD inspection using structured-light 3D scanning and ICP point-cloud registration → feasibility report covering reflective surfaces, occlusion and alignment observability",
                    "Worked under Mayuresh Pant (Head - R&D) across three areas: powertrain simulation, embedded controls verification and manufacturing quality research"
                ]
            },
            {
                title: "Advisor",
                organization: "Anirveda PDEU",
                period: "Jun 2026 - Present",
                type: "Leadership",
                details: [
                    "Advise the current committee on event planning and club operations after my term as Vice President"
                ]
            },
            {
                title: "Vice President",
                organization: "Anirveda PDEU",
                period: "Jul 2025 - Jun 2026",
                type: "Leadership",
                details: [
                    "Set the club's strategy and yearly operating roadmap",
                    "Coordinated the Technical, Design, PR, Logistics, Finance, Content and Outreach sub-committees",
                    "Delivered the club's flagship events: the BREACH Hackathon and the INTROVIA technical fest",
                    "Resolved conflicts between committees to keep cross-functional teams aligned"
                ]
            },
            {
                title: "Graphic Design and Video Editing Head",
                organization: "Anirveda PDEU",
                period: "Jul 2024 - Jun 2025",
                type: "Creative Direction",
                details: [
                    "Defined the club's visual identity → one consistent brand across every touchpoint",
                    "Mentored designers and video editors in professional workflows",
                    "Produced aftermovies and promotional content → coverage for university events",
                    "Streamlined the creative pipeline → assets delivered on time through busy event cycles"
                ]
            },
            {
                title: "Graphic Design Core",
                organization: "Google Developer Group on Campus, PDEU",
                period: "Oct 2024 - Aug 2025",
                type: "Community Design",
                details: [
                    "Turned complex tech topics into design assets → content students could follow",
                    "Designed identities for workshops, seminars and hackathons",
                    "Produced motion graphics and technical visuals → promotion for club events"
                ]
            }
        ],
        areasOfInterest: [
            "Power Electronics & Drives",
            "Control Systems & Automation",
            "AI/ML for Engineering Applications",
            "Embedded Systems & IoT",
            "UI/UX Design & Visual Communication",
            "Smart Home Automation"
        ],
        certifications: [],
        awards: [],
        volunteerExperience: [
            { role: "Technical Mentor", org: "Anirveda PDEU", description: "Mentored junior students in graphic design and video editing workflows, helping first-years build technical skills outside the classroom." },
            { role: "Event Organizing Volunteer", org: "PDEU Technical Fests", description: "Coordinated logistics and visual assets for university-level technical festivals, ensuring seamless execution of multi-day events." }
        ],
        coCurricular: [
            { activity: "BREACH Hackathon Co-organizer", description: "Spearheaded the flagship hackathon of Anirveda, managing cross-functional teams from ideation to execution." },
            { activity: "INTROVIA Event Lead", description: "Directed the visual and operational framework for Anirveda's premier technical event series." },
            { activity: "Smart Home Automation Project", description: "Designed and deployed a complete Home Assistant-based automation system with custom dashboards, scripts, and integrations - a personal project that blends IoT, UI design, and systems engineering." }
        ],
        hobbies: [
            { name: "Competitive Gaming", icon: "🎮" },
            { name: "Graphic Design & Typography", icon: "🎨" },
            { name: "Home Automation Tinkering", icon: "🏠" },
            { name: "Anime & Manga", icon: "📺" },
            { name: "Photography", icon: "📷" }
        ]
    },
    navigation: [
        { label: "Home", href: "#hero" },
        { label: "About", href: "#about" },
        { label: "Resume", href: "#resume" },
        { label: "Projects", href: "#projects" },
        { label: "Skills", href: "#skills" }
    ],
    domains: [
        {
            title: "Power Electronics",
            items: [
                "MOSFET and IGBT switching behavior",
                "Body diode and substrate concepts",
                "Gate charge and switching losses",
                "Synchronous and asynchronous buck converters",
                "Bootstrap circuits and gate drive design",
                "Efficiency optimization techniques"
            ]
        },
        {
            title: "Control Systems",
            items: [
                "PI and PID controllers",
                "Closed the motor speed loop in MATLAB/Simulink",
                "Load disturbance rejection",
                "Stability and transient response analysis",
                "Hybrid ANN + classical control approaches"
            ]
        },
        {
            title: "Electrical Machines",
            items: [
                "DC motor drives",
                "BLDC motor speed control",
                "PMSM control concepts",
                "Torque-speed characteristics"
            ]
        },
        {
            title: "Power Systems",
            items: [
                "System operation fundamentals",
                "Load flow concepts",
                "Stability considerations"
            ]
        },
        {
            title: "High Voltage Engineering",
            items: [
                "Insulation concepts",
                "Overvoltage fundamentals"
            ]
        }
    ],
    skills: [
        {
            category: "Programming Languages",
            tools: ["Python", "C / C++", "MATLAB", "TypeScript", "JavaScript"]
        },
        {
            category: "Engineering & Simulation Tools",
            tools: ["MATLAB / Simulink", "PSIM", "Simscape", "PowerWorld"]
        },
        {
            category: "Software & Dev Tools",
            tools: ["React", "Astro", "Tailwind CSS", "OpenCV", "NumPy", "Git", "VS Code", "LaTeX"]
        }
    ],
    advancedSkills: {
        technical: [
            {
                name: "Python",
                proficiency: 90,
                details: "NumPy, SciPy, OpenCV, FFT Analysis, Data Pipelines, Automation Scripts",
                artefact: "Built a complete vibration analysis system processing video input through FFT pipelines - extracting frequency-domain features from raw pixel displacement data."
            },
            {
                name: "MATLAB / Simulink",
                proficiency: 85,
                details: "Motor Control Modeling, Power Electronics Simulation, ANN Training, Closed-Loop Design",
                artefact: "Built and simulated an ANN controller (3-8-1, about 25,000 samples) for PM-BLDC speed control against a PI baseline: 20 ms rise, 0% overshoot on the tested transient, limited by saturation at 1200-1500 RPM."
            },
            {
                name: "TypeScript / React",
                proficiency: 80,
                details: "Component Architecture, State Management (Zustand), API Integration, Web Audio API",
                artefact: "Built KAIRO - a full-stack AI productivity dashboard with real-time binaural beat synthesis using the Web Audio API."
            },
            {
                name: "C / C++",
                proficiency: 75,
                details: "Data Structures, OOP, Embedded Programming, Algorithm Design",
                artefact: "Implemented core data structures and algorithms for competitive programming and embedded system prototyping."
            }
        ],
        soft: [
            {
                name: "Leadership & Team Management",
                evidence: "As Vice President of Anirveda PDEU (Jul 2025 to Jun 2026), I set the club's roadmap, coordinated its Technical, Design, PR, Logistics, Finance, Content and Outreach sub-committees and resolved conflicts between teams. Now the club's Advisor.",
                artefact: "Delivered the BREACH Hackathon and INTROVIA, flagship events that needed logistics, design, PR and technical tracks to work together."
            },
            {
                name: "Visual Communication",
                evidence: "Defined the complete visual language and brand identity for Anirveda. Mentored designers in design principles, motion typography and digital workflows. Produced high-production aftermovies and promotional content.",
                artefact: "Digital and print design assets produced for several student organisations."
            },
            {
                name: "Public Speaking & Presentation",
                evidence: "Regularly present technical concepts to diverse audiences - from hackathon pitches to club meetings to academic seminars. Ability to translate complex engineering ideas into accessible narratives.",
            },
            {
                name: "Adaptability & Cross-Domain Learning",
                evidence: "Transitioned from pure electrical engineering to web development, AI/ML, and UI design within two years - demonstrating rapid learning across fundamentally different domains.",
            }
        ],
        creative: [
            {
                name: "Graphic Design",
                evidence: "Professional design assets created for clubs and organisations. Expert in Figma, Canva Pro, and Adobe Creative Suite. Specialties include event posters, social media campaigns, and brand identity systems.",
                artefact: "Designed complete brand identity for Anirveda PDEU - color palette, typography system, visual guidelines, merchandise templates."
            },
            {
                name: "Adobe Photoshop",
                evidence: "Over 2 years of experience. Image manipulation, compositing, and advanced masking for high-fidelity promotional assets.",
            },
            {
                name: "Adobe Illustrator",
                evidence: "Over 2 years of experience. Vector graphic creation, typography styling, and scalable logo design.",
            },
            {
                name: "Video Editing & Motion Graphics",
                evidence: "Produced event aftermovies, promotional reels, and motion typography animations for university-level events. Experienced with DaVinci Resolve and Adobe Premiere Pro.",
                artefact: "High-production aftermovie for BREACH Hackathon with cinematic transitions, dynamic text overlays, and synchronized audio design."
            },
            {
                name: "Adobe Premiere Pro",
                evidence: "Over 2 years of experience. Timeline editing, color grading, audio syncing, and basic motion graphics integration.",
            },
            {
                name: "UI/UX Design Thinking",
                evidence: "Applied design thinking principles to engineering projects - KAIRO's UI was designed around cognitive psychology research on focus states. Home automation dashboards designed with glassmorphism aesthetics for maximum usability.",
                artefact: "Custom Home Assistant dashboard with hand-coded glassmorphism UI - a personal project applying design thinking to IoT interfaces."
            }
        ]
    },
    projects: [
        {
            id: "bgauss-ev-systems-internship",
            title: "Electrical, Electronics & Software Systems - BGauss R&D Internship",
            domainTags: ["Industry R&D", "EV Powertrain", "Embedded Automation", "MATLAB/Simulink"],
            tools: ["MATLAB", "Simulink", "Python", "Qt", "ESP32", "CAN Bus", "Structured-Light 3D Scanning"],
            shortDescription: "Six-week R&D internship at BGauss Auto Pvt. Ltd. (Pune) covering EV powertrain simulation, ESP32-based CAN test automation, and mechanical inspection research - mentored by the Head of R&D.",
            highlights: [
                "Validated an EV acceleration model against 6 real checkpoints → 0.19 s mean absolute error",
                "Built a no-code CAN test sequencer in Python/Qt → every run logged as Pass, Fail or Timeout",
                "Modelled the full drive cycle with regen braking and SOC accounting → range estimates from one Simulink model",
                "Assessed scan-to-CAD inspection with structured light and ICP registration → integration risks documented before any investment"
            ],
            links: [],
            featured: true,
            enabled: true,
            details: {
                problem: "Electric two-wheeler development requires tight coordination between powertrain simulation, embedded controller verification, and manufacturing quality inspection. Decisions made in isolation - without visible assumptions and repeatable evidence - lead to costly rework late in the development cycle.",
                objectives: [
                    "Build a modular MATLAB/Simulink EV powertrain model covering the full chain: road load → motor torque → battery power → range.",
                    "Develop a desktop Python/Qt test-automation tool that makes ESP32-class embedded hardware tests repeatable, logged, and outcome-explicit.",
                    "Research structured-light scan-to-CAD inspection feasibility and document the real integration risks for EV manufactured components."
                ],
                methodology: [
                    "Powertrain Track: Modelled longitudinal vehicle dynamics (rolling resistance, grade, aero, inertia), applied traction limits, validated acceleration against 6 reference checkpoints, built a drive-cycle energy layer with regenerative braking (constrained by motor torque map, battery charge power, SOC, and speed), and a range estimator with division-by-zero protection.",
                    "Embedded Track: Built a layered Python/Qt desktop application - a visual no-code sequence editor, a structured serial protocol linking to ESP32 hardware, a DBC-decoded CAN signal condition editor, and an engine producing explicit Pass, Fail, and Timeout outcomes with full session logs.",
                    "Inspection Track: Reviewed structured-light fringe-projection principles, ICP point-cloud registration mathematics, and deviation-to-tolerance mapping. Documented four critical integration risks: reflective surface handling, occlusion on complex geometry, datum-constrained alignment, and measurement uncertainty chain."
                ],
                results: [
                    "Acceleration model: mean absolute checkpoint error of 0.19s, max error 0.31s across six speed targets (30-66 km/h).",
                    "Drive-cycle scenario: 55.46 Wh/km consumption, estimated 48.7 km range under the displayed cycle.",
                    "Test automation prototype exercised across normal, failure, and timeout paths - including unresolved CAN signal timeouts recorded honestly rather than hidden.",
                    "Inspection research produced a five-stage scan-to-CAD framework and a risk register sufficient to scope a proof-of-concept plan."
                ],
                visuals: [
                    "Integrated EV Powertrain Architecture (Simulink)",
                    "Acceleration Validation Dashboard (speed, acceleration, checkpoint comparison table)",
                    "Drive-Cycle Energy Analysis (battery power, regen, SOC, consumption, range)",
                    "Python/Qt Test Automation Workspace",
                    "Visual CAN Sequence Editor & Hardware Profile Safety View"
                ],
                challenges: [
                    "Range estimator required careful protection against division by near-zero distance at run start - solved by a consumption floor and a dual SOC/counter minimum for remaining energy.",
                    "Keeping the test automation tool's Pass vs Timeout distinction explicit was architecturally critical: a timeout indicates missing hardware or wiring, not a software failure - conflating the two hides integration faults.",
                    "Structured-light inspection on reflective EV components (polished brackets, plated surfaces) will saturate fringe projectors - mitigations (scanning spray, polarisation, controlled exposure) were documented as mandatory pre-requisites."
                ],
                interdisciplinaryAnalysis: "This internship united three engineering disciplines that are rarely taught together: vehicle systems modelling, embedded software verification, and manufacturing metrology. The common thread was evidence-driven engineering - every track required defining a reference, measuring or simulating a response, and recording an auditable outcome. The embedded tool demonstrates how software engineering principles (state machines, structured protocols, deterministic teardown) directly improve the credibility of hardware testing - a skill gap that exists in most EV R&D teams today.",
                codeSnippet: {
                    language: "python",
                    filename: "test_runner.py",
                    code: `# Simplified core of the ESP32 CAN test-automation engine
def execute_step(step, serial_port, can_monitor):
    if step.type == "ACTUATE":
        serial_port.send(f"SET {step.pin} {step.value}")
        ack = serial_port.wait_for(f"ACK:{step.pin}", timeout=step.timeout)
        return StepResult.PASS if ack else StepResult.TIMEOUT

    elif step.type == "CAN_CONDITION":
        deadline = time.monotonic() + step.timeout
        while time.monotonic() < deadline:
            signal_val = can_monitor.get(step.signal_name)
            if step.operator(signal_val, step.expected):
                return StepResult.PASS
        return StepResult.TIMEOUT  # Distinct from FAIL - wiring or CAN issue

    elif step.type == "DELAY":
        time.sleep(step.duration_ms / 1000)
        return StepResult.PASS`
                }
            }
        },
        {
            id: "vibration-analysis-system",
            title: "Vision-Based Vibration Analysis",
            domainTags: ["Signal Processing", "Mechanical Diagnostics", "Computer Vision"],
            tools: ["Python", "OpenCV", "NumPy", "SciPy", "FFT", "Butterworth Filters"],
            shortDescription: "Non-contact vibration analysis using video input to extract meaningful frequency-domain and statistical features.",
            highlights: [
                "Tracked motion in ordinary video with Lucas-Kanade optical flow → vibration measured with no contact sensors",
                "Extracted displacement signals over time → raw pixels turned into a measurable waveform",
                "Ran FFT on the extracted signal → dominant frequencies and harmonics identified",
                "Measured the dominant frequency within 0.41-4.38% of the commanded value across six test clips",
                "Computed RMS, skewness and kurtosis → statistical features ready for machine diagnostics"
            ],
            links: [],
            featured: true,
            enabled: true,
            details: {
                problem: "Non-contact vibration measurement is useful when sensors are unavailable or hard to mount; video-based tracking can estimate displacement and dominant frequencies.",
                objectives: [
                    "Track sub-pixel motion of a selected ROI across frames.",
                    "Remove camera shake / global motion.",
                    "Compute displacement vs time and spectrum via FFT.",
                    "Extract dominant frequency peaks and amplitude estimate.",
                    "Validate against a known-frequency test (fan, metronome, phone vibration video)."
                ],
                methodology: [
                    "Calibration: pixels → mm using known scale in frame.",
                    "Motion extraction: feature tracking (e.g., KLT) or phase correlation.",
                    "Denoising: detrending, bandpass, windowing (Hann/Hamming).",
                    "Spectrum: FFT and peak detection; confidence via SNR."
                ],
                results: [
                    "Dominant frequency estimate (Hz) and error vs reference",
                    "Runtime per minute of video",
                    "Minimum detectable amplitude (in pixels/mm) under settings"
                ],
                visuals: [
                    "GIF of ROI tracking overlay",
                    "Displacement-time plot",
                    "FFT spectrum with labeled peaks",
                    "A 'before vs after filtering' comparison plot"
                ],
                challenges: [
                    "Camera shake introduced noise that contaminated low-frequency components, requiring robust global motion compensation.",
                    "Sub-pixel accuracy demanded interpolation techniques beyond basic template matching."
                ],
                interdisciplinaryAnalysis: "This project bridges mechanical engineering (vibration theory), signal processing (FFT, filtering), computer vision (OpenCV tracking), and statistics (feature extraction). It demonstrates how software can replace expensive physical sensors for predictive maintenance applications.",
                codeSnippet: {
                    language: "python",
                    filename: "vibration_analyzer_v11.py",
                    code: `def _analyze_signal(self, data_log, fps):
    # Preprocessing
    sig_x = x_series - np.mean(x_series)
    if self.cfg.DETREND: sig_x = detrend(sig_x)
    if self.cfg.FILTER_TYPE: sig_x = self._apply_filter(sig_x, fps)

    # FFT Computation
    n = len(sig_x)
    freqs = fftfreq(n, 1/fps)
    fft_x = fft(sig_x)
    mag_x = np.abs(fft_x)
    
    # Peak Detection
    pos_mask = freqs >= 0
    pos_freqs = freqs[pos_mask]
    pos_mag_x = mag_x[pos_mask]
    
    idx_x = np.argmax(pos_mag_x[1:]) + 1
    peak_x = pos_freqs[idx_x]`
                }
            }
        },
        {
            id: "pm-bldc-motor-control",
            title: "PM-BLDC Motor Speed Control using ANN + PI",
            domainTags: ["Electrical Machines", "Control Systems", "AI"],
            tools: ["MATLAB", "Simulink"],
            shortDescription: "Hybrid ANN + PI controller for closed-loop speed control of PM-BLDC motor.",
            highlights: [
                "Closed the motor speed loop in MATLAB/Simulink",
                "Trained a 3-8-1 ANN on about 25,000 samples and compared it with the PI controller → 20 ms rise time, 0% overshoot on the tested transient (in simulation)",
                "Mapped the limit: saturation caps the response at 1200-1500 RPM, so the figures hold only inside that range"
            ],
            links: [],
            featured: true,
            enabled: true,
            details: {
                problem: "Classic PI controllers degrade under nonlinearities, parameter variations, and shifting load dynamics in BLDC motors. A rigid system cannot adapt to physical wear or heat.",
                objectives: [
                    "Build an accurate motor model and baseline PI controller to establish a performance floor.",
                    "Train an Artificial Neural Network (ANN) to assist and dynamically tune the control loop.",
                    "Compare classical PI vs the Hybrid approach across severe disturbance and load step scenarios."
                ],
                methodology: [
                    "Data Collection: Ran extensive Simulink simulations with the baseline PI controller to generate training data.",
                    "ANN Architecture: Designed a 3-8-1 feedforward network trained on about 25,000 samples from the PI baseline.",
                    "Integration: Embedded the trained ANN back into the primary control loop to adjust parameters in real-time."
                ],
                results: [
                    "In simulation: 20 ms rise time and 0% overshoot on the tested speed transient.",
                    "Saturation limits the response at 1200-1500 RPM; results outside that range were not claimed.",
                    "Compared directly against the PI controller on the same model."
                ],
                visuals: [
                    "Hybrid Control Architecture Diagram",
                    "Speed response vs setpoint tracking plot",
                    "Disturbance rejection characteristics",
                    "ANN Loss Curve and Error distribution"
                ],
                challenges: [
                    "Training data generation required extensive simulation time to cover the full operating envelope.",
                    "Preventing ANN overfitting while maintaining real-time inference speed was a delicate balance."
                ],
                interdisciplinaryAnalysis: "This project merges electrical machine theory, classical control engineering (PI controllers), and artificial intelligence (neural networks). It exemplifies how AI can augment - not replace - traditional engineering methods, creating adaptive systems that outperform either approach alone."
            }
        },
        {
            id: "kairo-ai-productivity",
            title: "KAIRO: Calm Focus & Study Workspace",
            domainTags: ["Web App", "AI Integration", "UX Engineering"],
            tools: ["React", "TypeScript", "Vite", "Web Audio API", "Cloudflare Workers"],
            shortDescription: "A local-first focus and study app: Pomodoro dial, folder-tree tasks, an ambient sound studio, flashcards and a year-long focus record. Free, no account, works offline.",
            highlights: [
                "Built a drag-to-set analog focus dial with keyboard shortcuts → every session banks its minutes to a task",
                "Built an ambient studio with 82 soundscapes, lofi radio and a Web Audio binaural/noise synth → sounds cached for offline play",
                "Connected KAIRO to AI chat assistants → plan an exam, turn notes into flashcards, ask what is due today",
                "Tracked focus over 371 days with streaks and .ics export → progress visible at a glance"
            ],
            links: [
                { label: "Open KAIRO (live app)", url: "https://kairo.makekairo.workers.dev" },
                { label: "Case Study", url: "/projects/kairo-ai-productivity" }
            ],
            liveUrl: "https://kairo.makekairo.workers.dev",
            media: {
                film: { src: "/projects/kairo/launch-film.mp4", poster: "/projects/kairo/launch-film-poster.jpg", title: "KAIRO launch film" },
                clips: [
                    { src: "/projects/kairo/ai-features.mp4", poster: "/projects/kairo/ai-features-poster.jpg", title: "AI chat + KAIRO", caption: "Plan an exam, make flashcards, see what is due" },
                    { src: "/projects/kairo/explainer.mp4", poster: "/projects/kairo/explainer-poster.jpg", title: "How KAIRO works", caption: "Three steps on the real app, in 50 seconds" }
                ]
            },
            featured: true,
            enabled: true,
            details: {
                problem: "Study tools are split across a timer app, a to-do list, a music tab and a flashcard deck. Every switch costs focus. KAIRO puts one project, one task and one moment on screen, and keeps everything else out of the way.",
                objectives: [
                    "Make starting a focus session a single gesture: drag the dial, press Space.",
                    "Tie every minute of focus to a real task so progress is measurable.",
                    "Give sound its own studio: ambient layers, lofi radio and a synthesizer, playable offline.",
                    "Keep data on the device: no account, no telemetry, works offline.",
                    "Let AI chat assistants read and add study plans, flashcards and sessions."
                ],
                methodology: [
                    "Focus: an analog SVG dial set by dragging (1 to 60 min), Space/S/R/E shortcuts, and a deep-focus mode that pauses when the tab is hidden.",
                    "Tasks: folder-tree sidebar with resizable width and nested subtasks; data is versioned, normalized and clamped on every load.",
                    "Audio: Web Audio API binaural beats, isochronic pulses and pink/brown/white noise, plus 82 ambient soundscapes cached with CacheStorage.",
                    "Study: spaced-repetition flashcards and exam plans that AI chat assistants can create through KAIRO's own connector.",
                    "Progress: a 371-day heatmap, streaks, weekly bars, top tasks and RFC 5545 .ics calendar export.",
                    "Design: a single Washi stylesheet (sumi ink on washi paper, vermilion only for the active element), reduced-motion support and keyboard navigation."
                ],
                results: [
                    "Live and free at kairo.makekairo.workers.dev, with no account needed.",
                    "Works offline once sounds are cached.",
                    "Launch film, AI-features clip and explainer produced for the release."
                ],
                visuals: [
                    "Launch film",
                    "AI chat + KAIRO clip",
                    "Explainer clip"
                ],
                challenges: [
                    "Browser autoplay rules meant audio could only start after a user gesture, so playback is gated behind the first interaction.",
                    "Switching sound layers without clicks or pops needed careful gain ramps in the Web Audio graph.",
                    "Keeping a dense tool calm required one accent colour, reserved for whatever is active right now."
                ],
                interdisciplinaryAnalysis: "KAIRO joins front-end engineering (React, TypeScript, state that survives reloads), signal processing (Web Audio synthesis of binaural beats and coloured noise), learning science (spaced repetition) and visual design (a single restrained design system). It is the clearest example of my habit of building the tool I need and then shaping it so other people can use it."
            }
        },
        {
            id: "synchronous-buck-converter",
            title: "100W Synchronous Buck Converter (Hardware Design)",
            domainTags: ["Power Electronics", "PCB Design", "Embedded Systems"],
            tools: ["STM32", "Altium Designer", "MATLAB", "Simulink", "C++"],
            shortDescription: "End-to-end design, simulation, and hardware implementation of a 100W synchronous buck converter with custom magnetics.",
            highlights: [
                "Designed and fabricated a custom 100 W PCB → 92% measured peak efficiency",
                "Hand-wound the inductor → magnetics tuned to this converter rather than an off-the-shelf part",
                "Ran cascaded PI loops on an STM32 → regulated output under closed-loop control",
            ],
            links: [],
            featured: true,
            enabled: false, // kept out of applications on purpose (see CV notes),
            details: {
                problem: "Most academic power electronics projects stop at simulation. True power converter design requires navigating non-ideal parasitics, thermal management, gate-drive layout, and embedded digital control in actual hardware.",
                objectives: [
                    "Design and fabricate a 100W synchronous buck converter PCB.",
                    "Wind a custom inductor to meet specific ripple current targets.",
                    "Implement cascaded voltage/current PI control loops on an STM32 microcontroller.",
                    "Benchmark actual hardware efficiency against MATLAB/Simulink theoretical models."
                ],
                methodology: [
                    "Simulation: Modeled the power stage and derived the small-signal transfer functions in MATLAB to tune the theoretical PI gains.",
                    "Hardware Design: Selected low-Rds(on) MOSFETs and designed the PCB layout prioritizing minimizing the high-frequency switching loop area.",
                    "Magnetics: Calculated core size and wire gauge, then hand-wound the main inductor.",
                    "Firmware: Wrote bare-metal C++ for the STM32 to handle high-frequency PWM generation and ADC sampling for the closed-loop control."
                ],
                results: [
                    "Successfully fabricated and tested the 100W hardware prototype.",
                    "Achieved a measured peak efficiency of 92%, validating the synchronous rectification benefits.",
                    "Cascaded digital control loop maintained <2% voltage ripple during severe load steps."
                ],
                visuals: [
                    "Altium PCB Layout",
                    "Fully Assembled Hardware Prototype",
                    "Oscilloscope Traces of Gate Drive & Ripple",
                    "Efficiency vs Load Curve (Simulated vs Actual)"
                ]
            }
        },
        {
            id: "design-direction-anirveda",
            title: "Brand Identity & Design Direction",
            domainTags: ["Creative Direction", "UI/UX", "Brand Design"],
            tools: ["Figma", "Illustrator", "After Effects"],
            shortDescription: "Complete visual identity and event branding for Anirveda PDEU from the start of the 24-25 committee reveal to just before the 25-26 reveal.",
            highlights: [
                "Set the visual direction for the design team → one consistent identity across the whole committee term",
                "Defined the brand for the club's hackathon → every touchpoint designed in one visual language",
                "Produced aftermovies and motion typography → event recaps published on Instagram"
            ],
            links: [
                { label: "View on Instagram", url: "https://instagram.com/anirvedapdeu" }
            ],
            featured: false,
            enabled: true,
            details: {
                problem: "The organization needed a cohesive visual identity that could scale across diverse events while maintaining a premium, tech-focused aesthetic.",
                objectives: [
                    "Establish a unified design system and brand guidelines.",
                    "Streamline the creative pipeline for rapid event deployment.",
                    "Elevate the perceived quality of the club to attract corporate sponsors."
                ],
                methodology: [
                    "Developed a modular component library in Figma for social media assets.",
                    "Implemented strict color grading and typography rules (Space Grotesk + Inter).",
                    "Created motion graphics templates to reduce video production turnaround."
                ],
                results: [
                    "Kept one visual identity from the 2024-25 committee reveal to the 2025-26 reveal.",
                    "Published aftermovies and event recaps on the club's Instagram."
                ],
                visuals: [],
                interdisciplinaryAnalysis: "This role required blending creative intuition with engineering precision. Design systems are fundamentally similar to software architectures - they require modularity, reusability, and clear documentation. Managing the design team involved agile methodologies, sprint planning, and version control (via Figma), demonstrating that engineering principles apply directly to creative domains."
            }
        }
    ],
    experience: [
        {
            org: "Anirveda PDEU",
            location: "Gandhinagar, Gujarat",
            roles: [
                {
                    title: "Advisor",
                    category: "Leadership",
                    date: "Jun 2026 - Present",
                    details: [
                        "Advise the current committee on event planning and club operations."
                    ]
                },
                {
                    title: "Vice President",
                    category: "Leadership & Strategy",
                    date: "Jul 2025 - Jun 2026",
                    details: [
                        "Set the club's strategy and yearly operating roadmap.",
                        "Coordinated the Technical, Design, PR, Logistics, Finance, Content and Outreach sub-committees.",
                        "Delivered the BREACH Hackathon and the INTROVIA technical fest."
                    ]
                },
                {
                    title: "Graphic Design and Video Editing Head",
                    category: "Creative Direction",
                    date: "Jul 2024 - Jun 2025",
                    details: [
                        "Defined the visual language and brand identity for the entire organization.",
                        "Mentored designers and video editors.",
                        "Produced aftermovies, promotional reels and digital assets."
                    ]
                }
            ]
        },
        {
            org: "Google Developer Group on Campus, PDEU",
            location: "Gandhinagar, Gujarat",
            roles: [
                {
                    title: "Graphic Designing Core",
                    category: "Community Design",
                    date: "Oct 2024 - Aug 2025",
                    details: [
                        "Creating specialized design assets to bridge the gap between complex tech and student audience.",
                        "Designing event identities for workshops, seminars, and hackathons.",
                        "Producing technical motion graphics for event teasers.",
                        "Collaborating on UI/UX assets for community-driven projects."
                    ]
                }
            ]
        }
    ],
    collaborativeExperiences: [
        {
            title: "BREACH Hackathon - Cross-Functional Event Leadership",
            context: "As Vice President of Anirveda, I helped organise BREACH, a multi-day hackathon with industry judges and corporate sponsors.",
            role: "Event Architect & Cross-Committee Coordinator",
            teamDynamics: "The organising team spanned the Technical, Design, PR, Logistics, Finance, Content and Outreach sub-committees. Each committee had different priorities and working styles - the design team operated on tight creative deadlines while logistics needed long lead times.",
            conflictResolution: "A significant conflict arose when the PR team's social media timeline clashed with the design team's capacity. The PR team wanted daily content drops, but the design complexity required more time per asset. I mediated by restructuring the content calendar into 'heavyweight' (quality pieces) and 'lightweight' (quick template-based posts) tiers, satisfying both quality standards and posting frequency. This taught me that effective conflict resolution isn't about choosing sides - it's about reframing the problem.",
            achievements: [
                "Established a reusable operational framework for future events",
                "Built strong cross-committee relationships that improved club collaboration long-term"
            ]
        },
        {
            title: "GDG x Anirveda - Inter-Club Technical Workshop Series",
            context: "Collaborated with Google Developer Group on Campus to deliver a joint workshop series on 'Design Meets Development', bridging the gap between UI/UX design and frontend engineering.",
            role: "Workshop Co-facilitator & Design Lead",
            teamDynamics: "Working across two different club cultures (GDG's developer-first approach vs. Anirveda's design-first approach) required careful alignment of goals and communication styles. We established shared Notion boards and weekly sync calls.",
            achievements: [
                "Delivered 3 workshops attended by 100+ students collectively",
                "Created a shared resource library used by both clubs",
                "Demonstrated that inter-club collaboration amplifies reach and impact"
            ]
        }
    ]
};
