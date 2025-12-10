// ================================
// Mobile Menu Toggle
// ================================
function toggleMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    let mobileMenu = document.querySelector('.mobile-menu');
    
    if (!mobileMenu) {
        mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.innerHTML = `
            <ul>
                <li><a href="#home" onclick="closeMenu()">Home</a></li>
                <li><a href="#packages" onclick="closeMenu()">Packages</a></li>
                <li><a href="#facilities" onclick="closeMenu()">Facilities</a></li>
                <li><a href="#about" onclick="closeMenu()">About</a></li>
                <li><a href="#contact" onclick="closeMenu()">Contact us</a></li>
            </ul>
            <button class="btn-signin" id="btn-signin-mobile">Sign in</button>
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .mobile-menu {
                display: none;
                position: fixed;
                top: 60px;
                left: 0;
                right: 0;
                background-color: rgba(250, 250, 250, 0.98);
                padding: 1rem;
                border-top: 1px solid #d9d9d9;
                z-index: 999;
            }
            .mobile-menu.active {
                display: block;
            }
            .mobile-menu ul {
                list-style: none;
                padding: 0;
                margin: 0 0 1rem 0;
            }
            .mobile-menu ul li {
                padding: 0.75rem 0;
            }
            .mobile-menu ul li a {
                font-family: 'Zilla Slab', serif;
                color: #1a1a1a;
                text-decoration: none;
                font-size: 1.125rem;
            }
            .mobile-menu ul li a:hover {
                color: #C49916;
            }
            .mobile-menu .btn-signin {
                display: block;
                width: 100%;
                margin: 0.5rem 0;
            }
        `;
        document.head.appendChild(style);
        document.querySelector('.navbar').appendChild(mobileMenu);

        document.getElementById('btn-signin-mobile').addEventListener('click', scrollToContact);
    }
    
    mobileMenu.classList.toggle('active');
    
    const spans = mobileBtn.querySelectorAll('span');
    if (mobileMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

function closeMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    if (mobileMenu) {
        mobileMenu.classList.remove('active');
        const spans = mobileBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// ================================
// Form Submission Handler
// ================================
function handleSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    console.log('Form submitted:', data);
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// ================================
// Custom Scroll Functions
// ================================
function scrollToPackages() {
    const packagesSection = document.getElementById('packages');
    if (packagesSection) {
        packagesSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    closeMenu();
}

function scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    closeMenu();
}

// ================================
// DOM Content Loaded - Setup Event Listeners
// ================================
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Link "See more" button to "Packages"
    const seeMoreBtn = document.getElementById('btn-see-more');
    if (seeMoreBtn) {
        seeMoreBtn.addEventListener('click', scrollToPackages);
    }
    
    // 2. Link "Sign in" button to "Contact us"
    const signInBtn = document.getElementById('btn-signin');
    if (signInBtn) {
        signInBtn.addEventListener('click', scrollToContact);
    }

    // 3. Smooth Scroll for Navigation Links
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
    
    // 4. Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'translateY(0)';
    }
});



// ================================
// Navbar Background on Scroll
// ================================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});



function toggleDarkMode() {
    const body = document.body;
    
    body.classList.toggle('dark-mode');
    
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}


function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } 
   
}



document.addEventListener('DOMContentLoaded', function() {
  
    applySavedTheme(); 

    
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
   
    
    const seeMoreBtn = document.getElementById('btn-see-more');
    if (seeMoreBtn) {
        seeMoreBtn.addEventListener('click', scrollToPackages);
    }
    
    const signInBtn = document.getElementById('btn-signin');
    if (signInBtn) {
        signInBtn.addEventListener('click', scrollToContact);
    }

   
});