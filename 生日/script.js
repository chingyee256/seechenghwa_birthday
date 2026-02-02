// ===== 全局变量 =====
let currentSection = 0;
const sections = ['cake-section', 'blessing-section', 'memories-section', 'letter-section', 'ending-section'];
let musicPlaying = false;

// ===== DOM 元素 =====
const blowBtn = document.getElementById('blow-btn');
const candles = document.querySelectorAll('.candle');
const cake = document.querySelector('.cake');
const cakeSection = document.getElementById('cake-section');
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    // 绑定吹蜡烛按钮
    blowBtn.addEventListener('click', handleBlowCandles);
    
    // 绑定音乐控制
    musicToggle.addEventListener('click', toggleMusic);
    
    // 初始化滚动监听
    initScrollListeners();
});

// ===== 吹蜡烛交互 =====
function handleBlowCandles() {
    if (blowBtn.disabled) return;
    
    blowBtn.disabled = true;
    blowBtn.style.opacity = '0.5';
    
    // 逐个熄灭蜡烛
    blowCandlesSequentially();
}

function blowCandlesSequentially() {
    const candleArray = Array.from(candles);
    let index = 0;
    
    const blowNext = () => {
        if (index < candleArray.length) {
            const candle = candleArray[index];
            
            // 添加熄灭类
            candle.classList.add('blown');
            
            // 播放下一个蜡烛
            index++;
            setTimeout(blowNext, 200); // 每个蜡烛间隔200ms
        } else {
            // 所有蜡烛熄灭后
            setTimeout(() => {
                // 页面变暗
                cakeSection.classList.add('darken');
                
                // 0.5秒后确保音乐播放（如果还没播放）
                setTimeout(() => {
                    if (!musicPlaying && bgMusic) {
                        playMusic();
                    }
                }, 500);
                
                // 蛋糕淡出
                setTimeout(() => {
                    cake.classList.add('fade-out');
                }, 300);
                
                // 1.5秒后切换到祝福页面
                setTimeout(() => {
                    switchToNextSection();
                }, 2000);
            }, 500);
        }
    };
    
    blowNext();
}

