const TOTAL_PHOTOS = 10;

const quotes = [
    "Happy New Year, meri Masso ✨\nMay this year bring you peace, smiles, and endless happiness.\nYou mean more to me than words can ever say 💖"
];

const gift = document.getElementById('giftTrigger');
const stream = document.getElementById('photo-stream');

// Scroll reveal logic
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.2 });

gift.addEventListener('click', function() {
    document.getElementById('step1').classList.add('opened');
    
    setTimeout(() => {
        document.getElementById('quote-text').textContent = quotes[0];

        document.getElementById('step2').classList.remove('hidden');
        document.getElementById('step3').classList.remove('hidden');
        document.body.style.overflow = 'auto'; 

        for (let i = 1; i <= TOTAL_PHOTOS; i++) {
            const div = document.createElement('div');
            div.className = 'photo-frame';
            div.innerHTML = `
                <div class="heart-border">
                    <div class="heart-clip">
                        <img src="photos/${i}.jpg" alt="Memory">
                    </div>
                </div>
            `;
            stream.appendChild(div);
            observer.observe(div);
        }

        document.getElementById('step2').scrollIntoView({ behavior: 'smooth' });
        
        setTimeout(() => {
            document.querySelector('.quote-card').style.opacity = '1';
            document.querySelector('.quote-card').style.transform = 'translateY(0)';
        }, 800);

    }, 1200);
}, { once: true });

