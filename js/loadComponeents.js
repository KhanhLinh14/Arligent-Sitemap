console.log("Loading header & footer...");

// Load Header (từ /html/component/header.html)
fetch("./component/header.html")
    .then(res => {
        if (!res.ok) throw new Error("Header load failed");
        return res.text();
    })
    .then(html => {
        document.querySelector("header").innerHTML = html;

        // Gọi initSearch khi header đã load!
        if (typeof initSearch === "function") {
            console.log("Init search…");
            initSearch();
        }

        console.log("✓ Header loaded");
    })
    .catch(err => console.error(err));


// Load Footer (từ /html/component/footer.html)
fetch("./component/footer.html")
    .then(res => {
        if (!res.ok) throw new Error("Footer load failed");
        return res.text();
    })
    .then(html => {
        document.querySelector("footer").innerHTML = html;
        console.log("✓ Footer loaded");
    })
    .catch(err => console.error(err));
