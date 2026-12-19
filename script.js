/**
 * Rooys Soft Tech - Interactive Script
 * Handles animations, form submissions, smooth scroll, stats counter, and interactive modals.
 */

document.addEventListener('DOMContentLoaded', function () {
    // 1. Initialize AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 80
        });
    }

    // 2. Navbar shrink & background change on scroll
    const navbar = document.querySelector('.navbar-custom');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            if (navbar) navbar.classList.add('scrolled');
            if (backToTopBtn) backToTopBtn.classList.add('show');
        } else {
            if (navbar) navbar.classList.remove('scrolled');
            if (backToTopBtn) backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 3. Smooth scrolling for hash links with navbar offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#!') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 70;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - navHeight - 10;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile navbar if open
                const navToggler = document.querySelector('.navbar-toggler');
                const navCollapse = document.querySelector('.navbar-collapse');
                if (navCollapse && navCollapse.classList.contains('show')) {
                    if (navToggler) navToggler.click();
                }
            }
        });
    });

    // 4. Live Counter Animation
    const counters = document.querySelectorAll('.stat-count');
    let countersStarted = false;

    function runCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const stepTime = 25;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.innerText = target;
                    clearInterval(timer);
                } else {
                    counter.innerText = Math.floor(current);
                }
            }, stepTime);
        });
    }

    const statsSection = document.querySelector('.stats-section');
    if (statsSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersStarted) {
                countersStarted = true;
                runCounters();
            }
        }, { threshold: 0.3 });
        observer.observe(statsSection);
    }

    // 5. Portfolio Filtering
    const filterButtons = document.querySelectorAll('.portfolio-filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                filterButtons.forEach(b => b.classList.remove('active', 'btn-primary'));
                filterButtons.forEach(b => b.classList.add('btn-outline-secondary'));
                this.classList.add('active', 'btn-primary');
                this.classList.remove('btn-outline-secondary');

                const filterValue = this.getAttribute('data-filter');
                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 250);
                    }
                });
            });
        });
    }

    // 6. Interactive Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formResponseModal = document.getElementById('formSuccessModal');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending Message...';

            const name = document.getElementById('contactName')?.value || '';
            const email = document.getElementById('contactEmail')?.value || '';
            const service = document.getElementById('contactService')?.value || 'General Inquiry';
            const message = document.getElementById('contactMessage')?.value || '';

            // Simulate realistic submission & prefill WhatsApp action in modal
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                if (formResponseModal) {
                    const waBtn = formResponseModal.querySelector('a[href*="wa.me"]');
                    if (waBtn) {
                        const waText = encodeURIComponent(
                            `Hello Rooys Soft Tech,\nName: ${name}\nEmail: ${email}\nService: ${service}\nDetails: ${message}`
                        );
                        waBtn.href = `https://wa.me/916306333378?text=${waText}`;
                    }
                }

                // Show Bootstrap Modal or Fallback Toast
                if (typeof bootstrap !== 'undefined' && formResponseModal) {
                    const modal = new bootstrap.Modal(formResponseModal);
                    modal.show();
                } else {
                    alert(`Thank you, ${name}! Your inquiry for ${service} has been received. Our team will contact you at ${email} shortly.`);
                }

                contactForm.reset();
            }, 1000);
        });
    }

    // 7. Interactive Quote Request Form (Modal)
    const quoteForm = document.getElementById('quoteModalForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = quoteForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span> Submitting...';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Close quote modal
                const quoteModalElement = document.getElementById('quoteModal');
                if (quoteModalElement && typeof bootstrap !== 'undefined') {
                    const quoteModalInstance = bootstrap.Modal.getInstance(quoteModalElement);
                    if (quoteModalInstance) quoteModalInstance.hide();
                }

                // Show success modal
                if (formResponseModal && typeof bootstrap !== 'undefined') {
                    const modal = new bootstrap.Modal(formResponseModal);
                    modal.show();
                } else {
                    alert('Your quote request has been received. We will get back to you with custom estimates within 24 hours!');
                }

                quoteForm.reset();
            }, 900);
        });
    }

    // 8. Auto set current year in footer
    const currentYearElem = document.getElementById('currentYear');
    if (currentYearElem) {
        currentYearElem.textContent = new Date().getFullYear();
    }

    // 9. Interactive AI & Models Explorer
    const aiTabs = document.querySelectorAll('.ai-tab-btn');
    if (aiTabs.length > 0) {
        const aiModelsData = {
            llm: {
                badge: 'LLM & RAG Enterprise Agents',
                title: 'Custom Fine-Tuned LLMs & Retrieval Pipelines',
                desc: 'We deploy domain-adapted language models with vector search (RAG), tool-calling workflows, and strict enterprise guardrails for CRM automation, document Q&A, and legal/technical copilots.',
                accuracy: '97%',
                latency: '320 ms',
                deployment: 'Cloud / Hybrid VPC',
                tags: ['OpenAI / Gemini APIs', 'Llama & Mistral Fine-Tuning', 'pgvector / FAISS RAG', 'Agentic Workflows']
            },
            vision: {
                badge: 'Computer Vision & Document OCR',
                title: 'High-Precision OCR, Edge Detection & Media Analysis',
                desc: 'Powering our Smart File Scanner & Reader and media archival vaults with real-time document boundary detection, perspective correction, multi-language OCR, and automated video/image tagging.',
                accuracy: '99.1%',
                latency: '85 ms',
                deployment: 'On-Device + Cloud',
                tags: ['ML Kit & TensorFlow Lite', 'Document Edge Detection', 'Multi-Format OCR', 'Video Frame Indexing']
            },
            nlp: {
                badge: 'Indic NLP & Speech Intelligence',
                title: 'Multilingual Typing, Voice Recognition & Translation',
                desc: 'Built into our Indic Keyboard and voice-enabled platforms—delivering fast transliteration, next-word prediction, and speech-to-text across regional Indic and global languages.',
                accuracy: '95.8%',
                latency: '40 ms',
                deployment: 'On-Device Edge',
                tags: ['Indic Transliteration', 'N-Gram & Neural Prediction', 'Speech-to-Text', 'Context Autocorrect']
            },
            analytics: {
                badge: 'Predictive & Media Processing AI',
                title: 'Smart Lead Scoring, Audio DSP & Video Synthesis',
                desc: 'Intelligent CRM lead-conversion scoring, real-time audio pitch/tone processing, and automated image/text-to-video rendering used across our Social Media Screen Recorder and enterprise dashboards.',
                accuracy: '94.5%',
                latency: '110 ms',
                deployment: 'Real-Time Pipeline',
                tags: ['Lead Scoring Models', 'Audio DSP & TTS', 'FFmpeg / MediaCodec AI', 'Anomaly Detection']
            }
        };

        const badgeEl = document.getElementById('aiModelBadge');
        const titleEl = document.getElementById('aiModelTitle');
        const descEl = document.getElementById('aiModelDesc');
        const accEl = document.getElementById('aiMetricAccuracy');
        const accBarEl = document.getElementById('aiMetricAccuracyBar');
        const latEl = document.getElementById('aiMetricLatency');
        const depEl = document.getElementById('aiMetricDeployment');
        const tagsEl = document.getElementById('aiModelTags');

        aiTabs.forEach(tab => {
            tab.addEventListener('click', function () {
                const key = this.getAttribute('data-ai-tab');
                const data = aiModelsData[key];
                if (!data) return;

                aiTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                if (badgeEl) badgeEl.textContent = data.badge;
                if (titleEl) titleEl.textContent = data.title;
                if (descEl) descEl.textContent = data.desc;
                if (accEl) accEl.textContent = data.accuracy;
                if (accBarEl) accBarEl.style.width = data.accuracy;
                if (latEl) latEl.textContent = data.latency;
                if (depEl) depEl.textContent = data.deployment;
                if (tagsEl) {
                    tagsEl.innerHTML = data.tags
                        .map(tag => `<span class="badge bg-primary bg-opacity-25 text-info border border-info border-opacity-25 px-3 py-2">${tag}</span>`)
                        .join('');
                }
            });
        });
    }
});
