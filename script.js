
/* =====================================
   1. KONFIGURASI SUPABASE
===================================== */

const SUPABASE_URL =
    "https://kekqwgpjcfqvbqdvttxt.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_WcI5ZnDf4TZHA6gy0TP9MQ_dNeCfzcH";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


/* =====================================
   2. LOGIN DAN REGISTER
===================================== */

let authMode = "login";
let currentUser = null;

function openAuth(mode = "login") {
    authMode = mode;

    document.getElementById("auth-overlay")
        .classList.add("active");

    updateAuthForm();

    document.getElementById("auth-message").textContent = "";
}

function closeAuth(event) {
    if (event && event.target.id !== "auth-overlay") return;

    document.getElementById("auth-overlay")
        .classList.remove("active");
}

function switchAuthMode() {
    authMode = authMode === "login" ? "register" : "login";

    updateAuthForm();

    document.getElementById("auth-message").textContent = "";
}

function updateAuthForm() {
    const title = document.getElementById("auth-title");
    const description = document.getElementById("auth-description");
    const submitButton = document.getElementById("auth-submit-btn");
    const switchText = document.getElementById("auth-switch-text");
    const switchButton = document.getElementById("auth-switch-btn");
    const password = document.getElementById("auth-password");

    if (authMode === "login") {
        title.textContent = "Selamat Datang!";
        description.textContent = "Login untuk melanjutkan belanja.";
        submitButton.textContent = "Login";
        switchText.textContent = "Belum punya akun?";
        switchButton.textContent = "Daftar sekarang";
        password.autocomplete = "current-password";
    } else {
        title.textContent = "Buat Akun Baru";
        description.textContent = "Daftar untuk bergabung dengan Luna Bracelet.";
        submitButton.textContent = "Daftar Sekarang";
        switchText.textContent = "Sudah punya akun?";
        switchButton.textContent = "Login sekarang";
        password.autocomplete = "new-password";
    }
}

function showAuthMessage(message, success = false) {
    const element = document.getElementById("auth-message");

    element.textContent = message;
    element.style.color = success ? "#218838" : "#dc3545";
}

document.getElementById("auth-form").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const email = document.getElementById("auth-email")
            .value.trim();

        const password = document.getElementById("auth-password")
            .value;

        const submitButton =
            document.getElementById("auth-submit-btn");

        if (!email || !password) {
            showAuthMessage("Email dan password harus diisi.");
            return;
        }

        if (password.length < 6) {
            showAuthMessage("Password minimal 6 karakter.");
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Memproses...";

        try {
            if (authMode === "register") {

                const { data, error } =
                    await supabaseClient.auth.signUp({
                        email,
                        password
                    });

                if (error) throw error;

                if (data.session) {
                    showAuthMessage(
                        "Pendaftaran berhasil! Selamat datang.",
                        true
                    );

                    setTimeout(() => closeAuth(), 1200);
                } else {
                    showAuthMessage(
                        "Pendaftaran berhasil. Periksa email untuk konfirmasi.",
                        true
                    );
                }

            } else {

                const { error } =
                    await supabaseClient.auth.signInWithPassword({
                        email,
                        password
                    });

                if (error) throw error;

                showAuthMessage(
                    "Login berhasil! Selamat berbelanja.",
                    true
                );

                setTimeout(() => closeAuth(), 1000);
            }

        } catch (error) {
            showAuthMessage(error.message);
        } finally {
            submitButton.disabled = false;
            updateAuthForm();
        }
    }
);


/* =====================================
   3. STATUS LOGIN DAN LOGOUT
===================================== */

function updateAuthUI(user) {
    currentUser = user;

    const loginButton =
        document.getElementById("login-open-btn");

    const logoutButton =
        document.getElementById("logout-btn");

    const userEmail =
        document.getElementById("user-email");

    if (user) {
        loginButton.hidden = true;
        logoutButton.hidden = false;
        userEmail.hidden = false;
        userEmail.textContent = user.email;
    } else {
        loginButton.hidden = false;
        logoutButton.hidden = true;
        userEmail.hidden = true;
        userEmail.textContent = "";
    }
}

