/* ========================================
   Portfolio Website JavaScript
   Idumath Prabashan - Data Analytics
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollEffects();
    initSkillBars();
    initChatbot();
    initContactForm();
    initAnimations();
});

/* ========================================
   Navigation
   ======================================== */
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu on link click
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

/* ========================================
   Scroll Effects
   ======================================== */
function initScrollEffects() {
    // Intersection Observer for fade-in animations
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

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        section.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/* ========================================
   Skill Bars Animation
   ======================================== */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const percentage = progress.getAttribute('data-progress');
                setTimeout(() => {
                    progress.style.width = percentage + '%';
                }, 200);
                observer.unobserve(progress);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => observer.observe(bar));
}

/* ========================================
   AI Chatbot
   ======================================== */
function initChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbot = document.getElementById('chatbot');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');

    // Toggle chatbot
    chatbotToggle.addEventListener('click', () => {
        chatbot.classList.toggle('active');
    });

    // Close chatbot
    chatbotClose.addEventListener('click', () => {
        chatbot.classList.remove('active');
    });

    // Send message function
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        chatbotInput.value = '';

        // Simulate bot response
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 500);
    }

    // Add message to chat
    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type === 'user' ? 'user-message' : 'bot-message'}`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Get bot response based on user input
    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Skills related
        if (lowerMessage.includes('skill') || lowerMessage.includes('know') || lowerMessage.includes('tech')) {
            return `I have strong technical skills in <strong>Power BI</strong>, <strong>SQL</strong>, <strong>Python</strong>, and <strong>Microsoft Excel</strong>. I also have proficiency in <strong>HTML, CSS and JavaScript</strong> for web development. My soft skills include analytical thinking, problem-solving, and effective communication.`;
        }
        
        // Projects related
        if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('done')) {
            return `I've completed 5 major projects including a <strong>Global Sales Performance Dashboard</strong> in Power BI, a <strong>Sevix worker Mobile app</strong> using Flutter, a <strong>Travel and Tourism web platform - Guide Lankal </strong> with HTML, CSS and this <strong>Personal Portfolio Website</strong>. Check the Projects section for more details!`;
        }
        
        // Education related
        if (lowerMessage.includes('education') || lowerMessage.includes('university') || lowerMessage.includes('study')) {
            return `I'm currently pursuing my <strong>BT (Hons) in Information and Communication Technology</strong> at <strong>General Sir John Kotelawala Defence University</strong>. I'm Following in Data Analytics and passionate about using data to solve real-world problems.`;
        }
        
        // Contact related
        if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('reach')) {
            return `You can reach me at:<br><br>📧 <strong>Email:</strong> idupraba2002@gmail.com<br>📱 <strong>Phone:</strong> +94 76 291 7299 <br><br>Feel free to send me a message through the contact form!`;
        }
        
        // Certification related
        if (lowerMessage.includes('certification') || lowerMessage.includes('certificate') || lowerMessage.includes('course')) {
            return `I have completed <strong>7 professional certifications</strong> in areas including  Power BI Data Modelling Basics Tutorial Course,Introduction to SQL, Foundations of Project Management,Python for Beginners and Diploma in Information and Communications Technology. Check the Certifications section for details!`;
        }
        
        // About related
        if (lowerMessage.includes('about') || lowerMessage.includes('who') || lowerMessage.includes('background')) {
            return `I'm <strong>Idumath Prabashan</strong>, an undergraduate ICT student at General Sir John Kotelawala Defence University. I'm passionate about transforming complex data into actionable insights and building a career in Data driven decision making.`;
        }
        
        // Default response
        return `Thank you for your interest! I'm <strong>Idumath Prabashan</strong>, a Data Analytics enthusiast. You can ask me about my <strong>skills</strong>, <strong>projects</strong>, <strong>education</strong>, <strong>certifications</strong>, or <strong>contact</strong> information. I'm happy to help!`;
    }

    // Send button click
    chatbotSend.addEventListener('click', sendMessage);

    // Enter key press
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

/* ========================================
   Contact Form
   ======================================== */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (name && email && message) {
            // Show success message (in production, you'd send to a backend)
            alert(`Thank you, ${name}! Your message has been received. I'll get back to you soon.`);
            contactForm.reset();
        }
    });
}
function initContactForm() {
    const contactForm = document.getElementById('contactForm');[cite: 2]
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();[cite: 2]
        
        const name = document.getElementById('name').value;[cite: 2]
        const email = document.getElementById('email').value;[cite: 2]
        const message = document.getElementById('message').value;[cite: 2]
        
        try {
            const response = await fetch('/.netlify/functions/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message })
            });

            if (response.ok) {
                alert(`Thank you, ${name}! Your message has been sent.`);[cite: 2]
                contactForm.reset();[cite: 2]
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (err) {
            alert("Error connecting to the server.");
        }
    });
}

/* ========================================
   Animations
   ======================================== */
function initAnimations() {
    // Smooth scroll for anchor links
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

    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });

    // Card hover effects
    const cards = document.querySelectorAll('.project-card, .certification-card, .highlight-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}


/* ========================================
   Utility Functions
   ======================================== */

// Format date
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth reveal on scroll
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));