document.addEventListener('DOMContentLoaded', () => {
    const termBody = document.getElementById('terminal-lines');
    if (!termBody) return;
    
    const cmdBtns = document.querySelectorAll('.cmd-btn');
    
    const skillsData = {
        'languages()': [
            { name: 'Python', desc: 'Primary Language' },
            { name: 'Java', desc: 'OOP & DSA' },
            { name: 'SQL', desc: 'Database' }
        ],
        'ai_tools()': [
            { name: 'Playwright', desc: 'Browser Automation' },
            { name: 'Prompting', desc: 'Structured Outputs' }
        ],
        'backend()': [
            { name: 'Flask', desc: 'REST API framework' },
            { name: 'Pandas', desc: 'Data Analysis' },
            { name: 'Numpy', desc: 'Numerical Computing' },
            { name: 'REST APIs', desc: 'Design & Consumption' }
        ],
        'tools()': [
            { name: 'Git/GitHub', desc: 'version control' },
            { name: 'HTML/CSS/JS', desc: 'frontend UIs' }
        ]
    };
    
    skillsData['all_skills()'] = [
        ...skillsData['languages()'],
        ...skillsData['ai_tools()'],
        ...skillsData['backend()'],
        ...skillsData['tools()']
    ];
    
    const defaultLines = [
        '<span class="term-comment">// vivek.skills &mdash; interactive tech stack explorer</span>',
        '<span class="term-prompt">vivek@portfolio:~$</span> '
    ];
    
    let isTyping = false;
    
    function renderLines(linesHtml) {
        termBody.innerHTML = linesHtml.join('<br>') + '<span class="cursor">_</span>';
    }
    
    renderLines(defaultLines);
    
    function typeCommand(cmd, callback) {
        let currentHtml = defaultLines[0] + '<br>' + defaultLines[1];
        let i = 0;
        
        function typeChar() {
            if(i < cmd.length) {
                currentHtml += cmd.charAt(i);
                termBody.innerHTML = currentHtml + '<span class="cursor">_</span>';
                i++;
                // Typewriter speed
                setTimeout(typeChar, 40);
            } else {
                // Done typing, execute
                setTimeout(callback, 200);
            }
        }
        typeChar();
    }
    
    cmdBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if(isTyping) return; // ignore clicks while typing
            const cmd = btn.getAttribute('data-cmd');
            
            if(cmd === 'clear()') {
                renderLines(defaultLines);
                return;
            }
            
            isTyping = true;
            typeCommand(cmd, () => {
                const skills = skillsData[cmd];
                let outLines = [];
                
                if (skills) {
                    skills.forEach(skill => {
                        outLines.push(`&nbsp;&nbsp;&rarr; <strong style="color: var(--accent)">${skill.name}</strong> <span class="term-comment">// ${skill.desc}</span>`);
                    });
                }
                
                let finalHtml = defaultLines[0] + '<br>' + defaultLines[1] + cmd + '<br>' + outLines.join('<br>') + '<br>' + defaultLines[1];
                termBody.innerHTML = finalHtml + '<span class="cursor">_</span>';
                isTyping = false;
            });
        });
    });
    
    // Auto-run all_skills() for a dynamic start
    setTimeout(() => {
        const btn = document.querySelector('[data-cmd="all_skills()"]');
        if (btn) btn.click();
    }, 400);
});