async function logout() {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert("Gagal logout: " + error.message);
        return;
    }

    updateAuthUI(null);
    alert("Kamu berhasil logout.");
}

async function initializeAuth() {
    const { data, error } =
        await supabaseClient.auth.getSession();

    if (error) {
        console.error(error.message);
        return;
    }

    updateAuthUI(data.session?.user || null);

    supabaseClient.auth.onAuthStateChange(
        (event, session) => {
            updateAuthUI(session?.user || null);
        }
    );
}


/* =====================================
   4. DATA PRODUK LUNA BRACELET
===================================== */

const products = [
    {
        id: 1,
        name: "Pearl Elegance Bracelet",
        category: "Gelang Mutiara",
        price: 45000,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700",
        description: "Gelang mutiara elegan yang memberikan kesan anggun dan feminin."
    },
    {
        id: 2,
        name: "Sweet Pink Beads",
        category: "Manik-manik",
        price: 25000,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=700",
        description: "Gelang manik-manik pink yang manis untuk melengkapi penampilan."
    },
    {
        id: 3,
        name: "Golden Charm Bracelet",
        category: "Gelang Fashion",
        price: 65000,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700",
        description: "Gelang bernuansa emas dengan tampilan mewah dan modern."
    },
    {
        id: 4,
        name: "Lovely Heart Couple",
        category: "Gelang Couple",
        price: 55000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700",
        description: "Gelang pasangan untuk mengabadikan momen spesial bersama."
    },
    {
        id: 5,
        name: "Crystal Shine Bracelet",
        category: "Gelang Fashion",
        price: 75000,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700",
        description: "Gelang berkilau dengan sentuhan elegan untuk acara istimewa."
    },
    {
        id: 6,
        name: "Rainbow Color Beads",
        category: "Manik-manik",
        price: 20000,
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=700",
        description: "Gelang warna-warni yang ceria dan cocok untuk gaya kasual."
    },
    {
        id: 7,
        name: "White Pearl Minimalist",
        category: "Gelang Mutiara",
        price: 50000,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700",
        description: "Gelang mutiara putih minimalis yang cantik dan timeless."
    },
    {
        id: 8,
        name: "Bestie Forever Bracelet",
        category: "Gelang Couple",
        price: 40000,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700",
        description: "Gelang persahabatan yang manis untuk kamu dan sahabat."
    }
];


/* =====================================
   5. KERANJANG BELANJA
===================================== */

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("lunaCart") || "[]"
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            products.some(p => p.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch (error) {
    cart = [];
}


/* =====================================
   6. FORMAT RUPIAH
===================================== */

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(number);
}


/* =====================================
   7. TAMPILKAN PRODUK
===================================== */

function renderProducts() {
    const container =
        document.getElementById("product-container");

    const search =
        document.getElementById("search-input")
        .value.toLowerCase().trim();

    const category =
        document.getElementById("category-filter").value;

    const filtered = products.filter(product => {
        const matchName =
            product.name.toLowerCase().includes(search);

        const matchCategory =
            category === "Semua" ||
            product.category === category;

        return matchName && matchCategory;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML =
            '<p class="no-product">Produk tidak ditemukan.</p>';
        return;
    }

    filtered.forEach(product => {
        container.innerHTML += `
            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/500x500/f8e8ed/8b5365?text=Luna+Bracelet';"
                >

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <h4>${formatRupiah(product.price)}</h4>

                <button onclick="addToCart(${product.id})">
                    + Tambah ke Keranjang
                </button>

            </div>
        `;
    });
}


/* =====================================
   8. SIMPAN KERANJANG
===================================== */

function saveCart() {
    localStorage.setItem(
        "lunaCart",
        JSON.stringify(cart)
    );
}


/* =====================================
   9. TAMBAH PRODUK
===================================== */

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " berhasil ditambahkan!");
}


