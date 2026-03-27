document.addEventListener('DOMContentLoaded', () => {
    const projectsData = [
        {
            title: "LinkedIn Profile Analyzer", tags: ["Python", "Selenium"],
            desc: "A sophisticated browser extension that scrapes LinkedIn profiles and employs Gemini AI to create custom, recruiter-focused analytical summaries.",
            bullets: ["Browser extension integration", "LLM-powered analytical insights"],
            link: "", gh: "https://github.com/v-vekpawar/linkedin_analyzer_extension",
            file: "linkedin_analyzer.py"
        },
        {
            title: "Auto Portfolio Studio", tags: ["Next.js", "Flask", "AI Automation"],
            desc: "Automatically generates a stunning personal portfolio website from LinkedIn, GitHub, and Resume—powered by Next.js, Flask, and AI.",
            bullets: ["Self-operating website generation", "Integrates with GitHub/LinkedIn APIs", "Automated deployment pipeline"],
            link: "https://auto-portfolio-three.vercel.app", gh: "https://github.com/v-vekpawar/Auto_Portfolio",
            file: "auto_portfolio.ts"
        },
        {
            title: "Healthcare Copilot", tags: ["JavaScript", "Gemini API"],
            desc: "A secure web application enabling patients to submit medical assistance requests mapped with AI-powered summary generation.",
            bullets: ["Generates structured medical summaries", "Improves triage efficiency", "High-accessibility UI"],
            link: "https://healthcaresupportportal.vercel.app", gh: "https://github.com/v-vekpawar/healthcare_support_portal-demo",
            file: "healthcare_copilot.js"
        },
        {
            title: "Event Manager Platform", tags: ["Flask", "Python", "OAuth"],
            desc: "A sleek, modern web application for discovering and managing events with automated scraping and Google OAuth.",
            bullets: ["Eventbrite automated scraping", "Google OAuth secure authentication"],
            link: "", gh: "https://github.com/v-vekpawar/event-manager",
            file: "event_manager.py"
        },
        {
            title: "Deterministic Data Analysis", tags: ["Python", "Data Science"],
            desc: "A policy-driven data analysis system that deterministically evaluates when modeling is justified and flags business risks.",
            bullets: ["Algorithmically flags anomalies", "Prevents stochastic over-modeling"],
            link: "", gh: "https://github.com/v-vekpawar/Data_Analysis_System",
            file: "data_analysis.py"
        }
    ];

    const projectListDiv = document.getElementById('project-list');
    const cliText = document.getElementById('cli-text');
    const cliOutput = document.getElementById('cli-output');
    
    if(!projectListDiv || !cliText || !cliOutput) return;

    // Render list items dynamically
    projectListDiv.innerHTML = '';
    projectsData.forEach((p, idx) => {
        const div = document.createElement('div');
        div.className = 'list-item';
        div.dataset.id = idx;
        div.innerHTML = `<span class="item-title" style="font-family: var(--font-main); font-weight: 500">${p.title}</span>`;
        projectListDiv.appendChild(div);
    });

    const listItems = document.querySelectorAll('.list-item');
    let typeTimeout;

    function runProjectCmd(id) {
        // UI States
        listItems.forEach(item => item.classList.toggle('active', item.dataset.id == id));
        
        const p = projectsData[id];
        
        // Format title for CLI execution
        const runCmd = `show "${p.title}"`;
        
        // Hide output immediately
        cliOutput.classList.remove('visible');
        clearTimeout(typeTimeout);
        cliText.textContent = "";
        
        // Typewriter effect
        let charIdx = 0;
        function typeChar() {
            if(charIdx < runCmd.length) {
                cliText.textContent += runCmd.charAt(charIdx);
                charIdx++;
                typeTimeout = setTimeout(typeChar, 40); // natural fast typing
            } else {
                // Execute cmd
                setTimeout(() => renderOutput(p), 200);
            }
        }
        typeChar();
    }

    function renderOutput(p) {
        let tagsHtml = ``;
        p.tags.forEach(t => tagsHtml += `<span class="tag">${t}</span>`);
        
        let bulletsHtml = '';
        p.bullets.forEach(b => bulletsHtml += `<li>${b}</li>`);
        
        let btnsHtml = '';
        if(p.link) btnsHtml += `<a href="${p.link}" target="_blank" class="btn-outline">Execute_App()</a>`;
        if(p.gh) btnsHtml += `<a href="${p.gh}" target="_blank" class="btn-outline">View_Source()</a>`;
        
        // Map the parsed elements
        cliOutput.innerHTML = `
            <div class="tags" style="margin-bottom:12px;">${tagsHtml}</div>
            <h3 class="output-title">${p.title}</h3>
            <div class="desc">${p.desc}</div>
            <ul class="bullets">${bulletsHtml}</ul>
            <div style="margin-top:20px;">${btnsHtml}</div>
        `;
        
        // Fade in card
        cliOutput.classList.add('visible');
    }

    // Attach listeners
    listItems.forEach(item => {
        item.addEventListener('click', () => {
            if(!item.classList.contains('active')) {
                runProjectCmd(item.dataset.id);
            }
        });
    });

    // Init first project
    runProjectCmd(0);
});
