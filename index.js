  
        // Ensure all scripts run after the DOM is loaded
        window.onload = function () {
            
            // AOS Initialization
            AOS.init({
                duration: 1000,
                once: true,  
                easing: 'ease-out-cubic'
            });
            
            // --- Smooth Mobile Menu Toggle ---
            document.getElementById('mobile-menu-button').addEventListener('click', function() {
                const menu = document.getElementById('mobile-menu');
                menu.classList.toggle('open');
            });

            // Hide mobile menu after clicking a link
            document.querySelectorAll('#mobile-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    document.getElementById('mobile-menu').classList.remove('open');
                });
            });

            // Set current year in footer
            document.getElementById('current-year').textContent = new Date().getFullYear();

            // --- Transparent Nav on Scroll ---
            window.addEventListener('scroll', () => {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });

            // --- Animated Counters ---
            function animateCounters() {
                const counters = document.querySelectorAll('.counter');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    const increment = target / 100;
                    let current = 0;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current);
                        }
                    }, 20);
                });
            }

            // Trigger counters on scroll
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounters();
                        observer.unobserve(entry.target);
                    }
                });
            });
            observer.observe(document.querySelector('#about'));

            // --- Swiper for Testimonials ---
            new Swiper('.testimonial-swiper', {
                loop: true,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                autoplay: {
                    delay: 5000,
                },
                effect: 'fade',
            });

            // --- Portfolio Filter ---
            const filterBtns = document.querySelectorAll('.filter-btn');
            const portfolioItems = document.querySelectorAll('.portfolio-grid > a');
            
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    const filter = btn.textContent.toLowerCase();
                    portfolioItems.forEach(item => {
                        const category = item.querySelector('[data-category]').getAttribute('data-category');
                        if (filter === 'all' || category === filter) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });

            // --- Smooth Reveal on Scroll ---
            const reveals = document.querySelectorAll('.reveal');
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            });
            reveals.forEach(reveal => revealObserver.observe(reveal));

            // --- Three.js Setup for Hero Canvas (Enhanced Parallax-like) ---
            function setupThreeJS() {
                const canvas = document.getElementById('hero-canvas');
                if (!canvas) return;

                let scene, camera, renderer, particles;
                const particleCount = 200;

                function init() {
                    const heroSection = document.getElementById('home');
                    const width = heroSection.clientWidth;
                    const height = heroSection.clientHeight;
                    canvas.width = width;
                    canvas.height = height;

                    scene = new THREE.Scene();
                    
                    camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
                    camera.position.z = 10;

                    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
                    renderer.setSize(width, height);
                    
                    const geometry = new THREE.BufferGeometry();
                    const vertices = [];
                    
                    for (let i = 0; i < particleCount; i++) {
                        const x = (Math.random() * 20 - 10);
                        const y = (Math.random() * 20 - 10);
                        const z = (Math.random() * 20 - 10);
                        vertices.push(x, y, z);
                    }

                    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
                    
                    const material = new THREE.PointsMaterial({
                        color: 0xD4AF37,
                        size: 0.05,
                        transparent: true,
                        opacity: 0.8
                    });

                    particles = new THREE.Points(geometry, material);
                    scene.add(particles);

                    window.addEventListener('resize', onWindowResize, false);

                    // Mouse parallax effect
                    document.addEventListener('mousemove', onMouseMove);
                }

                function onWindowResize() {
                    const heroSection = document.getElementById('home');
                    const width = heroSection.clientWidth;
                    const height = heroSection.clientHeight;

                    canvas.width = width;
                    canvas.height = height;
                    
                    camera.aspect = width / height;
                    camera.updateProjectionMatrix();
                    renderer.setSize(width, height);
                }

                function onMouseMove(event) {
                    if (particles) {
                        const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
                        const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
                        particles.rotation.y = mouseX * 0.1;
                        particles.rotation.x = mouseY * 0.1;
                    }
                }

                function animate() {
                    requestAnimationFrame(animate);

                    if (particles) {
                        particles.rotation.y += 0.0005;
                        particles.rotation.x += 0.0002;
                    }
                    
                    renderer.render(scene, camera);
                }

                init();
                animate();
            }
            
            if (typeof THREE !== 'undefined') {
                setupThreeJS();
            } else {
                console.error("Three.js not loaded. Skipping 3D background initialization.");
            }
        };
 