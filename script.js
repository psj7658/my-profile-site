// 타이핑 효과
function typeWriter() {
    const typingElement = document.querySelector('.typing');
    const textArray = ['박상준', '데이터 컨설턴트', 'Data Analyst'];

    let textIndex = 0;
    let charIndex = 0;

    function type() {
        const currentText = textArray[textIndex];

        if (charIndex < currentText.length) {
            typingElement.textContent += currentText[charIndex];
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(() => {
                charIndex = 0;
                typingElement.textContent = '';
                textIndex = (textIndex + 1) % textArray.length;
                type();
            }, 1000);
        }
    }

    type();
}

// 스크롤 애니메이션
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('section').forEach((section) => {
        observer.observe(section);
    });
}

// 네비게이션 활성 상태
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
        });

        if (current) {
            const activeLink = document.querySelector(`.nav-link[href="#${current}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// DOM 로드 완료 후 함수 실행
document.addEventListener('DOMContentLoaded', () => {
    typeWriter();
    observeElements();
    updateActiveNavLink();
});

// 동적 CSS 스타일 추가
const style = document.createElement('style');
style.textContent = `
    section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    section.visible {
        opacity: 1;
        transform: translateY(0);
    }

    .nav-link.active {
        color: #2563EB;
        border-bottom: 2px solid #2563EB;
    }
`;

document.head.appendChild(style);

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
