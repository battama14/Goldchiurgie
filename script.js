// Navigation mobile
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    // Toggle menu mobile
    hamburger.addEventListener('click', function() {
        mobileNav.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Animation hamburger
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Fermer menu mobile au clic sur un lien
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileNav.classList.remove('active');
            hamburger.classList.remove('active');
            
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
    
    // Fermer menu mobile au clic en dehors
    mobileNav.addEventListener('click', function(e) {
        if (e.target === mobileNav) {
            mobileNav.classList.remove('active');
            hamburger.classList.remove('active');
            
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Scroll smooth pour la navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Navbar transparente au scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

// Animation des éléments au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer tous les éléments avec animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.glass-card, .stat-card, .formation-card, .testimonial-card, .creator-card, .faq-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Animation des compteurs avec graphiques
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + (target < 100 ? '%' : '+');
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current) + (target < 100 ? '%' : '+');
            }
        }, 20);
    });
    
    // Créer les graphiques circulaires
    createCircularCharts();
}

// Graphiques circulaires pour les statistiques
function createCircularCharts() {
    // Graphique Membres
    const membersCtx = document.getElementById('membersChart');
    if (membersCtx) {
        new Chart(membersCtx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [500, 100],
                    backgroundColor: ['#FFD700', 'rgba(255, 215, 0, 0.1)'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: false,
                plugins: { legend: { display: false } },
                cutout: '70%'
            }
        });
    }
    
    // Graphique Satisfaction
    const satisfactionCtx = document.getElementById('satisfactionChart');
    if (satisfactionCtx) {
        new Chart(satisfactionCtx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [85, 15],
                    backgroundColor: ['#FFD700', 'rgba(255, 215, 0, 0.1)'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: false,
                plugins: { legend: { display: false } },
                cutout: '70%'
            }
        });
    }
    
    // Graphique Transparence
    const transparencyCtx = document.getElementById('transparencyChart');
    if (transparencyCtx) {
        new Chart(transparencyCtx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [100, 0],
                    backgroundColor: ['#FFD700', 'rgba(255, 215, 0, 0.1)'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: false,
                plugins: { legend: { display: false } },
                cutout: '70%'
            }
        });
    }
}

// Calculateur de position pour Gold et BTC
function calculatePosition() {
    const instrument = document.getElementById('instrument').value;
    const capital = parseFloat(document.getElementById('capital').value) || 0;
    const risk = parseFloat(document.getElementById('risk').value) || 0;
    const stopLoss = parseFloat(document.getElementById('stopLoss').value) || 0;
    
    if (capital > 0 && risk > 0 && stopLoss > 0) {
        const riskAmount = (capital * risk) / 100;
        let positionSize = 0;
        
        if (instrument === 'GOLD') {
            // Pour l'or: 1 lot = 100 onces, valeur du pip = $10
            positionSize = riskAmount / (stopLoss * 10);
        } else if (instrument === 'BTC') {
            // Pour le Bitcoin: 1 lot = 1 BTC, valeur du pip = $1
            positionSize = riskAmount / stopLoss;
        }
        
        // Affichage adaptatif selon la taille
        if (positionSize >= 1) {
            document.getElementById('positionSize').textContent = positionSize.toFixed(2) + ' lots';
        } else if (positionSize >= 0.1) {
            document.getElementById('positionSize').textContent = positionSize.toFixed(2) + ' lots';
        } else {
            document.getElementById('positionSize').textContent = positionSize.toFixed(3) + ' lots';
        }
    } else {
        document.getElementById('positionSize').textContent = 'Veuillez remplir tous les champs';
    }
}

// Auto-calcul en temps réel
document.addEventListener('DOMContentLoaded', function() {
    const calcInputs = document.querySelectorAll('.calc-input input');
    calcInputs.forEach(input => {
        input.addEventListener('input', calculatePosition);
    });
    
    // Calcul initial
    setTimeout(calculatePosition, 1000);
});

// Observer pour les statistiques
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(animateCounters, 500); // Délai pour laisser AOS se terminer
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.addEventListener('DOMContentLoaded', function() {
    const heroStats = document.querySelector('.hero-stats');
    const resultsStats = document.querySelector('.results-stats');
    
    if (heroStats) statsObserver.observe(heroStats);
    if (resultsStats) statsObserver.observe(resultsStats);
});

// Gestion du formulaire de contact
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const formData = new FormData(contactForm);
            const data = {
                prenom: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                niveau: contactForm.querySelector('select').value,
                message: contactForm.querySelector('textarea').value
            };
            
            // Validation simple
            if (!data.prenom || !data.email || !data.niveau) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Simulation d'envoi
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = '📤 Envoi en cours...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('✅ Votre demande a été envoyée avec succès ! Nous vous recontacterons sous 24h.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
});

// Effet parallax léger sur le hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-bg');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Animation des badges au survol
document.addEventListener('DOMContentLoaded', function() {
    const badges = document.querySelectorAll('.badge');
    
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 4px 15px rgba(255, 215, 0, 0.3)';
        });
        
        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
});

// Gestion des liens externes (Telegram, TikTok)
document.addEventListener('DOMContentLoaded', function() {
    // Simuler les liens vers les plateformes
    const telegramLinks = document.querySelectorAll('a[href="#"]:not(.nav-link):not(.mobile-nav-link)');
    
    telegramLinks.forEach(link => {
        if (link.textContent.includes('Telegram') || link.textContent.includes('TikTok')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                if (link.textContent.includes('Telegram Public')) {
                    alert('🔗 Redirection vers le groupe Telegram public de GOLDCHIURGIE...');
                } else if (link.textContent.includes('Telegram Premium')) {
                    alert('⭐ Redirection vers le groupe Telegram premium de GOLDCHIURGIE...');
                } else if (link.textContent.includes('TikTok')) {
                    alert('📱 Redirection vers le compte TikTok de GOLDCHIURGIE...');
                } else if (link.textContent.includes('Télécharger')) {
                    alert('📥 Téléchargement des ebooks GOLDCHIURGIE...');
                }
            });
        }
    });
});

// Effet de typing pour le titre principal
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Démarrer l'animation après un court délai
        setTimeout(typeWriter, 1000);
    }
});

// Gestion des tooltips pour les icônes
document.addEventListener('DOMContentLoaded', function() {
    const icons = document.querySelectorAll('.formation-icon, .contact-icon, .pillar-icon');
    
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
});

// Détection du thème système pour ajustements futurs
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    // L'utilisateur préfère le thème clair
    document.body.classList.add('light-preference');
}

// Gestion de la performance - Lazy loading des images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Console easter egg
console.log(`
🏥 GOLDCHIURGIE - La Chirurgie de Précision du Trading
═══════════════════════════════════════════════════════

Bienvenue dans le code source de GOLDCHIURGIE !
Développé avec ❤️ et précision chirurgicale.

🎯 Fonctionnalités :
• Design moderne avec glassmorphism
• Animations fluides et interactives  
• Navigation responsive
• Optimisations performance

⚠️ Rappel : Le trading comporte des risques.
Ne tradez que ce que vous pouvez vous permettre de perdre.

Contact : Rejoignez-nous sur Telegram !
`);

// Fonction utilitaire pour déboguer
window.GOLDCHIURGIE = {
    version: '1.0.0',
    debug: false,
    log: function(message) {
        if (this.debug) {
            console.log(`[GOLDCHIURGIE] ${message}`);
        }
    }
};