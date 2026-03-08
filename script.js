// script.js

// ==========================================
// 1. CẤU TRÚC DỮ LIỆU JSON
// ==========================================
const wishesData = [
    {
        id: 1,
        title: "Hé lu",
        content: "Hôm nay anh định đi chơi với emm, nhưng mà ba má hong choa nên là anh có làm cái này tặng em nèeee"
    },
    {
        id: 2,
        title: "",
        content: "Nhân ngày 8 tháng 3, anh chúc cô gái của anh lúc nào cũng đẹp (bớt cắn tao lại), ăn nhìu hơn ngủ nhìu hơn (cho mập chảy thay ra) và đặc biệt là lun lun zui zẻ"
    },
    {
        id: 3,
        title: "",
        content: "Vậy là chúng ta quen nhau cũng gần 3 4 tháng dì gòi (thật ra anh cũng deo nhớ=)) ), anh muốn em đồng hành cùng từ dờ tới hết lớp 12 và mai sau lun, đây là bắt buộc, hong có ngoại lệ, hì=)) "
    },
    {
        id: 4,
        title: "",
        content: "Lâu lâu tính khí anh nóng nảy, hay là im lặng dù chuyện rất nhỏ, mong emmm bỏ qua cho anhh, tính anh nó đó dờ zạy ùi, anh hứa sẽ cố gắng thay đổi hẹ hẹ..."
    },
    {
        id: 5,
        title: "",
        content: "hết ảnh đẹp ròi, toàn ảnh dìm của em hong à, bấm cái này đê",
        // Mảng 3 ảnh dành riêng cho the thẻ cuối
        images: [
            "IMG_2170.JPG",
            "424a0e5d6615da51278218ecfef94af5.jpeg",
            "IMG_2466.JPG"
        ]
    }
];

// ==========================================
// 2. RENDER FLASHCARDS TỪ JSON
// ==========================================
const swiperWrapper = document.getElementById('swiper-wrapper');

wishesData.forEach((item, index) => {
    const isLastCard = index === wishesData.length - 1;
    
    // Note: Nút bấm bất ngờ đã được gộp thẳng vào slideHTML bên dưới để fix lỗi UI

    // Logic giao diện Image
    let imageHTML = '';
    
    if (isLastCard && item.images && item.images.length === 3) {
        // Thẻ cuối: Hiển thị 3 ảnh (1 lớn trên, 2 nhỏ dưới ghép lại) hoặc dạng grid 3 cột
        // Thẻ cuối: Hiển thị 3 ảnh (1 lớn trên, 2 nhỏ dưới ghép lại) hoặc dạng grid 3 cột
        // Cập nhật: bọc trong 1 container tương đối để phủ Canvas cào lên trêm
        imageHTML = `
            <div class="w-[92%] mb-4 mx-auto flex-shrink-0 relative h-[35%] md:h-[40%]" id="scratch-container-${index}">
                <div class="w-full h-full grid grid-cols-2 gap-2" id="surprise-images-${index}">
                    <!-- Ảnh 1 (Trái) -->
                    <div class="col-span-1 row-span-2 rounded-[1rem] overflow-hidden relative shadow-inner opacity-0 transition-opacity duration-1000" id="img-1-${index}">
                        <img src="${item.images[0]}" class="w-full h-full object-cover">
                    </div>
                    <!-- Ảnh 2 (Phải trên) -->
                    <div class="col-span-1 row-span-1 rounded-[1.2rem] overflow-hidden relative shadow-inner opacity-0 transition-opacity duration-1000" id="img-2-${index}">
                        <img src="${item.images[1]}" class="w-full h-full object-cover">
                    </div>
                    <!-- Ảnh 3 (Phải dưới) -->
                    <div class="col-span-1 row-span-1 rounded-[1.2rem] overflow-hidden relative shadow-inner opacity-0 transition-opacity duration-1000" id="img-3-${index}">
                        <img src="${item.images[2]}" class="w-full h-full object-cover">
                    </div>
                </div>
                <!-- Canvas Cào -->
                <canvas id="scratch-canvas-${index}" class="absolute inset-0 w-full h-full z-20 rounded-[1.2rem] cursor-pointer" style="display: none;"></canvas>
            </div>
        `;
    } else if (!isLastCard) {
        // Các thẻ bình thường: KHÔNG hiển thị ảnh, dành full diện tích cho Text
        imageHTML = ``;
    }

    const slideHTML = `
        <div class="swiper-slide">
            <div class="glass-card w-[85%] sm:w-[65%] md:w-[50%] lg:w-[35%] h-[60dvh] md:h-[65dvh] rounded-[2rem] p-4 md:p-6 flex flex-col items-center justify-start relative shadow-2xl overflow-hidden group">
                <!-- Hình ảnh (Chỉ có ở slide cuối) -->
                ${imageHTML}
                
                <!-- Tiêu đề -->
                <h2 class="font-playfair text-xl md:text-3xl text-roseGold font-bold mb-3 text-center z-10 w-full ${isLastCard ? '' : 'mt-8 mb-4 md:mt-12 text-3xl md:text-4xl'}">${item.title}</h2>
                <!-- Nội dung -->
                <div class="font-quicksand font-bold tracking-wide text-[1.15rem] md:text-2xl text-gray-800 text-center leading-relaxed z-10 w-full flex-1 flex flex-col items-center justify-start px-1 overflow-y-auto ${isLastCard ? '' : 'text-2xl md:text-3xl justify-center mb-6'}">
                    <span id="typed-content-${index}" class="inline"></span>
                </div>
                <!-- Nút bấm chốt hạ -->
                ${isLastCard ? `
                <div class="mt-auto mb-2 flex justify-center w-full relative z-20 shrink-0">
                    <button id="surprise-btn" class="glass-card bg-roseGold/10 text-roseGold border-roseGold hover:bg-roseGold hover:text-white transition-all duration-300 font-playfair font-bold text-base md:text-lg px-6 py-3 rounded-full shadow-lg flex items-center gap-2 cursor-pointer w-[90%] justify-center">
                        <i class="fas fa-heart"></i> Mở Điều Bất Ngờ <i class="fas fa-heart"></i>
                    </button>
                </div>
                ` : ''}
            </div>
        </div>
    `;
    
    swiperWrapper.innerHTML += slideHTML;
});

