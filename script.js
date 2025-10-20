// Audio setup with Howler.js
let backgroundMusic, clickSound, swooshSound, celebrationSound;
let isMusicPlaying = false;

// Flow step logic
let currentStep = 0;
const flowSteps = [
    {
        html: `<div class="step-content">
            <h1 class='glitch' data-text='20-10'>20-10</h1>
            <h2 class='fade-in'>Nhân ngày 20-10 Thái Học có món quà siêu đặc biệt gửi cho FanLi đây, hehe</h2>
        </div>`
    },
    {
        html: `<div class="step-content">
            <img class='flow-img' src='assset/tô tượng nè.jpg' alt='tô tượng nè'>
            <h3 class='img-caption'>tô tượng nè</h3>
        </div>`
    },
    {
        html: `<div class="step-content">
            <h2 class='fade-in'>Chúc FanLi 20-10 vui vẻ, Thái Học sẽ cố gắng dẫn FanLi đi thật nhiều chỗ xịn xò con bò để FanLi vui chơi nhé!</h2>
        </div>`
    },
    {
        html: `<div class="step-content">
            <img class='flow-img' src='assset/Cho FanLi ăn thật nhièu món ngon nha.jpg' alt='món ngon'>
            <h3 class='img-caption'>Cho FanLi ăn thật nhièu món ngon nha</h3>
        </div>`
    },
    {
        html: `<div class="step-content">
            <h2 class='fade-in'>hmmm....</h2>
        </div>`
    },
    {
        html: `<div class="step-content">
            <img class='flow-img' src='assset/hay ăn vịt lộn ta.jpg' alt='vịt lộn'>
            <h3 class='img-caption'>hay ăn vịt lộn ta</h3>
        </div>`
    },
    {
        html: `<div class="step-content">
            <h2 class='fade-in'>but...</h2>
        </div>`
    },
    {
        html: `<div class="step-content">
            <img class='flow-img' src='assset/haizhaiz.jpg' alt='haizhaiz'>
            <h3 class='img-caption'>haizhaiz</h3>
        </div>`
    },
    {
        html: `<div class="step-content">
            <h2 class='fade-in'>Thái Học tạm thời nghèo khó but sẽ dẫn FanLi đi ăn đi chơi những nơi trong khả năng của Thái Học nhen hehe 😅</h2>
        </div>`
    },
    {
        html: `<div class="step-content">
            <img class='flow-img' src='assset/xin đẹp hong.jpg' alt='xinh đẹp'>
            <h3 class='img-caption'>xin đẹp hong</h3>
        </div>`
    },
    {
        html: `<div class="step-content">
            <img class='flow-img' src='assset/Này xinh đẹp quá chừng nè.jpg' alt='xinh đẹp quá'>
            <h3 class='img-caption'>Này xinh đẹp quá chừng nè</h3>
        </div>`
    },
    {
        html: `<div class="step-content">
            <h2 class='rainbow-text'>Hỏng biết nói gì hơn nhưng 20-10 chúc FanLi sức khoẻ niềm vui, mọi chiện rồi cũng sẽ qua, điều vui vẻ rồi sẽ tới, FanLi luôn zui zẻ zui zẻ bên cạnh Thái Học ha 💝</h2>
            <div class='emoji-rain'>🌸 🌺 🌷 🌹 💐 🌻 🌼 💝 💕 💖 ✨ 🎉 🎊 🎁 🎀</div>
        </div>`
    }
];

// Initialize audio
function initAudio() {
    backgroundMusic = new Howl({
        src: ['assset/Dịu Dàng Em Đến.mp3'],
        loop: true,
        volume: 0.3,
        html5: true,
        pool: 1
    });
    clickSound = new Howl({
        src: ['https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3'],
        volume: 0.5,
        html5: true,
        pool: 2
    });
    swooshSound = new Howl({
        src: ['https://assets.mixkit.co/sfx/preview/mixkit-quick-win-video-game-notification-269.mp3'],
        volume: 0.4,
        html5: true,
        pool: 2
    });
    celebrationSound = new Howl({
        src: ['https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3'],
        volume: 0.6,
        html5: true,
        pool: 3
    });
}

