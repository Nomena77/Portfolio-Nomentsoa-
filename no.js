/**
 * netGhost.io - Core System Logic
 * No libraries. No frameworks. Just raw JavaScript.
 * Built by someone who debugs routing tables at 3 AM.
 */

// ═══════════════════════════════════════════════════════════════════════════
// GLOBAL STATE
// ═══════════════════════════════════════════════════════════════════════════

const STATE = {
    bootComplete: false,
    systemReady: false,
    cursorPosition: { x: 0, y: 0 }
};

// ═══════════════════════════════════════════════════════════════════════════
// BOOT SEQUENCE
// ═══════════════════════════════════════════════════════════════════════════

const BOOT_LOGS = [
    "INITIALIZING NETWORK CORE...",
    "LOADING KERNEL MODULES... [OK]",
    "CHECKING INTERFACES:",
    "  eth0: UP [192.168.1.254/24]",
    "  eth1: UP [10.0.0.1/8]",
    "  lo: UP [127.0.0.1/8]",
    "ESTABLISHING BGP NEIGHBORSHIP...",
    "  Neighbor 10.0.0.2 state: ESTABLISHED",
    "  Neighbor 10.0.0.3 state: ESTABLISHED",
    "  Neighbor 10.0.0.4 state: IDLE (Admin Down)",
    "MOUNTING FILE SYSTEMS... [OK]",
    "LOADING OSPF CONFIGURATION...",
    "  Area 0: 4 routers, 12 networks",
    "  Area 1: 2 routers, 5 networks",
    "STARTING SYSTEM SERVICES...",
    "  sshd: ACTIVE",
    "  snmpd: ACTIVE",
    "  syslog: ACTIVE",
    "  httpd: ACTIVE",
    "RUNNING SECURITY CHECKS...",
    "  Firewall: ENABLED",
    "  IDS: MONITORING",
    "  VPN Tunnels: 3/3 UP",
    "VERIFYING ROUTE TABLES...",
    "  IPv4 Routes: 247 entries",
    "  IPv6 Routes: 89 entries",
    "SYSTEM READY.",
    "ACCESS GRANTED: netGhost v2.4.1",
    "Launching interface..."
];

async function initBootSequence() {
    const bootScreen = document.getElementById('boot-sequence');
    const bootLog = document.getElementById('boot-log');
    const progressBar = document.getElementById('progress-bar');
    const bootTime = document.getElementById('boot-time');
    
    if (!bootScreen || !bootLog || !progressBar) return;
    
    // Update time display
    const updateTime = () => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
        if (bootTime) bootTime.textContent = timeStr;
    };
    
    updateTime();
    const timeInterval = setInterval(updateTime, 1000);
    
    // Display boot logs
    for (let i = 0; i < BOOT_LOGS.length; i++) {
        const p = document.createElement('p');
        p.textContent = `> ${BOOT_LOGS[i]}`;
        p.className = 'boot-line';
        bootLog.appendChild(p);
        
        // Update progress bar
        const progress = ((i + 1) / BOOT_LOGS.length) * 100;
        progressBar.style.width = `${progress}%`;
        
        // Auto-scroll to bottom
        bootLog.scrollTop = bootLog.scrollHeight;
        
        // Variable delay for realism
        const delay = BOOT_LOGS[i].includes('...') ? 600 : 
                     BOOT_LOGS[i].startsWith('  ') ? 200 : 400;
        
        await sleep(delay);
    }
    
    clearInterval(timeInterval);
    STATE.bootComplete = true;
    
    // Transition to main content
    await sleep(800);
    bootScreen.classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    
    // Initialize main systems
    initMainSystems();
}
// ═══════════════════════════════════════════════════════════════════════════
// MAIN SYSTEM INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════

function initMainSystems() {
    initCursorTracking();
    initSystemInfoTerminal();
    initSkillMatrix();
    initNetworkVisualization();
    initTerminalInput();
    initSmoothScroll();
    initScrollAnimations();
    
    STATE.systemReady = true;
    console.log('%c[netGhost] System online', 'color: #00f3ff; font-weight: bold;');
}

// ═══════════════════════════════════════════════════════════════════════════
// CURSOR TRACKING
// ═══════════════════════════════════════════════════════════════════════════

