let allProducts = [];
let currentPage = 1;
let itemsPerPage = 5;

// Hàm getAll để lấy tất cả sản phẩm từ API
async function getAll() {
    const apiUrl = 'https://api.escuelajs.co/api/v1/products';
    
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        allProducts = await response.json(); // Lưu trữ tất cả sản phẩm
        currentPage = 1; // Reset về trang đầu tiên
        renderPagination(); // Tạo phân trang
        displayPaginatedProducts(); // Hiển thị sản phẩm theo trang
    } catch (error) {
        console.error('Lỗi khi lấy dữ liệu:', error);
        alert('Không thể tải dữ liệu từ API. Vui lòng thử lại.');
    }
}

// Hàm hiển thị dữ liệu sản phẩm lên bảng
function displayProducts(products) {
    const productsBody = document.getElementById('productsBody');
    productsBody.innerHTML = '';

    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.title}</td>
            <td>${product.price}</td>
            <td>${product.description || 'Không có mô tả'}</td>
            <td><img src="${product.images[0]}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/100'" /></td>
        `;
        productsBody.appendChild(row);
    });
}

// Hàm lọc sản phẩm theo tiêu đề
function filterProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = allProducts.filter(product => 
        product.title.toLowerCase().includes(searchInput)
    );
    displayProducts(filteredProducts);
}

// Hàm cập nhật số lượng sản phẩm hiển thị trên mỗi trang
function updatePagination() {
    const select = document.getElementById('itemsPerPage');
    itemsPerPage = parseInt(select.value, 10);
    renderPagination();
    displayPaginatedProducts();
}

// Hàm hiển thị sản phẩm theo trang
function displayPaginatedProducts() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = allProducts.slice(startIndex, endIndex);
    displayProducts(paginatedProducts);
}

// Hàm tạo điều hướng phân trang
function renderPagination() {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    const totalPages = Math.ceil(allProducts.length / itemsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.textContent = i;
        pageButton.className = 'page-button';
        if (i === currentPage) {
            pageButton.classList.add('active');
        }
        pageButton.addEventListener('click', () => {
            currentPage = i;
            displayPaginatedProducts();
            renderPagination();
        });
        pagination.appendChild(pageButton);
    }
}

// Hàm sắp xếp sản phẩm theo cột và thứ tự
function sortProducts(column, order) {
    const sortedProducts = [...allProducts].sort((a, b) => {
        if (order === 'asc') {
            return a[column] > b[column] ? 1 : -1;
        } else {
            return a[column] < b[column] ? 1 : -1;
        }
    });
    displayProducts(sortedProducts);
}

// Gắn sự kiện click cho nút Load
document.getElementById('loadBtn').addEventListener('click', getAll);