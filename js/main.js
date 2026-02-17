const loadTrendingProducts = () => {
    const url = `https://fakestoreapi.com/products`;
    fetch(url)
    .then(res   => res.json())
    .then(products => {
        displayTrendingProducts(products)
        displayAllProducts(products);
    })
}
const loadAllProducts = () => {
    const active = document.querySelector(".active");
    active.classList.remove("active");
    const currentActive = document.getElementById("btn-0");
    currentActive.classList.add("active")
    const url = `https://fakestoreapi.com/products`;
    fetch(url)
    .then(res   => res.json())
    .then(products => {
        displayAllProducts(products);
    })
}


const laodProductsByCategory = async (categoryName, id)=> {
    const active = document.querySelector(".active");
    active.classList.remove("active");
    const currentActive = document.getElementById(`btn-${id}`);
    currentActive.classList.add("active")
    const url =  `https://fakestoreapi.com/products/category/${categoryName}`;
    const response = await fetch(url);
    const data = await response.json();
    displayAllProducts(data);
}

const loadCategories = async () => {
    
    const url = `https://fakestoreapi.com/products/categories`;
    const response = await fetch(url);
    const data = await response.json();
    displayCategories(data);
}




const displayCategories = (categories) => {
    const categoriesContainer = document.getElementById("product-categories");
    console.log(categoriesContainer)
    categories.forEach((category, idx) => {
        const div = document.createElement("div");
        div.innerHTML = `
            <button id="btn-${idx}" onclick="laodProductsByCategory('${category.replace(/'/g, "\\'")}', ${idx})" class="btn border text-black rounded-full hover:bg-[#6363c7] hover:text-white">${category}</button>
        `
        categoriesContainer.appendChild(div);
    })
}

const displayAllProducts = (products) =>  {
    const allProductsContainer = document.getElementById('all-product');
    allProductsContainer.innerHTML = "";

    products.forEach(product => {
        const div = document.createElement("div");
        div.innerHTML = `
            <div class="card bg-base-100 shadow-sm">
                    <figure class="p-5 bg-gray-300 h-[250px] md:h-[150px]">
                        <img
                            class=" w-[150px] md:w-[100px]"
                        src="${product.image}"
                        alt="Shoes" />
                    </figure>
                    <div class="card-body px-3 py-4">
                        <div class="flex items-center justify-between">
                            <div class="badge badge-soft badge-primary">${product.category}</div>
                            <div>
                                <p><i class="fa-solid fa-star text-yellow-500"></i>${product.rating.rate}(${product.rating.count})</p>
                            </div>
                        </div>
                        <h2 class="text-lg font-normal">${product.title.slice(0, 20)}...</h2>
                        <h2 class="text-2xl font-bold">$${product.price}</h2>
                        <p></p>
                        <div class=" flex items-center md:justify-between gap-1">
                            <button onclick="loadProductDetails(${product.id})" class="btn bg-gray-200 text-black"><i class="fa-regular fa-eye"></i>Details</button>
                            <button class="btn btn-primary text-white "><i class="fa-solid fa-cart-shopping"></i>Add</button>
                        </div>
                    </div>
            </div>
        `;

        allProductsContainer.appendChild(div);
    })
}
const displayTrendingProducts = (products) =>  {
    const trendingProductsContainer = document.getElementById('trending-product');
    console.log(trendingProductsContainer);
    

    products.slice(0, 3).forEach(product => {
        const div = document.createElement("div");
        div.innerHTML = `
            <div class="card bg-base-100 shadow-sm">
                    <figure class="p-5 bg-gray-300 h-[250px] md:h-[150px]">
                        <img
                            class=" w-[150px] md:w-[100px]"
                        src="${product.image}"
                        alt="Shoes" />
                    </figure>
                    <div class="card-body px-3 py-4">
                        <div class="flex items-center justify-between">
                            <div class="badge badge-soft badge-primary">${product.category}</div>
                            <div>
                                <p><i class="fa-solid fa-star text-yellow-500"></i>${product.rating.rate}(${product.rating.count})</p>
                            </div>
                        </div>
                        <h2 class="text-lg font-normal">${product.title.slice(0, 20)}...</h2>
                        <h2 class="text-2xl font-bold">$${product.price}</h2>
                        <p></p>
                        <div class="card-actions flex items-center md:justify-between">
                            <button class="btn bg-gray-200 text-black flex-1"><i class="fa-regular fa-eye"></i>Details</button>
                            <button class="btn btn-primary text-white flex-1 text-sm"><i class="fa-solid fa-cart-shopping"></i>Add</button>
                        </div>
                    </div>
            </div>
        `;

        trendingProductsContainer.appendChild(div);
    })
}


const loadProductDetails = productId => {
    const url = `https://fakestoreapi.com/products/${productId}`;
    fetch(url)
    .then(res => res.json())
    .then(data =>displayProductDetails(data))
    
}


const displayProductDetails = product => {
    const productDetails = document.getElementById("product-details");
    productDetails.innerHTML = `
        <h2 class="text-2xl font-bold">${product.title}</h2>
        <p>${product.description}</p>
        <h3 class="font-bold">$${product.price}</h3>
        <div>
            <p><i class="fa-solid fa-star text-yellow-500"></i>${product.rating.rate}(${product.rating.count})</p>
        </div>
        <button class="btn btn-primary text-white mt-5 w-full">Add To Cart</button>

    `

    document.getElementById("product-modal").showModal();

}

loadTrendingProducts();
loadAllProducts();
loadCategories();
