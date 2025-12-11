// NightCity NETSEC - Educational Network Security Tool
// Interactive JavaScript functionality

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    startClock();
    setupEventListeners();
    addKeyboardShortcuts();
    initializeSounds();
    addEasterEggs();
});

// Application initialization
function initializeApp() {
    console.log('%c NIGHTCITY NETSEC v2.077 INITIALIZED ', 'background: #00ff41; color: #000; font-weight: bold;');
    console.log('%c Educational Network Security Tool ', 'background: #ff0080; color: #fff;');
    
    // Add glitch effect periodically
    setInterval(addGlitchEffect, 10000);
    
    // Initialize terminal
    initializeTerminal();
}

// Clock functionality
function startClock() {
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }
    
    updateTime();
    setInterval(updateTime, 1000);
}

// Event listeners setup
function setupEventListeners() {
    // Navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            switchSection(section);
            
            // Play sound effect
            if (window.playSound) window.playSound.click();
            
            // Update active state
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Tab buttons for password recovery
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            switchTab(tab);
            
            // Update active state
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Terminal input handling
    const terminalInput = document.getElementById('terminal-input');
    if (terminalInput) {
        terminalInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                processCommand(this.value);
                this.value = '';
            }
        });
    }
}

// Section switching
function switchSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        addTransitionEffect(targetSection);
    }
}