// ===== 页面切换 =====
function switchToNextSection() {
    const currentSectionEl = document.getElementById(sections[currentSection]);
    if (currentSectionEl) {
        currentSectionEl.classList.remove('active');
    }
    
    currentSection++;
    
    if (currentSection < sections.length) {
        const nextSectionEl = document.getElementById(sections[currentSection]);
        if (nextSectionEl) {
            nextSectionEl.classList.add('active');
            
            // 滚动到新页面
            setTimeout(() => {
                nextSectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
            
            // 根据页面类型执行不同的动画
            if (currentSection === 1) {
                // 祝福文字页面
                setTimeout(() => {
                    showBlessingText();
                }, 500);
            } else if (currentSection === 2) {
                // 回忆相册页面
                setTimeout(() => {
                    showMemories();
                }, 500);
            } else if (currentSection === 3) {
                // 信件页面
                setTimeout(() => {
                    showLetter();
                }, 500);
            } else if (currentSection === 4) {
                // 结尾页面
                setTimeout(() => {
                    showEnding();
                }, 500);
            }
        }
    }
}

// ===== 祝福文字动画 =====
function showBlessingText() {
    const title = document.getElementById('blessing-title');
    const text = document.getElementById('blessing-text');
    
    const titleText = '爸爸，生日快乐。';
    const textContent = '谢谢你一直陪伴在我们身边。';
    
    // 逐字显示标题
    typeWriter(title, titleText, () => {
        title.classList.add('show');
        
        // 停顿1秒后显示第二行
        setTimeout(() => {
            typeWriter(text, textContent, () => {
                text.classList.add('show');
                
                // 3秒后自动切换到下一部分
                setTimeout(() => {
                    switchToNextSection();
                }, 3000);
            });
        }, 1000);
    });
}

function typeWriter(element, text, callback) {
    element.textContent = '';
    let index = 0;
    
    const type = () => {
        if (index < text.length) {
            const char = text[index];
            const span = document.createElement('span');
            span.textContent = char;
            span.classList.add('char');
            element.appendChild(span);
            
            index++;
            setTimeout(type, 50); // 每个字符间隔50ms
        } else {
            if (callback) callback();
        }
    };
    
    type();
}

// ===== 回忆相册动画 =====
function showMemories() {
    const memoryItems = document.querySelectorAll('.memory-item');
    
    // 先显示第一个
    if (memoryItems.length > 0) {
        setTimeout(() => {
            memoryItems[0].classList.add('visible');
        }, 300);
    }
    
    // 使用 Intersection Observer 来触发后续动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });
    
    memoryItems.forEach((item, index) => {
        if (index > 0) {
            observer.observe(item);
        }
    });
}

// ===== 信件页面动画 =====
function showLetter() {
    const title = document.querySelector('.letter-title');
    const content = document.querySelector('.letter-content');
    
    setTimeout(() => {
        title.classList.add('show');
    }, 200);
    
    setTimeout(() => {
        content.classList.add('show');
    }, 700);
}

// ===== 结尾页面动画 =====
function showEnding() {
    const texts = document.querySelectorAll('.ending-text, .ending-text-main, .ending-footer');
    
    texts.forEach((text, index) => {
        setTimeout(() => {
            text.classList.add('show');
        }, index * 500);
    });
}

// ===== 滚动到下一部分 =====
function scrollToNextSection() {
    if (currentSection + 1 < sections.length) {
        setTimeout(() => {
            const nextSection = document.getElementById(sections[currentSection + 1]);
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 500);
    }
}

// ===== 滚动监听 =====
function initScrollListeners() {
    // 平滑滚动行为
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== 音乐控制 =====
function playMusic() {
    if (bgMusic && !musicPlaying) {
        // 检查音乐文件是否存在
        bgMusic.addEventListener('error', () => {
            console.log('音乐文件未找到，跳过播放');
            if (musicToggle) {
                musicToggle.style.display = 'none';
            }
        }, { once: true });
        
        bgMusic.volume = 0.3; // 设置音量为30%
        bgMusic.play().catch(err => {
            console.log('音乐播放失败，可能需要用户交互:', err);
            // 如果播放失败，隐藏音乐按钮
            if (musicToggle && err.name !== 'NotAllowedError') {
                musicToggle.style.display = 'none';
            }
        });
        musicPlaying = true;
        updateMusicButton();
    }
}

function toggleMusic() {
    if (!bgMusic) return;
    
    if (musicPlaying) {
        bgMusic.pause();
        musicPlaying = false;
    } else {
        bgMusic.play().catch(err => {
            console.log('音乐播放失败:', err);
        });
        musicPlaying = true;
    }
    
    updateMusicButton();
}

function updateMusicButton() {
    if (musicToggle) {
        musicToggle.textContent = musicPlaying ? '🔊' : '🔇';
    }
}

// ===== 页面加载完成后的初始化 =====
window.addEventListener('load', () => {
    // 确保第一个页面可见
    const firstSection = document.getElementById(sections[0]);
    if (firstSection) {
        firstSection.classList.add('active');
    }
    
    // 尝试自动播放音乐
    tryAutoPlayMusic();
});

// ===== 自动播放音乐 =====
function tryAutoPlayMusic() {
    if (bgMusic) {
        // 设置音乐属性
        bgMusic.volume = 0.3;
        bgMusic.loop = true;
        
        // 尝试播放
        const playPromise = bgMusic.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    // 播放成功
                    musicPlaying = true;
                    updateMusicButton();
                    console.log('音乐自动播放成功');
                })
                .catch(error => {
                    // 播放失败（通常是浏览器限制）
                    console.log('自动播放失败，需要用户交互:', error);
                    // 添加点击页面任意位置播放的功能
                    addClickToPlay();
                });
        }
    }
}

// ===== 添加点击播放功能 =====
function addClickToPlay() {
    let hasPlayed = false;
    
    const playOnInteraction = () => {
        if (!hasPlayed && bgMusic && !musicPlaying) {
            bgMusic.play()
                .then(() => {
                    musicPlaying = true;
                    updateMusicButton();
                    hasPlayed = true;
                    // 移除事件监听
                    document.removeEventListener('click', playOnInteraction);
                    document.removeEventListener('touchstart', playOnInteraction);
                })
                .catch(err => {
                    console.log('播放失败:', err);
                });
        }
    };
    
    // 监听点击和触摸事件
    document.addEventListener('click', playOnInteraction, { once: true });
    document.addEventListener('touchstart', playOnInteraction, { once: true });
}

// ===== 平滑滚动增强 =====
document.documentElement.style.scrollBehavior = 'smooth';