/* =====================================
   10. UPDATE KERANJANG
===================================== */

function updateCart() {
    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const product =
            products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal =
            product.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div class="cart-item-info">
                    <h4>${product.name}</h4>

                    <p>${formatRupiah(product.price)}</p>

                    <div class="quantity">
                        <button onclick="changeQuantity(${item.id}, -1)">-</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>

                <button
                    class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Hapus
                </button>

            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Keranjang masih kosong.</p>';
    }

    cartCount.textContent = count;
    cartTotal.textContent = formatRupiah(total);

    saveCart();
}


/* =====================================
   11. UBAH JUMLAH PRODUK
===================================== */

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
}


/* =====================================
   12. HAPUS PRODUK
===================================== */

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}


/* =====================================
   13. BUKA DAN TUTUP KERANJANG
===================================== */

function toggleCart() {
    document.getElementById("cart-panel")
        .classList.toggle("active");

    document.getElementById("cart-overlay")
        .classList.toggle("active");
}


/* =====================================
   14. CHECKOUT SUPABASE
===================================== */

function getCartTotal() {
    return cart.reduce((total, item) => {
        const product = products.find(p => p.id === item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function checkout() {
    if (cart.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    document.getElementById("checkout-total").textContent =
        formatRupiah(getCartTotal());
    document.getElementById("checkout-message").textContent = "";
    document.getElementById("checkout-overlay").classList.add("active");
}

function closeCheckout(event) {
    if (event && event.target.id !== "checkout-overlay") return;
    document.getElementById("checkout-overlay").classList.remove("active");
}

document.getElementById("checkout-form").addEventListener(
    "submit",
    async function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            document.getElementById("checkout-message").textContent =
                "Keranjang belanja masih kosong.";
            return;
        }

        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const address =
            document.getElementById("customer-address").value.trim();

        if (!name || !phone || !address) {
            document.getElementById("checkout-message").textContent =
                "Nama, nomor telepon, dan alamat wajib diisi.";
            return;
        }

        const submitButton =
            document.getElementById("checkout-submit-btn");
        const messageElement =
            document.getElementById("checkout-message");

        submitButton.disabled = true;
        submitButton.textContent = "Menyimpan pesanan...";
        messageElement.textContent = "";
        messageElement.style.color = "#dc3545";

        const orderItems = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return {
                product_id: item.id,
                name: product.name,
                quantity: item.quantity,
                price: product.price,
                subtotal: product.price * item.quantity
            };
        });

        try {
            const { data: sessionData } =
                await supabaseClient.auth.getSession();

            const userId = sessionData.session?.user?.id || null;

            const { error } = await supabaseClient
                .from("orders")
                .insert([{
                    user_id: userId,
                    customer_name: name,
                    phone,
                    address,
                    items: orderItems,
                    total: getCartTotal(),
                    status: "pending"
                }]);

            if (error) throw error;

            cart = [];
            updateCart();

            messageElement.style.color = "#218838";
            messageElement.textContent =
                "Pesanan berhasil disimpan. Terima kasih!";

            event.target.reset();

            setTimeout(() => closeCheckout(), 1200);
        } catch (error) {
            messageElement.style.color = "#dc3545";
            if (error.code === "PGRST204") {
                messageElement.textContent =
                    "Pesanan gagal disimpan: struktur tabel orders belum sesuai. Jalankan supabase-orders.sql di SQL Editor Supabase.";
            } else if (error.code === "42501") {
                messageElement.textContent =
                    "Pesanan gagal disimpan: izin insert tabel orders belum diaktifkan.";
            } else {
                messageElement.textContent =
                    "Pesanan gagal disimpan: " + error.message;
            }
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Simpan Pesanan";
        }
    }
);


/* =====================================
   15. JALANKAN WEBSITE
===================================== */

renderProducts();

updateCart();

initializeAuth();