// Tab switching for password recovery
function switchTab(tabId) {
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// Network scanner functionality
function startScan() {
    const scanProgress = document.getElementById('scan-progress');
    const progressFill = scanProgress.querySelector('.progress-fill');
    const deviceList = document.getElementById('device-list');
    
    // Play scan sound
    if (window.playSound) window.playSound.scan();
    
    // Clear previous results
    deviceList.innerHTML = '';
    
    // Update progress
    scanProgress.querySelector('p').textContent = 'SCANNING NETWORK...';
    progressFill.style.width = '0%';
    
    // Animate progress
    setTimeout(() => {
        progressFill.style.width = '100%';
    }, 100);
    
    // Simulate scanning
    setTimeout(() => {
        scanProgress.querySelector('p').textContent = 'SCAN COMPLETE';
        displayDevices();
        addNotification('Scan completed successfully', 'success');
        if (window.playSound) window.playSound.success();
    }, 3000);
}

// Display discovered devices
function displayDevices() {
    const deviceList = document.getElementById('device-list');
    const devices = [
        { name: 'Main Router', ip: '192.168.1.1', type: 'R', mac: 'AA:BB:CC:DD:EE:01' },
        { name: 'Gaming Console', ip: '192.168.1.42', type: 'C', mac: 'AA:BB:CC:DD:EE:02' },
        { name: 'Smart TV', ip: '192.168.1.73', type: 'T', mac: 'AA:BB:CC:DD:EE:03' },
        { name: 'Desktop PC', ip: '192.168.1.100', type: 'D', mac: 'AA:BB:CC:DD:EE:04' },
        { name: 'Mobile Device', ip: '192.168.1.155', type: 'M', mac: 'AA:BB:CC:DD:EE:05' },
        { name: 'IoT Device', ip: '192.168.1.200', type: 'I', mac: 'AA:BB:CC:DD:EE:06' }
    ];
    
    devices.forEach((device, index) => {
        setTimeout(() => {
            const deviceItem = createDeviceElement(device);
            deviceList.appendChild(deviceItem);
        }, index * 200);
    });
}

// Create device element
function createDeviceElement(device) {
    const div = document.createElement('div');
    div.className = 'device-item';
    div.innerHTML = `
        <div class="device-icon">${device.type}</div>
        <div class="device-info">
            <h4>${device.name}</h4>
            <p>IP: ${device.ip}</p>
            <p>MAC: ${device.mac}</p>
        </div>
    `;
    return div;
}

// Export scan results
function exportResults() {
    const devices = document.querySelectorAll('.device-item');
    if (devices.length === 0) {
        addNotification('No scan results to export', 'warning');
        return;
    }
    
    const results = [];
    devices.forEach(device => {
        const info = device.querySelector('.device-info');
        results.push({
            name: info.querySelector('h4').textContent,
            ip: info.querySelectorAll('p')[0].textContent,
            mac: info.querySelectorAll('p')[1].textContent
        });
    });
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'network_scan_' + new Date().toISOString().slice(0,10) + '.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    addNotification('Results exported successfully', 'success');
}

// Educational modules
function startModule(moduleType) {
    const modules = {
        wifi: {
            title: 'WiFi Fundamentals',
            content: `
                <h3>Understanding WiFi Networks</h3>
                <p>WiFi networks operate on different frequency bands and standards:</p>
                <ul>
                    <li><strong>802.11a/b/g:</strong> Legacy standards (2.4GHz/5GHz)</li>
                    <li><strong>802.11n:</strong> WiFi 4 (2.4GHz/5GHz)</li>
                    <li><strong>802.11ac:</strong> WiFi 5 (5GHz)</li>
                    <li><strong>802.11ax:</strong> WiFi 6 (2.4GHz/5GHz)</li>
                </ul>
                <h4>Security Protocols:</h4>
                <ul>
                    <li><strong>WEP:</strong> Obsolete, insecure</li>
                    <li><strong>WPA:</strong> Better than WEP, but vulnerable</li>
                    <li><strong>WPA2:</strong> Currently most common</li>
                    <li><strong>WPA3:</strong> Latest and most secure</li>
                </ul>
                <p><em>Always use the strongest security protocol supported by your devices.</em></p>
            `
        },
        password: {
            title: 'Password Security',
            content: `
                <h3>Creating Strong Passwords</h3>
                <p>A strong password should:</p>
                <ul>
                    <li>Be at least 12 characters long</li>
                    <li>Include uppercase and lowercase letters</li>
                    <li>Contain numbers and special characters</li>
                    <li>Avoid common words or patterns</li>
                    <li>Be unique for each service</li>
                </ul>
                <h4>Password Recovery Methods:</h4>
                <ul>
                    <li><strong>Security Questions:</strong> Choose answers only you know</li>
                    <li><strong>Two-Factor Authentication:</strong> Add an extra layer of security</li>
                    <li><strong>Password Managers:</strong> Securely store complex passwords</li>
                    <li><strong>Recovery Email/Phone:</strong> Keep backup contact info updated</li>
                </ul>
                <p><em>Never share your passwords or write them in plain sight.</em></p>
            `
        },
        network: {
            title: 'Network Analysis',
            content: `
                <h3>Network Monitoring Tools</h3>
                <p>Common tools for network analysis:</p>
                <ul>
                    <li><strong>Ping:</strong> Test connectivity to devices</li>
                    <li><strong>Traceroute:</strong> Trace network path to destination</li>
                    <li><strong>Netstat:</strong> Display network connections</li>
                    <li><strong>Wireshark:</strong> Packet capture and analysis</li>
                    <li><strong>Nmap:</strong> Network discovery and security scanning</li>
                </ul>
                <h4>Security Best Practices:</h4>
                <ul>
                    <li>Regularly monitor network traffic</li>
                    <li>Keep firmware and software updated</li>
                    <li>Use firewalls and intrusion detection</li>
                    <li>Implement network segmentation</li>
                    <li>Regular security audits and penetration testing</li>
                </ul>
                <p><em>Always obtain proper authorization before scanning networks.</em></p>
            `
        }
    };
    
    const module = modules[moduleType];
    if (module) {
        showModuleDialog(module);
    }
}

// Show educational module dialog
function showModuleDialog(module) {
    const dialog = document.createElement('div');
    dialog.className = 'module-dialog';
    dialog.innerHTML = `
        <div class="dialog-content">
            <div class="dialog-header">
                <h3>${module.title}</h3>
                <button class="close-btn" onclick="closeDialog(this)">×</button>
            </div>
            <div class="dialog-body">
                ${module.content}
            </div>
            <div class="dialog-footer">
                <button class="cyber-btn" onclick="closeDialog(this)">CLOSE</button>
            </div>
        </div>
    `;
    
    // Add dialog styles if not already present
    if (!document.getElementById('dialog-styles')) {
        const styles = document.createElement('style');
        styles.id = 'dialog-styles';
        styles.textContent = `
            .module-dialog {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }
            .dialog-content {
                background: var(--bg-medium);
                border: 2px solid var(--primary-neon);
                border-radius: 10px;
                max-width: 600px;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 0 30px rgba(0, 255, 65, 0.5);
            }
            .dialog-header {
                padding: 1rem;
                border-bottom: 1px solid var(--primary-neon);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .dialog-header h3 {
                color: var(--primary-neon);
                margin: 0;
            }
            .close-btn {
                background: transparent;
                border: 1px solid var(--danger-neon);
                color: var(--danger-neon);
                width: 30px;
                height: 30px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.2rem;
                transition: all 0.3s ease;
            }
            .close-btn:hover {
                background: var(--danger-neon);
                color: var(--bg-dark);
            }
            .dialog-body {
                padding: 1.5rem;
                color: var(--text-primary);
                line-height: 1.6;
            }
            .dialog-body h3 {
                color: var(--tertiary-neon);
                margin-bottom: 1rem;
            }
            .dialog-body h4 {
                color: var(--primary-neon);
                margin: 1rem 0 0.5rem 0;
            }
            .dialog-body ul {
                margin: 0.5rem 0 1rem 1.5rem;
            }
            .dialog-body li {
                margin: 0.5rem 0;
            }
            .dialog-body em {
                color: var(--warning-neon);
            }
            .dialog-footer {
                padding: 1rem;
                border-top: 1px solid var(--primary-neon);
                text-align: center;
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(dialog);
}

// Close dialog
function closeDialog(button) {
    const dialog = button.closest('.module-dialog');
    if (dialog) {
        dialog.remove();
    }
}

// Security analysis functions
function runSecurityTest() {
    const results = document.getElementById('security-results');
    const metrics = results.querySelectorAll('.metric');
    
    addNotification('Running security audit...', 'info');
    
    // Simulate security testing
    setTimeout(() => {
        // Update metrics with random results
        metrics.forEach((metric, index) => {
            setTimeout(() => {
                const states = ['good', 'warning', 'danger'];
                const state = states[Math.floor(Math.random() * states.length)];
                metric.className = 'metric ' + state;
                
                // Update text based on state
                if (state === 'good') {
                    metric.textContent = 'SECURE';
                } else if (state === 'warning') {
                    metric.textContent = 'CAUTION';
                } else {
                    metric.textContent = 'VULNERABLE';
                }
            }, index * 500);
        });
        
        setTimeout(() => {
            addNotification('Security audit completed', 'success');
        }, metrics.length * 500);
    }, 2000);
}

function checkVulnerabilities() {
    addNotification('Scanning for vulnerabilities...', 'info');
    
    setTimeout(() => {
        const vulnerabilities = [
            'Outdated firmware detected on router',
            'Weak encryption protocol detected',
            'Open network ports identified',
            'Default admin password in use'
        ];
        
        const found = vulnerabilities[Math.floor(Math.random() * vulnerabilities.length)];
        addNotification(`Vulnerability found: ${found}`, 'warning');
    }, 3000);
}

// Terminal functionality
function initializeTerminal() {
    const terminalOutput = document.getElementById('terminal-output');
    if (terminalOutput) {
        // Add welcome message
        addTerminalLine('NightCity NETSEC Terminal v2.077');
        addTerminalLine('Type "help" for available commands');
        addTerminalLine('');
    }
}

function processCommand(command) {
    if (!command.trim()) return;
    
    // Echo the command
    addTerminalLine('netsec@nightcity:~$ ' + command);
    
    // Process command
    const cmd = command.toLowerCase().trim();
    
    switch(cmd) {
        case 'help':
            addTerminalLine('Available commands:');
            addTerminalLine('  help     - Show this help message');
            addTerminalLine('  scan     - Start network scan');
            addTerminalLine('  status   - Show system status');
            addTerminalLine('  clear    - Clear terminal');
            addTerminalLine('  about    - About this tool');
            addTerminalLine('  exit     - Exit terminal');
            break;
            
        case 'scan':
            addTerminalLine('Initiating network scan...');
            setTimeout(() => {
                addTerminalLine('Scan complete. Found 6 devices.');
                addTerminalLine('192.168.1.1 - Router');
                addTerminalLine('192.168.1.100 - Desktop');
                addTerminalLine('192.168.1.155 - Mobile');
            }, 2000);
            break;
            
        case 'status':
            addTerminalLine('System Status: ONLINE');
            addTerminalLine('Network: CONNECTED');
            addTerminalLine('Security: MEDIUM-HIGH');
            addTerminalLine('Uptime: ' + Math.floor(Math.random() * 24) + ' hours');
            break;
            
        case 'clear':
            const terminalBody = document.querySelector('.terminal-body');
            if (terminalBody) {
                terminalBody.innerHTML = `
                    <div class="terminal-line">
                        <span class="prompt">netsec@nightcity:~$</span>
                        <input type="text" class="terminal-input" id="terminal-input" autofocus>
                    </div>
                `;
                // Re-attach event listener
                const newInput = document.getElementById('terminal-input');
                if (newInput) {
                    newInput.addEventListener('keypress', function(e) {
                        if (e.key === 'Enter') {
                            processCommand(this.value);
                            this.value = '';
                        }
                    });
                }
            }
            return;
            
        case 'about':
            addTerminalLine('NightCity NETSEC v2.077');
            addTerminalLine('Educational Network Security Tool');
            addTerminalLine('For educational purposes only');
            addTerminalLine('Use responsibly and legally');
            break;
            
        case 'exit':
            addTerminalLine('Goodbye!');
            setTimeout(() => {
                switchSection('dashboard');
                // Update navigation
                document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelector('[data-section="dashboard"]').classList.add('active');
            }, 1000);
            break;
            
        default:
            addTerminalLine(`Command not found: ${cmd}`);
            addTerminalLine('Type "help" for available commands');
    }
    
    addTerminalLine('');
}

function addTerminalLine(text) {
    const terminalBody = document.querySelector('.terminal-body');
    if (terminalBody) {
        const lines = terminalBody.querySelectorAll('.terminal-line');
        const lastLine = lines[lines.length - 1];
        
        const newLine = document.createElement('div');
        newLine.className = 'terminal-line';
        newLine.textContent = text;
        
        terminalBody.insertBefore(newLine, lastLine);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
}

// Notification system
function addNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add notification styles if not already present
    if (!document.getElementById('notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 5px;
                font-weight: bold;
                z-index: 1000;
                animation: slideIn 0.3s ease;
                max-width: 300px;
            }
            .notification.info {
                background: rgba(0, 255, 255, 0.2);
                border: 1px solid var(--tertiary-neon);
                color: var(--tertiary-neon);
            }
            .notification.success {
                background: rgba(0, 255, 65, 0.2);
                border: 1px solid var(--primary-neon);
                color: var(--primary-neon);
            }
            .notification.warning {
                background: rgba(255, 170, 0, 0.2);
                border: 1px solid var(--warning-neon);
                color: var(--warning-neon);
            }
            .notification.error {
                background: rgba(255, 0, 64, 0.2);
                border: 1px solid var(--danger-neon);
                color: var(--danger-neon);
            }
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Visual effects
function addGlitchEffect() {
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
        glitchText.style.animation = 'none';
        setTimeout(() => {
            glitchText.style.animation = 'glitch 2s infinite';
        }, 100);
    }
}

function addTransitionEffect(element) {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        element.style.transition = 'all 0.5s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }, 100);
}

// Keyboard shortcuts
function addKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + 1-5 for navigation
        if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '5') {
            e.preventDefault();
            const sections = ['dashboard', 'scanner', 'recovery', 'security', 'terminal'];
            const index = parseInt(e.key) - 1;
            if (sections[index]) {
                switchSection(sections[index]);
                document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelector(`[data-section="${sections[index]}"]`).classList.add('active');
            }
        }
        
        // Ctrl/Cmd + S for scan
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            if (document.getElementById('scanner').classList.contains('active')) {
                startScan();
            }
        }
        
        // Ctrl/Cmd + T for terminal
        if ((e.ctrlKey || e.metaKey) && e.key === 't') {
            e.preventDefault();
            switchSection('terminal');
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelector('[data-section="terminal"]').classList.add('active');
            // Focus terminal input
            setTimeout(() => {
                const terminalInput = document.getElementById('terminal-input');
                if (terminalInput) {
                    terminalInput.focus();
                }
            }, 100);
        }
        
        // Escape to close dialogs
        if (e.key === 'Escape') {
            const dialog = document.querySelector('.module-dialog');
            if (dialog) {
                dialog.remove();
            }
        }
    });
}

// Utility functions
function generateRandomMAC() {
    const hexChars = '0123456789ABCDEF';
    let mac = '';
    for (let i = 0; i < 6; i++) {
        if (i > 0) mac += ':';
        mac += hexChars[Math.floor(Math.random() * 16)];
        mac += hexChars[Math.floor(Math.random() * 16)];
    }
    return mac;
}

function generateRandomIP(baseIP = '192.168.1') {
    return baseIP + '.' + Math.floor(Math.random() * 254 + 1);
}

// Performance optimization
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

// Sound system
function initializeSounds() {
    // Create audio context for sound effects
    window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Sound effect functions
    window.playSound = {
        click: () => playBeep(800, 0.1),
        scan: () => playBeep(1200, 0.2),
        success: () => playBeep(1600, 0.3),
        warning: () => playBeep(400, 0.3),
        error: () => playBeep(200, 0.4),
        glitch: () => playGlitchSound()
    };
}

// Generate beep sounds
function playBeep(frequency, duration) {
    if (!window.audioContext) return;
    
    const oscillator = window.audioContext.createOscillator();
    const gainNode = window.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(window.audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.1, window.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, window.audioContext.currentTime + duration);
    
    oscillator.start(window.audioContext.currentTime);
    oscillator.stop(window.audioContext.currentTime + duration);
}

// Glitch sound effect
function playGlitchSound() {
    if (!window.audioContext) return;
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            playBeep(Math.random() * 2000 + 200, Math.random() * 0.1);
        }, i * 50);
    }
}

// Easter eggs and secrets
function addEasterEggs() {
    let konamiCode = [];
    const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === konamiPattern.join(',')) {
            activateSecretMode();
        }
        
        // Secret terminal command
        if (e.ctrlKey && e.shiftKey && e.key === 'N') {
            activateNeoMode();
        }
    });
}

// Secret mode activation
function activateSecretMode() {
    document.body.style.animation = 'glitch 0.5s infinite';
    addNotification('🎮 SECRET MODE ACTIVATED! Welcome to the Matrix!', 'success');
    playSound.glitch();
    
    // Add rainbow effect to neon text
    const neonTexts = document.querySelectorAll('.neon-text, .glitch-text');
    neonTexts.forEach(text => {
        text.style.animation = 'rainbow 2s linear infinite';
    });
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

// Neo mode (terminal mastery)
function activateNeoMode() {
    addNotification('🧠 Neo Mode: You now see the code...', 'info');
    
    // Add Matrix rain effect
    createMatrixRain();
    
    // Auto-complete terminal hints
    const terminalInput = document.getElementById('terminal-input');
    if (terminalInput) {
        terminalInput.setAttribute('placeholder', 'Type anything... I understand everything');
    }
}

// Matrix rain effect
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = '0.1';
    canvas.style.zIndex = '999';
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const matrix = "01";
    const matrixArray = matrix.split("");
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    const matrixInterval = setInterval(drawMatrix, 35);
    
    setTimeout(() => {
        clearInterval(matrixInterval);
        canvas.remove();
    }, 10000);
}

// Initialize performance monitoring
function initializePerformanceMonitoring() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

// Start performance monitoring
initializePerformanceMonitoring();