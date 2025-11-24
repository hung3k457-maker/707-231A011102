/**
 * Main Script File
 * Chứa toàn bộ logic JavaScript cho các bài tập.
 * Sử dụng Event Listener 'DOMContentLoaded' để đảm bảo HTML đã tải xong trước khi chạy JS.
 * Các hàm logic cho từng bài tập được gọi dựa trên ID của thẻ <main> trong HTML.
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Hệ thống Điều hướng Logic ---
    // Kiểm tra ID của thẻ <main> trên trang hiện tại để biết bài tập nào cần khởi tạo logic.
    // Điều này giúp tránh việc chạy code không cần thiết trên các trang khác.
    
    if (document.getElementById('baitap01-page')) {
        initBaitap01(); // Khởi tạo logic cho Bài tập 1 (Danh sách sản phẩm)
    } else if (document.getElementById('baitap02-page')) {
        initBaitap02(); // Khởi tạo logic cho Bài tập 2 (Form Đăng ký)
    } else if (document.getElementById('baitap03-page')) {
        initBaitap03(); // Khởi tạo logic cho Bài tập 3 (Đồng hồ đếm ngược)
    }
    // Các trang khác (index, about, contact) không có logic JS động nên không cần hàm init riêng.
});


/* ==========================================================================
   BÀI TẬP 1: DANH SÁCH SẢN PHẨM VÀ CHỨC NĂNG TÌM KIẾM
   (20 điểm)
========================================================================== */
function initBaitap01() {
    console.log("Đang chạy logic cho Bài tập 1: Danh sách sản phẩm.");

    // Dữ liệu mẫu: Mảng chứa các đối tượng sản phẩm
    // Sử dụng ảnh placeholder từ placehold.co để demo
    const products = [
        { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, image: 'https://placehold.co/250x180/E6F0F8/333333?text=Dell+XPS' },
        { id: 2, name: 'MacBook Pro M1', price: 32000000, image: 'https://placehold.co/250x180/F0F8E6/333333?text=MacBook+Pro' },
        { id: 3, name: 'Chuột Logitech MX Master 3S', price: 2500000, image: 'https://placehold.co/250x180/F8E6F0/333333?text=MX+Master+3S' },
        { id: 4, name: 'Bàn phím cơ Keychron K2 Pro', price: 1800000, image: 'https://placehold.co/250x180/E6F8F0/333333?text=Keychron+K2' },
        { id: 5, name: 'Màn hình LG UltraFine 4K', price: 15500000, image: 'https://placehold.co/250x180/F0E6F8/333333?text=LG+Monitor' },
        { id: 6, name: 'Tai nghe Sony WH-1000XM5', price: 8490000, image: 'https://placehold.co/250x180/F8F0E6/333333?text=Sony+XM5' },
        { id: 7, name: 'Ổ cứng SSD Samsung 980 Pro 1TB', price: 3000000, image: 'https://placehold.co/250x180/E6F0F8/333333?text=Samsung+SSD' }
    ];

    // Lấy các phần tử DOM cần thiết
    const productListEl = document.getElementById('product-list');
    const searchInputEl = document.getElementById('search-input');
    const searchBtnEl = document.getElementById('search-btn');
    const errorMsgEl = document.getElementById('search-error');

    /**
     * Hàm renderProducts: Hiển thị danh sách sản phẩm lên giao diện.
     * @param {Array<Object>} list - Mảng các đối tượng sản phẩm cần hiển thị.
     */
    function renderProducts(list) {
        productListEl.innerHTML = ''; // Xóa tất cả sản phẩm hiện có trước khi render lại
        
        if (list.length === 0) {
            errorMsgEl.style.display = 'block'; // Hiển thị thông báo "Không tìm thấy"
        } else {
            errorMsgEl.style.display = 'none'; // Ẩn thông báo lỗi
            list.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                
                // Định dạng giá tiền theo chuẩn Việt Nam (ví dụ: 25.000.000 ₫)
                const formattedPrice = product.price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });

                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <h3>${product.name}</h3>
                    <p class="product-price">${formattedPrice}</p>
                `;
                productListEl.appendChild(productCard);
            });
        }
    }

    /**
     * Hàm handleSearch: Xử lý logic tìm kiếm sản phẩm.
     * Logic tư duy:
     * 1. Lấy giá trị từ ô input tìm kiếm.
     * 2. Sử dụng `.trim()` để loại bỏ khoảng trắng thừa ở đầu/cuối chuỗi.
     * Điều này giúp người dùng không cần lo lắng về việc nhập thừa dấu cách.
     * 3. Sử dụng `.toLowerCase()` để chuyển từ khóa tìm kiếm về chữ thường.
     * Điều này đảm bảo tìm kiếm không phân biệt chữ hoa/thường (case-insensitive).
     * 4. Dùng phương thức `.filter()` của mảng để lọc danh sách sản phẩm.
     * Trong callback của filter, mỗi `product.name` cũng được `.toLowerCase()`
     * để so sánh với từ khóa đã được chuẩn hóa. `.includes()` kiểm tra xem tên sản phẩm có chứa từ khóa hay không.
     * 5. Sau khi lọc, gọi `renderProducts()` để cập nhật giao diện với danh sách sản phẩm đã lọc.
     */
    function handleSearch() {
        const query = searchInputEl.value.trim().toLowerCase();
        
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query)
        );

        renderProducts(filteredProducts);
    }

    // Khởi tạo ban đầu: Hiển thị toàn bộ danh sách sản phẩm khi mới vào trang
    renderProducts(products);

    // Gán các sự kiện (Event Listeners)
    searchBtnEl.addEventListener('click', handleSearch); // Khi click nút "Tìm kiếm"
    
    // Nâng cao: Thêm sự kiện nhấn phím Enter trong ô input tìm kiếm cũng thực hiện tìm kiếm
    searchInputEl.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
}


/* ==========================================================================
   BÀI TẬP 2: FORM ĐĂNG KÝ NGƯỜI DÙNG & VALIDATION
   (20 điểm)
========================================================================== */
function initBaitap02() {
    console.log("Đang chạy logic cho Bài tập 2: Form Đăng ký.");

    const form = document.getElementById('register-form');
    const successMessage = document.getElementById('success-message');

    /**
     * Hàm showError: Hiển thị thông báo lỗi và thêm class 'invalid' cho input.
     * @param {string} inputId - ID của input bị lỗi.
     * @param {string} message - Thông báo lỗi cần hiển thị.
     */
    function showError(inputId, message) {
        const errorSpan = document.getElementById('error-' + inputId);
        if (errorSpan) errorSpan.textContent = message;
        const inputElement = document.getElementById(inputId);
        if (inputElement) inputElement.classList.add('invalid');
    }

    /**
     * Hàm clearError: Xóa thông báo lỗi và class 'invalid' khỏi input.
     * @param {string} inputId - ID của input cần xóa lỗi.
     */
    function clearError(inputId) {
        const errorSpan = document.getElementById('error-' + inputId);
        if (errorSpan) errorSpan.textContent = '';
        const inputElement = document.getElementById(inputId);
        if (inputElement) inputElement.classList.remove('invalid');
    }

    // Xử lý sự kiện Submit form
    form.addEventListener('submit', function(e) {
        // QUAN TRỌNG: Ngăn chặn hành vi submit mặc định của trình duyệt (tải lại trang)
        e.preventDefault();
        
        // Reset trạng thái: Xóa hết các thông báo lỗi và thông báo thành công trước đó
        ['fullname', 'email', 'password', 'terms'].forEach(clearError);
        successMessage.style.display = 'none';

        // Lấy giá trị từ các trường input
        const fullnameInput = document.getElementById('fullname');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const termsInput = document.getElementById('terms');

        const fullnameValue = fullnameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value; // Password không nên trim() vì khoảng trắng có thể là một phần của mật khẩu
        const isTermsChecked = termsInput.checked;

        let isValid = true; // Biến cờ để theo dõi trạng thái hợp lệ của toàn bộ form

        // --- Thực hiện VALIDATE từng trường một ---

        // 1. Validate Họ tên
        if (fullnameValue === '') {
            showError('fullname', 'Vui lòng nhập họ tên của bạn.');
            isValid = false;
        } else if (fullnameValue.length < 2) {
             showError('fullname', 'Họ tên phải có ít nhất 2 ký tự.');
             isValid = false;
        }

        // 2. Validate Email (Sử dụng Regex chuẩn cho email)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailValue === '') {
            showError('email', 'Vui lòng nhập địa chỉ email.');
            isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            showError('email', 'Địa chỉ email không hợp lệ (ví dụ: user@domain.com).');
            isValid = false;
        }

        // 3. Validate Mật khẩu (Yêu cầu phức tạp với Regex)
        // Regex này yêu cầu mật khẩu phải:
        // - Có ít nhất 1 chữ số (?=.*\d)
        // - Có ít nhất 1 chữ cái thường (?=.*[a-z])
        // - Có ít nhất 1 chữ cái hoa (?=.*[A-Z])
        // - Tổng độ dài tối thiểu 8 ký tự bất kỳ (. {8,})
        const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
        if (passwordValue === '') {
             showError('password', 'Vui lòng nhập mật khẩu.');
             isValid = false;
        } else if (!passwordRegex.test(passwordValue)) {
            showError('password', 'Mật khẩu không đủ mạnh (cần chữ hoa, chữ thường, số và min 8 ký tự).');
            isValid = false;
        }

        // 4. Validate Checkbox Điều khoản
        if (!isTermsChecked) {
            showError('terms', 'Bạn cần đồng ý với điều khoản sử dụng để tiếp tục.');
            isValid = false;
        }

        // --- Xử lý kết quả sau khi validate ---
        if (isValid) {
            console.log("Form Validated Successfully! Dữ liệu:", {
                fullname: fullnameValue,
                email: emailValue,
                // CẢNH BÁO BẢO MẬT: Trong thực tế, KHÔNG BAO GIỜ lưu mật khẩu plaintext như thế này.
                // Đây chỉ là bài tập minh họa việc lưu vào LocalStorage.
                password: passwordValue 
            });
            
            // Chuẩn bị dữ liệu để lưu vào LocalStorage
            const userData = {
                fullname: fullnameValue,
                email: emailValue,
                password: passwordValue
            };
            
            // LocalStorage chỉ nhận chuỗi. Ta phải dùng JSON.stringify để biến object thành chuỗi JSON.
            try {
                localStorage.setItem('registeredUser', JSON.stringify(userData));
                console.log("Data saved to LocalStorage:", userData);
                
                // Hiển thị thông báo thành công
                successMessage.style.display = 'block';
                // Reset form về trạng thái trống
                form.reset();
            } catch (err) {
                console.error("Lỗi khi lưu vào LocalStorage (có thể do bộ nhớ đầy hoặc bị chặn):", err);
                alert("Có lỗi xảy ra khi lưu dữ liệu trình duyệt. Vui lòng thử lại.");
            }
           
        } else {
            console.log("Form Validation Failed.");
            // Các lỗi đã được hiển thị bởi hàm showError ở trên.
        }
    });
}


/* ==========================================================================
   BÀI TẬP 3: ĐỒNG HỒ ĐẾM NGƯỢC (COUNTDOWN TIMER)
   (20 điểm)
========================================================================== */
function initBaitap03() {
    console.log("Đang chạy logic cho Bài tập 3: Đồng hồ đếm ngược.");

    // Cấu hình thời gian ban đầu (10 phút)
    const TIME_LIMIT_MINUTES = 10;
    let totalSecondsLeft = TIME_LIMIT_MINUTES * 60; 

    // Lấy các phần tử DOM cần thiết
    const timerDisplayEl = document.getElementById('timer-display');
    const modalEl = document.getElementById('modal-alert');
    const closeModalBtnX = document.querySelector('.close-modal');
    const closeModalBtnUnderstood = document.querySelector('.btn-modal-close');
    const startBtnEl = document.getElementById('start-btn'); // LẤY NÚT BẤM

    let countdownIntervalId;
    let isRunning = false; // BIẾN TRẠNG THÁI MỚI: Theo dõi đồng hồ đang chạy hay không.

    /**
     * Hàm padZero: Định dạng số thành chuỗi có 2 chữ số (ví dụ: 5 -> "05").
     */
    function padZero(num) {
        return num < 10 ? `0${num}` : num.toString();
    }
    
    /**
     * Hàm formatAndDisplay: Cập nhật hiển thị đồng hồ.
     */
    function formatAndDisplay(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        timerDisplayEl.textContent = `${padZero(minutes)}:${padZero(remainingSeconds)}`;
    }

    function showModal() {
        modalEl.style.display = 'flex';
    }

    function closeModal() {
        modalEl.style.display = 'none';
    }

    /**
     * Hàm updateCountdown: Logic đếm lùi chính, được gọi mỗi 1 giây.
     */
    function updateCountdown() {
        totalSecondsLeft--;

        // Cập nhật class 'urgent' khi dưới 1 phút (60 giây)
        if (totalSecondsLeft < 60 && totalSecondsLeft > 0) {
            if (!timerDisplayEl.classList.contains('urgent')) {
                 timerDisplayEl.classList.add('urgent');
            }
        } else {
            timerDisplayEl.classList.remove('urgent');
        }

        // Logic kiểm tra HẾT GIỜ
        if (totalSecondsLeft <= 0) {
            clearInterval(countdownIntervalId); // Dừng Interval
            isRunning = false; // Cập nhật trạng thái
            formatAndDisplay(0); // Hiển thị 00:00
            startBtnEl.disabled = false; // Bật lại nút
            startBtnEl.textContent = "Bắt đầu lại (Đã hết giờ)"; // Cập nhật chữ trên nút
            timerDisplayEl.classList.remove('urgent');
            showModal(); 
            return;
        }

        formatAndDisplay(totalSecondsLeft);
    }
    
    /**
     * HÀM MỚI: Xử lý sự kiện khi click nút Bắt đầu.
     */
    function startCountdown() {
        // Ngăn chặn người dùng bấm nhiều lần khi đang chạy
        if (isRunning) return; 

        // Nếu người dùng bấm Bắt đầu lại sau khi hết giờ, reset về 10 phút
        if (totalSecondsLeft <= 0) {
            totalSecondsLeft = TIME_LIMIT_MINUTES * 60; 
            closeModal(); // Đảm bảo ẩn modal nếu reset
        }
        
        isRunning = true;
        startBtnEl.disabled = true; // Vô hiệu hóa nút khi đang chạy
        startBtnEl.textContent = "Đang chạy...";

        // Cập nhật lần đầu và sau đó bắt đầu vòng lặp
        formatAndDisplay(totalSecondsLeft);
        countdownIntervalId = setInterval(updateCountdown, 1000);
    }

    // --- KHỞI TẠO BAN ĐẦU ---
    // 1. Đảm bảo modal bị ẩn (Xử lý vấn đề đã gặp trước đó)
    closeModal(); 
    // 2. Thiết lập hiển thị ban đầu (10:00)
    formatAndDisplay(totalSecondsLeft);
    
    // 3. Gán sự kiện cho nút BẮT ĐẦU
    startBtnEl.addEventListener('click', startCountdown);

    // --- Xử lý sự kiện cho Modal (Giữ nguyên) ---
    closeModalBtnX.addEventListener('click', closeModal);
    closeModalBtnUnderstood.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => {
        if (event.target === modalEl) {
            closeModal();
        }
    });
}