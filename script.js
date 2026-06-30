        // ===== AOS Animation Initialization =====
        AOS.init({
            duration: 800,
            once: true,
            offset: 80,
            easing: 'ease-out-cubic',
            disable: function() {
                return window.innerWidth < 480;
            }
        });

        // ===== EmailJS Configuration =====
        const SERVICE_ID = "service_adfsf1q";
        const TEMPLATE_ID = "template_ie5kjvq";
        const PUBLIC_KEY = "bIsipfFixEWUYryCv";

        (function() {
            emailjs.init(PUBLIC_KEY);
        })();

        // ===== Contact Form Handling =====
        document.getElementById('contact-form').addEventListener('submit', function(event) {
            event.preventDefault();

            const btn = this.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<span class="spinner"></span> Sending...';
            btn.disabled = true;

            emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
                .then(function() {
                    // Success
                    btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
                    btn.style.background = 'var(--success)';

                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.style.background = '';
                        btn.disabled = false;
                        document.getElementById('contact-form').reset();
                    }, 3000);
                }, function(error) {
                    console.error("FAILED...", error);
                    btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Try Again';
                    btn.style.background = 'var(--danger)';
                    btn.disabled = false;

                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.style.background = '';
                    }, 3000);
                });
        });

        // ===== Dark Mode Toggle =====
        const toggleBtn = document.getElementById("theme-toggle");
        const themeIcon = toggleBtn.querySelector("i");

        // Check saved theme
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add("dark-mode");
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        }

        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                themeIcon.classList.remove("fa-moon");
                themeIcon.classList.add("fa-sun");
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.remove("fa-sun");
                themeIcon.classList.add("fa-moon");
                localStorage.setItem('theme', 'light');
            }
        });

        // ===== Navbar Scroll Effect =====
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });

        // ===== Mobile Menu Toggle =====
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const navActions = document.getElementById('nav-actions');

        mobileMenuBtn.addEventListener('click', () => {
            navActions.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navActions.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-actions a').forEach(link => {
            link.addEventListener('click', () => {
                navActions.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            });
        });

        // ===== Scroll to Top Button =====
        const scrollTopBtn = document.getElementById('scroll-top');

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // ===== Smooth scroll for anchor links =====
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // ===== Intersection Observer for fade-in animations =====
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in-up').forEach(el => {
            observer.observe(el);
        });
