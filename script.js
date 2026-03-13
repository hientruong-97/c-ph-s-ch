// Hàm chọn sản phẩm tự động điền vào form
function selectProduct(productName) {
    const select = document.getElementById('productSelect');
    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].text === productName) {
            select.selectedIndex = i;
            break;
        }
    }
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

// Xử lý Form Đặt hàng
document.getElementById('purchaseForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const product = document.getElementById('productSelect').value;
    
    alert(`Cảm ơn ${name}! Đơn hàng ${product} của bạn đã được tiếp nhận. Chúng tôi sẽ gọi xác nhận ngay.`);
    this.reset();
});

// Xử lý Đánh giá
let currentRating = 5;
function setRating(val) {
    currentRating = val;
    alert(`Bạn đã chọn đánh giá ${val} sao!`);
}

document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const text = document.getElementById('feedbackText').value;
    const container = document.getElementById('reviewContainer');
    
    // Tạo phần tử review mới (tạm thời trên giao diện)
    const newReview = document.createElement('div');
    newReview.className = 'review-item';
    newReview.innerHTML = `<p>"${text}"</p><strong>- Khách hàng vừa đánh giá (${currentRating}★)</strong>`;
    
    container.prepend(newReview);
    alert("Cảm ơn bạn đã góp ý!");
    this.reset();
});