function initCursorTracking() {
    const cursorGlow = document.querySelector('.cursor-glow');
    if (!cursorGlow) return;
    
    document.addEventListener('mousemove', (e) => {
        STATE.cursorPosition = { x: e.clientX, y: e.clientY };
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// SYSTEM INFO TERMINAL (WHO AM I SECTION)
// ═══════════════════════════════════════════════════════════════════════════

function initSystemInfoTerminal() {
    const systemInfo = document.getElementById('system-info');
    if (!systemInfo) return;
    
    const info = `$ cat /proc/sysinfo

HOSTNAME: netghost.io
ROLE: Network Engineer | System Administrator
UPTIME: 5 years in production
LOCATION: Antananarivo, Madagascar

$ cat /etc/expertise.conf

ROUTING_PROTOCOLS=OSPF,BGP,EIGRP,RIP
SWITCHING=VLAN,STP,VTP,EtherChannel
SECURITY=IPSec,VPN,Firewall,ACL
SYSTEMS=Linux,Windows_Server,Active_Directory
AUTOMATION=Ansible,Python,Bash,PowerShell
VOIP=SIP,RTP,QoS
MONITORING=Wireshark,tcpdump,Nagios,SNMP

$ show stats

INCIDENTS_RESOLVED: 150+
RESOLUTION_RATE: 96%
NODES_MANAGED: 200+
CRITICAL_INTERVENTIONS: 47
ZERO_DOWNTIME_MIGRATIONS: 12

$ echo $STATUS
READY_FOR_PRODUCTION`;

    typeWriter(systemInfo, info, 8);
}

async function typeWriter(element, text, speed = 10) {
    let i = 0;
    while (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        await sleep(speed);
    }
}
// ═══════════════════════════════════════════════════════════════════════════
// SKILL MATRIX ANIMATION
// ═══════════════════════════════════════════════════════════════════════════

function initSkillMatrix() {
    const matrixGrid = document.getElementById('skill-matrix');
    if (!matrixGrid) return;
    
    const skills = [
        'OSPF', 'BGP', 'EIGRP', 'RIP', 'STP', 'VLAN',
        'VTP', 'IPSec', 'VPN', 'ACL', 'Linux', 'Windows',
        'AD', 'DNS', 'DHCP', 'Ansible', 'Python', 'Bash',
        'PowerShell', 'Docker', 'Git', 'SIP', 'RTP', 'QoS',
        'Wireshark', 'tcpdump', 'Nagios', 'Zabbix', 'SNMP', 'Syslog',
        'pfSense', 'iptables', 'SELinux', 'Cisco IOS', 'GNS3', 'Packet Tracer'
    ];
    
    skills.forEach((skill, index) => {
        const node = document.createElement('div');
        node.className = 'skill-node';
        node.textContent = skill;
        node.style.opacity = '0';
        matrixGrid.appendChild(node);
        
        // Staggered fade-in animation
        setTimeout(() => {
            node.style.transition = 'opacity 0.5s ease';
            node.style.opacity = '1';
        }, index * 50);
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// NETWORK VISUALIZATION (CANVAS ANIMATION)
// ═══════════════════════════════════════════════════════════════════════════

function initNetworkVisualization() {
    const container = document.getElementById('network-viz');
    if (!container) return;
    
    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Network nodes
    const nodes = [];
    const numNodes = 25;
    
    for (let i = 0; i < numNodes; i++) {
        nodes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 2 + 1
        });
    }
    
    function animate() {
        // Fade effect instead of clear
        ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Update and draw nodes
        nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            
            // Bounce off edges
            if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
            
            // Draw node
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#00f3ff';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00f3ff';
            ctx.fill();
            ctx.shadowBlur = 0;
        });
        
        // Draw connections
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.15)';
        ctx.lineWidth = 0.5;
        
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = 1 - (distance / 120);
                    ctx.strokeStyle = `rgba(0, 243, 255, ${opacity * 0.15})`;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
}
// ═══════════════════════════════════════════════════════════════════════════
// TERMINAL INPUT (CONTACT SECTION)
// ═══════════════════════════════════════════════════════════════════════════

function initTerminalInput() {
    const input = document.getElementById('terminal-input');
    const response = document.getElementById('terminal-response');
    
    if (!input || !response) return;
    
    input.addEventListener('keypress', async (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim();
            input.value = '';
            
            if (!command) return;
            
            // Echo command
            const cmdLine = document.createElement('p');
            cmdLine.textContent = `root@netghost:~# ${command}`;
            cmdLine.style.color = '#39ff14';
            cmdLine.style.marginBottom = '0.5rem';
            response.appendChild(cmdLine);
            
            // Process command
            const output = await processCommand(command.toLowerCase());
            
            const outputLine = document.createElement('p');
            outputLine.innerHTML = output;
            outputLine.style.color = '#00f3ff';
            outputLine.style.marginBottom = '1.5rem';
            outputLine.style.lineHeight = '1.8';
            response.appendChild(outputLine);
            
            // Auto-scroll
            response.scrollTop = response.scrollHeight;
        }
    });
}

async function processCommand(cmd) {
    // Help command
    if (cmd.includes('help') || cmd === '?') {
        return `Available commands:
<span style="color: #39ff14;">contact</span>     - Display contact information
<span style="color: #39ff14;">linkedin</span>    - Open LinkedIn profile
<span style="color: #39ff14;">github</span>      - Open GitHub profile
<span style="color: #39ff14;">email</span>       - Display email address
<span style="color: #39ff14;">location</span>    - Show current location
<span style="color: #39ff14;">status</span>      - System status check
<span style="color: #39ff14;">clear</span>       - Clear terminal output`;
    }
    
    // Contact info
    if (cmd.includes('contact')) {
        return `<span style="color: #e0e0e0;">Email:</span> andrianina.r@netghost.io
<span style="color: #e0e0e0;">LinkedIn:</span> /in/andrianina-r
<span style="color: #e0e0e0;">GitHub:</span> github.com/netghost
<span style="color: #e0e0e0;">Location:</span> Antananarivo, Madagascar
<span style="color: #e0e0e0;">Status:</span> Available for freelance & full-time`;
    }
    
    // LinkedIn
    if (cmd.includes('linkedin')) {
        setTimeout(() => {
            window.open('https://linkedin.com/in/andrianina-r', '_blank');
        }, 500);
        return 'Opening LinkedIn profile...';
    }
    
    // GitHub
    if (cmd.includes('github')) {
        setTimeout(() => {
            window.open('https://github.com/netghost', '_blank');
        }, 500);
        return 'Opening GitHub repository...';
    }
    
    // Email
    if (cmd.includes('email') || cmd.includes('mail')) {
        return '<span style="color: #39ff14;">andrianina.r@netghost.io</span>';
    }
    
    // Location
    if (cmd.includes('location') || cmd.includes('where')) {
        return 'Antananarivo, Madagascar | UTC+3';
    }
    
    // Status check
    if (cmd.includes('status') || cmd.includes('ping')) {
        return `System Status: <span style="color: #39ff14;">ONLINE</span>
Uptime: 99.8%
Response Time: <span style="color: #39ff14;">< 50ms</span>
Available for: Freelance | Full-time | Consulting`;
    }
    
    // Clear terminal
    if (cmd.includes('clear') || cmd === 'cls') {
        const response = document.getElementById('terminal-response');
        if (response) response.innerHTML = '';
        return '';
    }
    
    // Whoami
    if (cmd === 'whoami') {
        return 'andrianina@netghost.io | Network Engineer | System Administrator';
    }
    
    // Unknown command
    return `<span style="color: #ff0040;">Command not found:</span> ${cmd}
Type <span style="color: #39ff14;">help</span> for available commands.`;
}

// ═══════════════════════════════════════════════════════════════════════════
// SMOOTH SCROLL
// ═══════════════════════════════════════════════════════════════════════════

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const navHeight = document.querySelector('.nav-bar')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}
// ═══════════════════════════════════════════════════════════════════════════
// SCROLL ANIMATIONS
// ═══════════════════════════════════════════════════════════════════════════

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe intervention cards
    document.querySelectorAll('.intervention-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Observe journal entries
    document.querySelectorAll('.journal-entry').forEach(entry => {
        entry.style.opacity = '0';
        entry.style.transform = 'translateY(30px)';
        entry.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(entry);
    });
    
    // Observe testimonials
    document.querySelectorAll('.testimonial-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ═══════════════════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════

window.addEventListener('load', () => {
    console.log('%c[netGhost] Initializing core systems...', 'color: #39ff14; font-weight: bold;');
    initBootSequence();
});

// Handle window resize for canvas
window.addEventListener('resize', () => {
    if (STATE.systemReady) {
        const viz = document.getElementById('network-viz');
        if (viz && viz.querySelector('canvas')) {
            // Canvas will auto-resize via existing logic
            console.log('%c[netGhost] Canvas resized', 'color: #00f3ff;');
        }
    }
});

// Prevent context menu on production (optional - uncomment if needed)
// document.addEventListener('contextmenu', e => e.preventDefault());

console.log('%c[netGhost] Core loaded. Awaiting boot sequence...', 'color: #00f3ff;');