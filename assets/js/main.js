
/* =====================================
   RELAX ENTERPRISES
   Main JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("nav-open");

            const isOpen = mainNav.classList.contains("nav-open");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });
    }

    // 2. CLOSE MOBILE MENU AFTER CLICKING A LINK
    if (mainNav) {
        mainNav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainNav.classList.remove("nav-open");

                if (menuToggle) {
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            });
        });
    }

    // 3. HIGHLIGHT CURRENT PAGE
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".main-nav a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // 4. AUTOMATIC COPYRIGHT YEAR
    document.querySelectorAll(".current-year").forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // 5. BACK TO TOP
    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // 6. HOMEPAGE FEATURED PRODUCTS
    const featuredContainer =
        document.getElementById("featured-products");

    if (featuredContainer && typeof products !== "undefined") {

        const featuredProducts = products.slice(0, 8);

        if (featuredProducts.length === 0) {
            featuredContainer.innerHTML =
                "<p>No featured products available.</p>";
            return;
        }

        featuredContainer.innerHTML = featuredProducts.map(product => {

            const price = product.price === null
                ? "Contact for Price"
                : "KSh " + Number(product.price).toLocaleString("en-KE");

            return `
                <div class="product-card">

                    <a href="product.html?id=${encodeURIComponent(product.id)}">
                        <div class="product-image">
                            <img src="${product.image}"
                                 alt="${product.name}"
                                 loading="lazy">
                        </div>
                    </a>

                    <div class="product-info">

                        <p class="product-category">
                            ${product.subcategory || product.category}
                        </p>

                        <h3 class="product-name">
                            ${product.name}
                        </h3>

                        <p class="product-price">
                            ${price}
                        </p>

                        <button class="btn btn-primary"
                                type="button"
                                onclick="addToCart('${product.id}')">
                            Add to Cart
                        </button>

                    </div>

                </div>
            `;

        }).join("");
    }

    // 7. SHOP PAGE PRODUCT CATALOGUE

    const shopContainer = document.getElementById("shop-products");
    const searchInput = document.getElementById("product-search");
    const categoryFilter = document.getElementById("category-filter");
    const subcategoryFilter = document.getElementById("subcategory-filter");
    const productCount = document.getElementById("product-count");
    const noProducts = document.getElementById("no-products");

    if (shopContainer && typeof products !== "undefined") {

        function displayShopProducts(productList) {

            shopContainer.innerHTML = "";

            if (productCount) {
                productCount.textContent =
                    productList.length + " products found";
            }

            if (noProducts) {
                noProducts.style.display =
                    productList.length === 0 ? "block" : "none";
            }

            productList.forEach(product => {

                const price = product.price === null
                    ? "Contact for Price"
                    : "KSh " + Number(product.price).toLocaleString("en-KE");

                const productCard = document.createElement("div");

                productCard.className = "product-card";

                productCard.innerHTML = `
                    <a href="product.html?id=${encodeURIComponent(product.id)}">
                        <div class="product-image">
                            <img src="${product.image}"
                                 alt="${product.name}"
                                 loading="lazy">
                        </div>
                    </a>

                    <div class="product-info">

                        <p class="product-category">
                            ${product.subcategory || product.category}
                        </p>

                        <h3 class="product-name">
                            ${product.name}
                        </h3>

                        <p class="product-price">
                            ${price}
                        </p>

                        <button class="btn btn-primary"
                                type="button"
                                onclick="addToCart('${product.id}')">
                            Add to Cart
                        </button>

                    </div>
                `;

                shopContainer.appendChild(productCard);
            });
        }


        // POPULATE SUBCATEGORY FILTER

        function updateSubcategories() {

            const selectedCategory = categoryFilter.value;

            const subcategories = [
                ...new Set(
                    products
                        .filter(product =>
                            !selectedCategory ||
                            product.category === selectedCategory
                        )
                        .map(product => product.subcategory)
                        .filter(Boolean)
                )
            ].sort();

            subcategoryFilter.innerHTML =
                '<option value="">All Subcategories</option>';

            subcategories.forEach(subcategory => {

                const option = document.createElement("option");

                option.value = subcategory;
                option.textContent = subcategory;

                subcategoryFilter.appendChild(option);
            });
        }





        // FILTER AND SEARCH PRODUCTS

        function filterShopProducts() {

            const searchTerm = searchInput.value.toLowerCase().trim();
            const selectedCategory = categoryFilter.value;
            const selectedSubcategory = subcategoryFilter.value;

            const filteredProducts = products.filter(product => {

                const matchesSearch =
                    product.name.toLowerCase().includes(searchTerm) ||
                    product.category.toLowerCase().includes(searchTerm) ||
                    (product.brand || "").toLowerCase().includes(searchTerm) ||
                    (product.subcategory || "").toLowerCase().includes(searchTerm);

                const matchesCategory =
                    !selectedCategory ||
                    product.category === selectedCategory;

                const matchesSubcategory =
                    !selectedSubcategory ||
                    product.subcategory === selectedSubcategory;

                return matchesSearch &&
                       matchesCategory &&
                       matchesSubcategory;
            });

            displayShopProducts(filteredProducts);
        }


        // EVENT LISTENERS

        searchInput.addEventListener("input", filterShopProducts);

        categoryFilter.addEventListener("change", function () {
            updateSubcategories();
            filterShopProducts();
        });

        subcategoryFilter.addEventListener("change", filterShopProducts);



        // INITIAL DISPLAY

        updateSubcategories();

        const requestedCategory =
            new URLSearchParams(window.location.search).get("category");

        if (requestedCategory) {
            const categoryExists = [...categoryFilter.options].some(
                option => option.value === requestedCategory
            );

            if (categoryExists) {
                categoryFilter.value = requestedCategory;
            }
        }

        filterShopProducts();

    }


});
