function removeVietnamese(str) {
    return str.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d").replace(/Đ/g, "D")
        .toLowerCase();
}

// Hàm chạy sau khi header được load (từ loadComponeents.js)
function initSearch() {
    const input = document.getElementById("searchInput");
    const clearBtn = document.getElementById("clearBtn");

    if (!input || !clearBtn) {
        console.warn("❗ searchInput chưa load. Header chưa gắn xong.");
        return;
    }

    console.log("✓ Search ready");

    clearBtn.addEventListener("click", () => {
        input.value = "";
        searchProducts("");
    });

    input.addEventListener("keyup", () => {
        const keyword = removeVietnamese(input.value.trim());
        searchProducts(keyword);
    });
}


// SEARCH CHÍNH
async function searchProducts(keyword) {
    const res = await fetch("../data/products.json");
    const all = await res.json();

    if (!keyword) {
        products = all;
        currentIndex = 0;
        renderProducts();
        return;
    }

    const result = all.filter(p => {
        const text = removeVietnamese(
            p.title + " " +
            p.category + " " +
            p.collection + " " +
            p.tags.join(" ")
        );
        return text.includes(keyword);
    });

    products = result;
    currentIndex = 0;
    renderProducts();
}
