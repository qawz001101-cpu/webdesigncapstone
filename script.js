// 1. CHỨC NĂNG TÌM KIẾM
document.getElementById('searchButton').addEventListener('click', function() {
    const query = document.getElementById('searchInput').value.trim();

    if (query !== "") {
        // Giả lập việc tìm kiếm bằng alert()
        alert(`Đang tìm kiếm truyện: "${query}".`);
        document.getElementById('searchInput').value = ''; // Xóa trường tìm kiếm
    } else {
        alert("Vui lòng nhập từ khóa để tìm kiếm.");
    }
});


// 2. CHỨC NĂNG ĐIỀU HƯỚNG/LÀM NỔI BẬT NÚT
const navButtons = document.querySelectorAll('.nav-button');

navButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        
        // Ngăn chặn cuộn trang nếu href chỉ là "#" (ví dụ: nút Tài Khoản)
        if (this.getAttribute('href') === '#') {
            e.preventDefault(); 
        }

        // Loại bỏ lớp 'active' khỏi tất cả các nút
        navButtons.forEach(btn => btn.classList.remove('active'));
        
        // Thêm lớp 'active' cho nút vừa nhấn
        this.classList.add('active');
    });
});