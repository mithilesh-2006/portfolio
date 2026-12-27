(() => {
    'use strict';

    const scrollProgress = document.getElementById('scrollProgress');
    const siteHeader = document.getElementById('siteHeader');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    // ========== SCROLL PROGRESS & HEADER STATE ==========
    function handleScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        }

        if (siteHeader) {
            siteHeader.classList.toggle('scrolled', scrollTop > 24);
        }

        updateActiveNav(scrollTop);
    }

    function updateActiveNav(scrollTop) {
        const offset = 130;
        let currentId = '';

        sections.forEach((section) => {
            const top = section.offsetTop - offset;
            const height = section.offsetHeight;
            if (scrollTop >= top && scrollTop < top + height) {
                currentId = section.id;
            }
        });

        navItems.forEach((link) => {
            const href = link.getAttribute('href');
            const isMatch =
                href === `#${currentId}` ||
                (currentId === 'work' && (href === '#skills' || href === '#projects'));
            link.classList.toggle('active', isMatch);
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ========== MOBILE NAVIGATION ==========
    function closeMobileMenu() {
        if (!menuToggle || !navLinks) return;
        menuToggle.classList.remove('open');
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.classList.toggle('open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navItems.forEach((item) => {
            item.addEventListener('click', closeMobileMenu);
        });
    }

    // ========== SCROLL REVEAL ==========
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('visible'));
    }

    // ========== PROJECT CATEGORY FILTERING & SECTION FLIP CARDS ==========
    const filterButtons = document.querySelectorAll('.filter-btn');
    const miniProjects = document.querySelectorAll('.mini-project-item');
    const sectionFlipCards = document.querySelectorAll('.section-flip-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            miniProjects.forEach((item) => {
                const categories = (item.dataset.category || '').split(' ');
                const shouldShow = filter === 'all' || categories.includes(filter);
                item.classList.toggle('is-hidden', !shouldShow);
            });
        });
    });

    sectionFlipCards.forEach((card) => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('[data-open-case]') || e.target.closest('.filter-btn')) return;
            if (e.target.closest('.sflip-close-btn')) {
                card.classList.remove('is-flipped');
                return;
            }
            if (e.target.closest('.section-flip-back')) return;
            card.classList.toggle('is-flipped');
        });
    });

    // Auto-flip target card when clicking Skills or Projects in navbar
    navItems.forEach((link) => {
        link.addEventListener('click', () => {
            const href = link.getAttribute('href');
            if (href === '#skills' || href === '#projects') {
                const targetCard = document.querySelector(href);
                if (targetCard) {
                    sectionFlipCards.forEach((c) => c.classList.remove('is-flipped'));
                    targetCard.classList.add('is-flipped');
                }
            }
        });
    });

    // ========== SPLIT-SCREEN CASE STUDY MODAL ==========
    const CASE_STUDIES = {
        allocation: {
            title: 'Project Allocation System',
            role: 'UI Design & Full-Stack',
            year: '2025 • PSG iTech SDC',
            stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'GitHub'],
            phases: [
                { label: '01. Problem', text: 'Manual spreadsheets caused duplicate project assignments, unclear mentor availability, and slow status tracking inside the Software Development Center.' },
                { label: '02. Trade-offs', text: 'Chose server-rendered PHP + MySQL over a heavy SPA to deploy reliably on campus Apache servers with zero build-step friction.' },
                { label: '03. Solution', text: 'Built separate Admin and Guide portals to manage student group allocation and mentor assignment, with automated email notifications.' },
                { label: '04. Impact', text: 'Streamlined project allocation across student batches and eliminated manual matching errors.' }
            ],
            tabs: [
                { label: 'Admin Portal', heading: 'Allocation Dashboard', summary: 'Centralized queue showing unassigned student groups, mentor capacity, and automated email triggers.', steps: ['1. Filter unallocated groups by domain', '2. Assign guide & balance mentor load', '3. Send automated confirmation emails'] },
                { label: 'Guide Portal', heading: 'Mentor Review View', summary: 'Dedicated portal for faculty guides to review assigned groups, problem statements, and progress.', steps: ['1. View assigned student teams', '2. Approve or request topic revisions', '3. Track milestone submissions'] },
                { label: 'Data Model', heading: 'Relational Schema', summary: 'Normalized MySQL tables linking students, groups, guides, and notification logs.', steps: ['Groups ↔ Guides (load-balanced)', 'Users ↔ Role Portals (Admin / Guide)', 'Email Queue ↔ Automated dispatch'] }
            ]
        },
        edulink: {
            title: 'EduLink — Faculty Student Notice System',
            role: 'Full-Stack & UI',
            year: '2025 • Academic Platform',
            stack: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS'],
            phases: [
                { label: '01. Problem', text: 'Important academic notices get buried in chat groups, leaving faculty with no visibility into which students actually read them.' },
                { label: '02. Trade-offs', text: 'Selected Flask + SQLite for a lightweight, zero-config deployment that handles fast read-receipt writes without external DB overhead.' },
                { label: '03. Solution', text: 'Built a web-based notice portal with targeted announcements and per-student read-status tracking backed by SQLite.' },
                { label: '04. Impact', text: 'Gave faculty real-time read-acknowledgment visibility and kept academic notices organized in one searchable feed.' }
            ],
            tabs: [
                { label: 'Faculty Feed', heading: 'Notice & Read Analytics', summary: 'Publish targeted academic notices and inspect live student read-status counts.', steps: ['1. Compose notice with department/batch tag', '2. Store & publish via Flask + SQLite', '3. Monitor read-status completion rate'] },
                { label: 'Student View', heading: 'Notice Inbox', summary: 'Clean unread/read notice stream ensuring no academic deadline is missed.', steps: ['1. View unread notices highlighted at top', '2. Open notice to record read timestamp', '3. Filter past notices by category'] }
            ]
        },
        nexpa: {
            title: 'Nexpa — AI Reimbursement System',
            role: 'AI & Backend Lead',
            year: '2025 • FinTech Workflow',
            stack: ['Flask', 'Supabase', 'AI Validation', 'Python'],
            phases: [
                { label: '01. Problem', text: 'Organizations lose hours manually verifying paper receipts, checking policy limits, and categorizing employee expense claims.' },
                { label: '02. Trade-offs', text: 'Paired Flask microservices with Supabase Postgres & Storage instead of custom auth/file servers, cutting setup time in half.' },
                { label: '03. Solution', text: 'Built an automated claim pipeline with AI-assisted receipt validation, policy rule checks, and multi-stage approval routing.' },
                { label: '04. Impact', text: 'Reduced manual review overhead with automated categorization and instant anomaly flagging.' }
            ],
            tabs: [
                { label: 'AI Check', heading: 'Smart Receipt Validator', summary: 'Extracts vendor, date, and line totals while flagging out-of-policy items automatically.', steps: ['1. Upload receipt image or PDF', '2. AI extracts & categorizes expense', '3. Confidence score routes to approver'] },
                { label: 'Approval Flow', heading: 'Manager Review Queue', summary: 'Clean split-view comparing receipt evidence against policy thresholds.', steps: ['Auto-approve low-risk claims', 'Escalate flagged anomalies', 'Sync payout status to Supabase'] }
            ]
        },
        certificate: {
            title: 'E-Certificate Generator',
            role: 'Solo Build',
            year: '2025 • Automation',
            stack: ['Python', 'PDF Generation', 'Batch Processing'],
            phases: [
                { label: '01. Problem', text: 'Generating hundreds of personalized event certificates manually in design tools is slow and prone to spelling mistakes.' },
                { label: '02. Trade-offs', text: 'Used coordinate-precise Python PDF rendering over HTML-to-PDF engines for deterministic typography and fast batch speed.' },
                { label: '03. Solution', text: 'Created a data-driven Python pipeline reading participant CSVs, centering dynamic names/IDs, and exporting print-ready PDFs.' },
                { label: '04. Impact', text: 'Generates complete event certificate batches in seconds with consistent alignment and zero manual edits.' }
            ],
            tabs: [
                { label: 'Batch Pipeline', heading: 'CSV → PDF Engine', summary: 'Reads participant rosters and maps fields onto high-DPI certificate templates.', steps: ['1. Validate CSV headers & names', '2. Auto-scale font for long names', '3. Export named PDFs + verification IDs'] },
                { label: 'Template Spec', heading: 'Layout & Typography', summary: 'Safe-margin bounding boxes ensure names and dates never overlap seals.', steps: ['Centered anchor alignment', 'Custom serif & sans font pairing', 'Embedded unique serial footer'] }
            ]
        },
        domotics: {
            title: 'DOMOTICS Smart Home',
            role: 'Embedded & IoT',
            year: '2024 • Hardware Prototype',
            stack: ['Arduino', 'C', 'IoT Sensors', 'Security'],
            phases: [
                { label: '01. Problem', text: 'Entry-level home setups often lack unified, affordable monitoring for gas leaks, fire hazards, lighting, and perimeter breaches.' },
                { label: '02. Trade-offs', text: 'Implemented deterministic C polling on Arduino with hardware interrupts for critical alarms rather than relying solely on cloud latency.' },
                { label: '03. Solution', text: 'Integrated 5 sensor/control modules (gas, LDR light, keypad lock, flame, and laser tripwire) into a single responsive control unit.' },
                { label: '04. Impact', text: 'Delivered an end-to-end physical prototype demonstrating real-time hazard alerts and automated access control.' }
            ],
            tabs: [
                { label: 'Sensor Mesh', heading: '5-Module Automation', summary: 'Continuous threshold monitoring across safety, lighting, and access subsystems.', steps: ['Gas & Flame → Instant buzzer + alert', 'LDR → Automated ambient lighting', 'Keypad + Laser → Perimeter lock'] },
                { label: 'Control Loop', heading: 'Embedded C Logic', summary: 'Low-latency sensor reads with debounced keypad input and fail-safe states.', steps: ['Poll analog hazard channels', 'Verify 4-digit keypad state', 'Trigger relay & alarm outputs'] }
            ]
        },
        stress: {
            title: 'Stress Analyzer using Polarization',
            role: 'Research & Data Analysis',
            year: '2024 • Applied Physics',
            stack: ['Optics', 'Polarization', 'Python', 'Data Analysis'],
            phases: [
                { label: '01. Problem', text: 'Internal residual stress in transparent amorphous materials is invisible to the naked eye yet causes sudden structural failure.' },
                { label: '02. Trade-offs', text: 'Combined a physical circular polariscope setup with Python intensity analysis instead of expensive industrial sensors.' },
                { label: '03. Solution', text: 'Captured fringe patterns under polarized light and analyzed stress distribution gradients computationally.' },
                { label: '04. Impact', text: 'Demonstrated accurate non-destructive stress visualization bridging optical physics and Python data analysis.' }
            ],
            tabs: [
                { label: 'Optical Setup', heading: 'Polariscope Pipeline', summary: 'Light passes through polarizer, stressed specimen, and analyzer to reveal isochromatic fringes.', steps: ['1. Polarize incident light source', '2. Pass through amorphous specimen', '3. Capture fringe patterns for analysis'] },
                { label: 'Python Analysis', heading: 'Stress Gradient Mapping', summary: 'Quantifies fringe density to highlight high-stress concentration zones.', steps: ['Normalize RGB intensity channels', 'Detect fringe order transitions', 'Map relative stress regions'] }
            ]
        }
    };

    const caseModal = document.getElementById('caseModal');
    const caseModalClose = document.getElementById('caseModalClose');
    const caseModalRole = document.getElementById('caseModalRole');
    const caseModalYear = document.getElementById('caseModalYear');
    const caseModalTitle = document.getElementById('caseModalTitle');
    const casePreviewTabs = document.getElementById('casePreviewTabs');
    const casePreviewStage = document.getElementById('casePreviewStage');
    const casePhases = document.getElementById('casePhases');
    const caseStack = document.getElementById('caseStack');

    function renderPreviewTab(tab) {
        if (!casePreviewStage) return;
        const stepsHtml = tab.steps.map((s) => `<div class="preview-flow-step">${s}</div>`).join('');
        casePreviewStage.innerHTML = `
            <div>
                <h4>${tab.heading}</h4>
                <p style="margin-top: 0.45rem;">${tab.summary}</p>
            </div>
            <div class="preview-flow-steps">${stepsHtml}</div>
        `;
    }

    function openCaseStudy(key) {
        const data = CASE_STUDIES[key];
        if (!data || !caseModal) return;

        caseModalRole.textContent = data.role;
        caseModalYear.textContent = data.year;
        caseModalTitle.textContent = data.title;

        casePhases.innerHTML = data.phases
            .map((p) => `<div class="case-phase"><h4>${p.label}</h4><p>${p.text}</p></div>`)
            .join('');

        caseStack.innerHTML = data.stack.map((tech) => `<span>${tech}</span>`).join('');

        casePreviewTabs.innerHTML = data.tabs
            .map((t, idx) => `<button type="button" class="preview-tab ${idx === 0 ? 'active' : ''}" data-tab-idx="${idx}">${t.label}</button>`)
            .join('');

        renderPreviewTab(data.tabs[0]);

        casePreviewTabs.querySelectorAll('.preview-tab').forEach((tabBtn) => {
            tabBtn.addEventListener('click', () => {
                casePreviewTabs.querySelectorAll('.preview-tab').forEach((b) => b.classList.remove('active'));
                tabBtn.classList.add('active');
                renderPreviewTab(data.tabs[Number(tabBtn.dataset.tabIdx)]);
            });
        });

        caseModal.hidden = false;
        caseModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeCaseStudy() {
        if (!caseModal || caseModal.hidden) return;
        caseModal.hidden = true;
        caseModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open-case]').forEach((btn) => {
        btn.addEventListener('click', () => openCaseStudy(btn.dataset.openCase));
    });

    if (caseModalClose) {
        caseModalClose.addEventListener('click', closeCaseStudy);
    }

    if (caseModal) {
        caseModal.addEventListener('click', (e) => {
            if (e.target === caseModal) closeCaseStudy();
        });
    }

    // ========== COPY EMAIL WITH TOAST FEEDBACK ==========
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyEmailMobileBtn = document.getElementById('copyEmailMobileBtn');
    const copyToast = document.getElementById('copyToast');
    const copyToastMobile = document.getElementById('copyToastMobile');

    async function copyPrimaryEmail() {
        const email =
            (copyEmailBtn && copyEmailBtn.dataset.email) ||
            (copyEmailMobileBtn && copyEmailMobileBtn.dataset.email) ||
            'mithileshprabu3@gmail.com';
        let msg = `Email: ${email}`;
        try {
            await navigator.clipboard.writeText(email);
            msg = `Copied ${email} to clipboard!`;
        } catch {
            // Clipboard unavailable
        }

        [copyToast, copyToastMobile].forEach((toast) => {
            if (!toast) return;
            toast.textContent = msg;
            clearTimeout(toast._timer);
            toast._timer = setTimeout(() => {
                toast.textContent = '';
            }, 3200);
        });
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', copyPrimaryEmail);
    }
    if (copyEmailMobileBtn) {
        copyEmailMobileBtn.addEventListener('click', copyPrimaryEmail);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
            closeCaseStudy();
        }
    });

    // ========== DYNAMIC FOOTER YEAR ==========
    const yearEl = document.getElementById('yearNow');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // ========== TYPEWRITER ANIMATION FOR MITHILESH P ==========
    const typewriterEl = document.getElementById('typewriterName');
    if (typewriterEl) {
        const fullText = typewriterEl.dataset.text || 'Mithilesh P';
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!prefersReduced) {
            const caret = document.createElement('span');
            caret.className = 'typewriter-caret';
            caret.setAttribute('aria-hidden', 'true');

            let index = 0;
            let isDeleting = false;

            function tickTypewriter() {
                typewriterEl.textContent = fullText.slice(0, index);
                typewriterEl.appendChild(caret);

                let delay = isDeleting ? 65 : 115;

                if (!isDeleting && index < fullText.length) {
                    index += 1;
                } else if (!isDeleting && index === fullText.length) {
                    isDeleting = true;
                    delay = 2600;
                } else if (isDeleting && index > 0) {
                    index -= 1;
                } else {
                    isDeleting = false;
                    delay = 450;
                }

                setTimeout(tickTypewriter, delay);
            }

            tickTypewriter();
        }
    }
})();
