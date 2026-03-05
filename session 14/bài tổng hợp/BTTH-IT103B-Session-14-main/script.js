let product = [
    {
        id: 1,
        name: "Bánh chưng thanh khúc",
        price: 150000,
        image: "https://cdn.tgdd.vn/2020/01/content/banh-chung-thanh-khuc-400x400.jpg"

    }

    {
        id: 2,
        name: "Giò lụa ước lễ",
        price: 180000,
        image: "https://cdn.tgdd.vn/2020/01/content/gio-lua-ước-lễ-400x400.jpg"

    }

    {
        id: 3,
        name: "Cành đào nhật tân",
        price: 500000,
        image: "https://cdn.tgdd.vn/2020/01/content/canh-dao-nhat-tan-400x400.jpg"

    }

    {
        id: 4,
        name: "Mứt tết thập cẩm",
        price: 120000,
        image: "https://cdn.tgdd.vn/2020/01/content/mut-tet-thap-cam-400x400.jpg"

    }

    {
        id: 5,
        name: "Lì xì may mắn",
        price: 20000,
        image: "https://cdn.tgdd.vn/2020/01/content/li-xi-may-man-400x400.jpg"

    }

    {
        id: 6,
        name: "Dưa hấu khắc chữ",
        price: 60000,
        image: "https://cdn.tgdd.vn/2020/01/content/dua-hau-khac-chu-400x400.jpg"

    }
];
// tạo hàm hiển thị sản phẩm
let html="";
function renderProducts() {
    for (let i = 0; i < product.length; i++) {
        html += `<div class="product-card">
                    <img src="${product[i].image}" alt="">
                    <h3>${product[i].name}</h3>
                    <p class="price">${product[i].price} VND</p>
                    <button class="btn-add">Thêm vào giỏ hàng</button>
                </div>`;
    }
    document.getElementById("product-list").innerHTML = html;
}
renderProducts();

function renderCart() {
    let str = "";
    for (let i=0; i<cart.length; i++) {
        str= str + `<li>
                        <span class="cart-item-name">${cart[i].name}</span>
                        <div>
                            <span class="cart-item-price">${cart[i].price.toLocaleString()} VND</span>
                            <button class="btn-remove">Xóa</button>
                        </div>
                    </li>`;
    }
    document.getElementById("cart-items").innerHTML = str;
}