// Toggle audio
function toggleAudio() {
    const audioBtn = document.getElementById('audioToggle');
    if (isMusicPlaying) {
        backgroundMusic.pause();
        audioBtn.textContent = '🔇';
        audioBtn.classList.add('muted');
        isMusicPlaying = false;
    } else {
        backgroundMusic.play();
        audioBtn.textContent = '🔊';
        audioBtn.classList.remove('muted');
        isMusicPlaying = true;
    }
}

// Play sound effect
function playSound(sound) {
    if (sound) {
        sound.play();
    }
}

// Hearts
function createHeart() {
    const heartsContainer = document.getElementById('hearts');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = ['💕', '💖', '💝', '💗', '💓', '🌸', '🌺', '🌷'][Math.floor(Math.random() * 8)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Flow navigation
function nextStep() {
    playSound(clickSound);
    playSound(swooshSound);
    
    if (!isMusicPlaying) {
        backgroundMusic.play();
        isMusicPlaying = true;
        document.getElementById('audioToggle').textContent = '🔊';
    }
    
    if (currentStep < flowSteps.length) {
        const timeline = document.getElementById('flowTimeline');
        
        // Tạo hiệu ứng fade out mượt mà
        const oldFrames = timeline.querySelectorAll('.flow-content');
        oldFrames.forEach((frame, index) => {
            frame.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            frame.style.transform = 'translateY(-50px) scale(0.9)';
            frame.style.opacity = '0';
            setTimeout(() => frame.remove(), 500);
        });
        
        // Capture current step before incrementing
        const stepToShow = currentStep;
        
        // Tạo hiệu ứng fade in với delay
        setTimeout(() => {
            const frame = document.createElement('div');
            frame.className = 'flow-content';
            frame.innerHTML = flowSteps[stepToShow].html;
            frame.style.opacity = '0';
            frame.style.transform = 'translateY(50px) scale(0.9)';
            timeline.appendChild(frame);
            
            // Trigger animation
            requestAnimationFrame(() => {
                frame.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                frame.style.transform = 'translateY(0) scale(1)';
                frame.style.opacity = '1';
            });
            
            // Thêm hiệu ứng cho hình ảnh
            const img = frame.querySelector('.flow-img');
            if (img) {
                img.style.opacity = '0';
                img.style.transform = 'scale(0.8) rotate(-5deg)';
                setTimeout(() => {
                    img.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                    img.style.opacity = '1';
                    img.style.transform = 'scale(1) rotate(0deg)';
                }, 200);
            }
            
            // Thêm hiệu ứng cho caption
            const caption = frame.querySelector('.img-caption');
            if (caption) {
                caption.style.opacity = '0';
                caption.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    caption.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    caption.style.opacity = '1';
                    caption.style.transform = 'translateY(0)';
                }, 400);
            }
            
        }, 300);
        
        // Launch confetti với delay
        setTimeout(() => launchConfetti(), 400);
        
        // Increment step AFTER capturing
        currentStep++;
        
        if (currentStep >= flowSteps.length) {
            playSound(celebrationSound);
            setTimeout(() => playSound(celebrationSound), 500);
            document.getElementById('nextStepBtn').textContent = 'Replay 🔄';
            document.getElementById('nextStepBtn').onclick = replayFlow;
        } else {
            document.getElementById('nextStepBtn').textContent = 'Tiếp tục 💝';
        }
    }
}

// Replay flow
function replayFlow() {
    playSound(clickSound);
    const timeline = document.getElementById('flowTimeline');
    timeline.innerHTML = '';
    currentStep = 0;
    document.getElementById('nextStepBtn').style.display = 'inline-block';
    document.getElementById('nextStepBtn').textContent = 'Bắt đầu 🎁';
    document.getElementById('nextStepBtn').onclick = nextStep;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    launchConfetti();
    
    // Hiện lại bước đầu tiên
    setTimeout(() => {
        const frame = document.createElement('div');
        frame.className = 'flow-content';
        frame.innerHTML = flowSteps[0].html;
        frame.style.opacity = '0';
        frame.style.transform = 'translateY(50px) scale(0.9)';
        timeline.appendChild(frame);
        
        // Trigger animation
        requestAnimationFrame(() => {
            frame.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            frame.style.transform = 'translateY(0) scale(1)';
            frame.style.opacity = '1';
        });
        
        currentStep = 1; // Bắt đầu từ bước 1 (index 1)
        document.getElementById('nextStepBtn').textContent = 'Tiếp tục 💝';
        
        // Thêm hiệu ứng cho glitch text
        const glitchText = frame.querySelector('.glitch');
        if (glitchText) {
            setTimeout(() => {
                glitchText.style.animation = 'glitch-1 0.5s ease-in-out, glitch-2 0.5s ease-in-out 0.1s';
            }, 500);
        }
        
    }, 300);
}

