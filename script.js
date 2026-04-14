document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Navigation Logic
    const navItems = document.querySelectorAll('.nav-item[data-target]');
    const viewport = document.querySelector('.viewport');
    const sections = document.querySelectorAll('section');
    const currentFileLabel = document.getElementById('current-file');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);

            // Update UI
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // Update Header Path
            const fileName = item.innerText.trim();
            currentFileLabel.innerText = fileName;

            // Scroll to section
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // 2. Intersection Observer for Scroll Reveal & Active Nav
    const observerOptions = {
        root: viewport,
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Update active sidebar item
                const id = entry.target.getAttribute('id');
                navItems.forEach(item => {
                    item.classList.toggle('active', item.getAttribute('data-target') === id);
                    if (item.classList.contains('active')) {
                        currentFileLabel.innerText = item.innerText.trim();
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(s => observer.observe(s));

    // 3. Typing Effect for Command Bar
    const commandText = document.getElementById('command-text');
    const commands = [
        'view career_impact.sh --detailed',
        'sh optimize_ux.sh --growth=60%',
        'cat technical_stack.yaml',
        'curl -X GET venkat/leadership_vision'
    ];
    let cmdIndex = 0;

    function typeCommand() {
        const fullText = commands[cmdIndex];
        commandText.innerText = '';
        let i = 0;
        
        const timer = setInterval(() => {
            if (i < fullText.length) {
                commandText.innerText += fullText.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                setTimeout(() => {
                    cmdIndex = (cmdIndex + 1) % commands.length;
                    typeCommand();
                }, 3000);
            }
        }, 80);
    }

    typeCommand();

    // 4. Subtle Tilt Effect for Terminal Cards
    const cards = document.querySelectorAll('.terminal-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 50;
            const rotateY = (centerX - x) / 50;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        });
    });
});