// ==========================================
// 3. KHỞI TẠO SWIPER.JS
// ==========================================
const swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: {
        rotate: 15,
        stretch: 0,
        depth: 150,
        modifier: 1,
        slideShadows: false,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    keyboard: {
        enabled: true,
    },
    speed: 800,
    on: {
        slideChange: function () {
            typeContent(this.activeIndex);
        }
    }
});

// ==========================================
// 3.5. LOGIC HIỆU ỨNG VIẾT TAY (TYPED.JS) VÀ ẢNH XUẤT HIỆN
// ==========================================
let typedInstance = null;
let imageTimeouts = [];

function typeContent(index) {
    if (typedInstance) {
        typedInstance.destroy(); // Hủy hiệu ứng cũ khi vuốt qua thẻ mới
    }
    
    // Clear các timeout hiện hình ảnh cũ (nếu có) để tránh lỗi lag
    imageTimeouts.forEach(t => clearTimeout(t));
    imageTimeouts = [];
    
    // Reset contents
    wishesData.forEach((_, i) => {
        const el = document.getElementById(`typed-content-${i}`);
        if (el) el.innerHTML = '';
        
        // Ẩn lại các ảnh nếu có
        const img1 = document.getElementById(`img-1-${i}`);
        const img2 = document.getElementById(`img-2-${i}`);
        const img3 = document.getElementById(`img-3-${i}`);
        if(img1) img1.classList.add('opacity-0');
        if(img2) img2.classList.add('opacity-0');
        if(img3) img3.classList.add('opacity-0');
    });

    // Kích hoạt viết tay cho thẻ hiện tại
    if (index === wishesData.length - 1) {
        // NẾU LÀ THẺ CUỐI: Hiện SCRATCH CARD trước
        const img1 = document.getElementById(`img-1-${index}`);
        const img2 = document.getElementById(`img-2-${index}`);
        const img3 = document.getElementById(`img-3-${index}`);
        
        // Hiện ảnh gốc ngay bên dưới canvas
        if (img1) img1.classList.remove('opacity-0');
        if (img2) img2.classList.remove('opacity-0');
        if (img3) img3.classList.remove('opacity-0');

        // Bỏ TypeInstance chờ cào xong mới gọi
        const canvas = document.getElementById(`scratch-canvas-${index}`);
        if(canvas) {
            canvas.style.display = 'block';
            initScratchCard(canvas, index);
        }

    } else {
        // CÁC THẺ BÌNH THƯỜNG: Vô cái là gõ chữ ngay lập tức
        typedInstance = new Typed(`#typed-content-${index}`, {
            strings: [wishesData[index].content],
            typeSpeed: 45, // Tốc độ gõ
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// ==========================================
// 3.8. LOGIC SCRATCH CARD (CÀO THẺ)
// ==========================================
function initScratchCard(canvas, index) {
    const ctx = canvas.getContext('2d');
    
    // Kích thước thực tế của canvas dựa trên container
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // Vẽ lớp phủ màu bạc / xám
    ctx.fillStyle = '#cccccc'; // Màu xám thẻ cào
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Thêm chữ "Cào thả ga đi em!" lên lớp phủ
    ctx.font = '24px "Quicksand"';
    ctx.fillStyle = '#666666';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Cào để xem 💖!!', canvas.width / 2, canvas.height / 2);

    let isDrawing = false;
    let isRevealed = false;

    // Chuyển chế độ xoá lớp phủ
    ctx.globalCompositeOperation = 'destination-out';

    function getMousePos(e) {
        const rect = canvas.getBoundingClientRect();
        // Xử lý cả touch và mouse
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function scratch(e) {
        if (!isDrawing || isRevealed) return;
        e.preventDefault(); // Tránh cuộn trang khi cào trên điện thoại
        
        const pos = getMousePos(e);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI); // Bán kính nét cào 25px
        ctx.fill();

        checkReveal();
    }

    function checkReveal() {
        // Kiểm tra xem đã cào được bao nhiêu % phần lớp phủ
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let pixels = imageData.data;
        let transparentPixels = 0;
        
        // Cứ mỗi 4 value (r,g,b,a) là 1 pixel. Chúng ta chỉ check alpha (pixels[i+3])
        for(let i = 0; i < pixels.length; i += 4) {
            if(pixels[i+3] < 128) {
                transparentPixels++;
            }
        }
        
        const transparentPercent = (transparentPixels / (pixels.length / 4)) * 100;
        
        // Nếu cào được > 50% diện tích thì tự động mở hết
        if(transparentPercent > 50 && !isRevealed) {
            isRevealed = true;
            canvas.style.transition = 'opacity 1s ease-out';
            canvas.style.opacity = '0';
            
            // Xoá hẳn canvas khỏi DOM hoặc ẩn đi
            setTimeout(() => {
                canvas.style.display = 'none';
                
                // Mới cho phép chạy TypeWriter chữ
                typedInstance = new Typed(`#typed-content-${index}`, {
                    strings: [wishesData[index].content],
                    typeSpeed: 45, // Tốc độ gõ
                    showCursor: true,
                    cursorChar: '|'
                });
                
            }, 1000);
        }
    }

    // Gắn sự kiện chuẩn
    canvas.addEventListener('mousedown', (e) => { 
        isDrawing = true; 
        swiper.allowTouchMove = false; // Khoá lướt thẻ
        scratch(e); 
    });
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('mouseup', () => { 
        isDrawing = false; 
        swiper.allowTouchMove = true;  // Mở lướt thẻ
    });
    canvas.addEventListener('mouseleave', () => { 
        isDrawing = false; 
        swiper.allowTouchMove = true; 
    });

    canvas.addEventListener('touchstart', (e) => { 
        isDrawing = true; 
        swiper.allowTouchMove = false; // Khoá lướt thẻ trên Mobile
        scratch(e); 
    }, {passive: false});
    canvas.addEventListener('touchmove', scratch, {passive: false});
    canvas.addEventListener('touchend', () => { 
        isDrawing = false; 
        swiper.allowTouchMove = true;  // Mở lại lướt thẻ trên Mobile
    });
}

// ==========================================
// 4. HIỆU ỨNG HẠT RƠI (PARTICLES)
// ==========================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const icons = ['🌸', '✨', '🤍', '💖']; 
    
    for (let i = 0; i < 35; i++) {
        const particle = document.createElement('div');
        particle.className = 'heart-particle text-xl md:text-2xl';
        particle.innerText = icons[Math.floor(Math.random() * icons.length)];
        
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.fontSize = (Math.random() * 12 + 10) + 'px';
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        
        particlesContainer.appendChild(particle);
    }
}

// ==========================================
// 5. LOGIC SPLASH SCREEN & MUSIC
// ==========================================
const startBtn = document.getElementById('start-btn');
const splashScreen = document.getElementById('splash-screen');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');

if (startBtn) {
    startBtn.addEventListener('click', () => {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log("Không thể Play audio:", e));
        
        splashScreen.style.opacity = '0';
        setTimeout(() => {
            splashScreen.style.display = 'none';
            mainContent.classList.remove('opacity-0');
            createParticles();
            
            // Kích hoạt viết tay cho thẻ đầu tiên (sau khi thẻ đã hiện ra)
            setTimeout(() => typeContent(0), 400); 
        }, 800);
    });
}

// ==========================================
// 6. LOGIC NÚT CONFETTI "CHỐT HẠ"
// ==========================================
document.addEventListener('click', function(e) {
    if (e.target && e.target.closest('#surprise-btn')) {
        const finalMessage = document.getElementById('final-message');
        
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

        function randomInRange(min, max) { return Math.random() * (max - min) + min; }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) { return clearInterval(interval); }
            const particleCount = 50 * (timeLeft / duration);
            
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                colors: ['#ffc0cb', '#b76e79', '#ff69b4'],
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
            }));
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                colors: ['#ffc0cb', '#b76e79', '#ff69b4'],
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
            }));
        }, 250);

        finalMessage.classList.remove('hidden');
        finalMessage.classList.add('flex');
        setTimeout(() => { finalMessage.classList.remove('opacity-0'); }, 50);
    }
});

// Đóng thông điệp
const closeFinalBtn = document.getElementById('close-final-btn');
if (closeFinalBtn) {
    closeFinalBtn.addEventListener('click', () => {
        const finalMessage = document.getElementById('final-message');
        finalMessage.classList.add('opacity-0');
        setTimeout(() => { 
            finalMessage.classList.add('hidden'); 
            finalMessage.classList.remove('flex');
        }, 1000);
    });
}