// Confetti effect
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let confettiPieces = [];

class ConfettiPiece {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 8 + 5;
        this.speedY = Math.random() * 3 + 2;
        this.speedX = Math.random() * 2 - 1;
        this.color = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4d9de0', '#ff00de', '#00ffff'][Math.floor(Math.random() * 6)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }
    
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;
        if (this.y > canvas.height) {
            return false;
        }
        return true;
    }
    
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function launchConfetti() {
    for (let i = 0; i < 50; i++) {
        confettiPieces.push(new ConfettiPiece());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces = confettiPieces.filter(piece => {
        const alive = piece.update();
        if (alive) {
            piece.draw();
        }
        return alive;
    });
    requestAnimationFrame(animateConfetti);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Enter') {
        nextStep();
    }
});

// FadeIn animation for steps
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInStep {
        0% { 
            opacity: 0; 
            transform: translateX(50px) scale(0.95);
        }
        100% { 
            opacity: 1; 
            transform: translateX(0) scale(1);
        }
    }
    
    @keyframes slideOutStep {
        0% { 
            opacity: 1; 
            transform: translateX(0) scale(1);
        }
        100% { 
            opacity: 0; 
            transform: translateX(-50px) scale(0.95);
        }
    }
    
    .slideInStep { 
        animation: slideInStep 0.4s ease-out;
    }
    
    .slideOutStep { 
        animation: slideOutStep 0.3s ease-in forwards;
    }
    
    .flow-timeline {
        padding: 20px;
        max-width: 100%;
        margin: 0 auto;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding-top: 80px;
        padding-bottom: 150px;
    }
    
    .flow-btn-wrapper {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 100;
    }
`;
document.head.appendChild(style);

// Initialize particles
particlesJS('particles-js', {
    particles: {
        number: {
            value: 120,
            density: {
                enable: true,
                value_area: 600
            }
        },
        color: {
            value: ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4d9de0', '#ff00de', '#00ffff', '#ff9ff3']
        },
        shape: {
            type: ['circle', 'star', 'triangle'],
        },
        opacity: {
            value: 0.7,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.3,
                sync: false
            }
        },
        size: {
            value: 5,
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 2,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 180,
            color: '#ffffff',
            opacity: 0.3,
            width: 1.5
        },
        move: {
            enable: true,
            speed: 1.5,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
                enable: true,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'grab'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 160,
                line_linked: {
                    opacity: 0.8
                }
            },
            push: {
                particles_nb: 6
            }
        }
    },
    retina_detect: true
});

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Start everything when page loads
window.addEventListener('DOMContentLoaded', () => {
    initAudio();
    animateConfetti();
    setInterval(createHeart, 500);
    
    // Hiện bước đầu tiên với hiệu ứng đẹp
    setTimeout(() => {
        const timeline = document.getElementById('flowTimeline');
        const frame = document.createElement('div');
        frame.className = 'flow-content';
        frame.innerHTML = flowSteps[0].html;
        frame.style.opacity = '0';
        frame.style.transform = 'translateY(50px) scale(0.9)';
        timeline.appendChild(frame);
        
        // Trigger animation
        requestAnimationFrame(() => {
            frame.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            frame.style.transform = 'translateY(0) scale(1)';
            frame.style.opacity = '1';
        });
        
        currentStep = 1; // Bắt đầu từ bước 1 (index 1)
        document.getElementById('nextStepBtn').textContent = 'Tiếp tục 💝';
        
        // Thêm hiệu ứng cho glitch text
        const glitchText = frame.querySelector('.glitch');
        if (glitchText) {
            setTimeout(() => {
                glitchText.style.animation = 'glitch-1 0.5s ease-in-out, glitch-2 0.5s ease-in-out 0.1s';
            }, 500);
        }
        
    }, 300);
});
