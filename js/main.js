document.addEventListener('DOMContentLoaded', () => {
    
    // Intro Typing Animation
    const introText = "cd me";
    const typingElement = document.getElementById('intro-typing');
    const introScreen = document.getElementById('intro-screen');
    const appWrapper = document.getElementById('app');
    
    let charIndex = 0;
    
    // Bio Typewriter preparation
    const bioEl = document.querySelector('.hero-bio');
    const bioOriginalText = bioEl ? bioEl.textContent.trim() : "";
    if(bioEl) bioEl.textContent = ""; // Hide until ready
    
    // Dencrypt / Scramble Algorithm
    function scrambleText(element, finalString, duration = 1500) {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=[]{}|;:',.<>/?";
        let iteration = 0;
        const intervalTime = 40;
        const totalFrames = duration / intervalTime;
        const increment = finalString.length / totalFrames;

        const cancelId = setInterval(() => {
            element.innerText = finalString
                .split("")
                .map((letter, index) => {
                    if (index < Math.floor(iteration)) {
                        return finalString[index];
                    }
                    if (letter === " ") return " "; // preserve exact spacing
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");
            
            if (iteration >= finalString.length) {
                clearInterval(cancelId);
                element.innerText = finalString; 
            }
            
            iteration += increment;
        }, intervalTime);
    }
    
    // Typewriter Algorithm
    function typeWriterText(element, finalString, speed = 15) {
        element.textContent = "";
        let i = 0;
        function typeChar() {
            if (i < finalString.length) {
                element.textContent += finalString.charAt(i);
                i++;
                setTimeout(typeChar, speed);
            }
        }
        typeChar();
    }
    
    function typeIntroStr() {
        if(charIndex < introText.length) {
            typingElement.textContent += introText.charAt(charIndex);
            charIndex++;
            setTimeout(typeIntroStr, 150);
        } else {
            // Wait slightly after typing finishes, then fade out screen
            setTimeout(() => {
                introScreen.classList.add('hidden');
                // Show the main app fading in
                setTimeout(() => {
                    appWrapper.classList.remove('hidden');
                    
                    // Trigger typography animation
                    const labelEl = document.querySelector('.hero-label');
                    const nameEl = document.querySelector('.hero-name');
                    
                    scrambleText(labelEl, "HI, I'M", 1000);
                    
                    // Delay slightly for name to stagger
                    setTimeout(() => {
                        scrambleText(nameEl, "Vivek Pawar", 1600);
                    }, 200);
                    
                    // Add typewriter effect on Bio after CSS fadeUpReveal finishes (1.0s + 0.4s delay = ~1.4s)
                    setTimeout(() => {
                        if(bioEl) typeWriterText(bioEl, bioOriginalText, 15);
                    }, 1400);
                    
                }, 500);
            }, 800);
        }
    }
    
    // Delay before start tying
    setTimeout(typeIntroStr, 500);

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        if(currentTheme === 'dark') {
            htmlElement.setAttribute('data-theme', 'light');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
        }
    });

    // Scroll Spy & Sidebar Logic
    const sections = document.querySelectorAll('section');
    const navBtns = document.querySelectorAll('.nav-ide-btn');
    const socialSidebar = document.querySelector('.floating-social-sidebar');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Highlight Nav Icon
                navBtns.forEach(btn => {
                    btn.classList.remove('active');
                    if(btn.getAttribute('href') === `#${id}`) {
                        btn.classList.add('active');
                    }
                });
                
                // Toggle Social Sidebar Only on Hero
                if(socialSidebar) {
                    if(id === 'hero') {
                        socialSidebar.classList.remove('hidden');
                    } else {
                        socialSidebar.classList.add('hidden');
                    }
                }
            }
        });
    }, observerOptions);

    sections.forEach(sec => {
         observer.observe(sec);
    });

    // --- Anti-Copy / DevTools Protection ---
    // Prevent Right Click
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    
    // Prevent common DevTools/Copy Shortcuts
    document.addEventListener('keydown', (e) => {
        // F12
        if (e.key === 'F12') {
            e.preventDefault();
        }
        // Ctrl+Shift+I / J / C
        if (e.ctrlKey && e.shiftKey && ['I', 'i', 'J', 'j', 'C', 'c'].includes(e.key)) {
            e.preventDefault();
        }
        // Ctrl+U (View Source) or Ctrl+S (Save)
        if (e.ctrlKey && ['U', 'u', 'S', 's'].includes(e.key)) {
            e.preventDefault();
        }
    });

});
