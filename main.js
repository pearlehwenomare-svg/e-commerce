const productCont = document.querySelector(".products");
const singleProductCont = document.querySelector(".single-product")
const cartBtn = document.getElementById("cart-btn");
let count = 0

fetch("https://dummyjson.com/products")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    console.log(data);

   data.products.forEach(function (product) {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product-card");

    productDiv.innerHTML = `
    <img src="${product.thumbnail}" alt="${product.title}">
    <h3>${product.title}</h3> 
    <p>$${product.price}</p>
   `;

   productDiv.addEventListener("click", function () {
    productCont.style.display = "none";
    singleProductCont.style.display = "flex";

    singleProductCont.innerHTML = `
    <div>
     <button id ="back-btn">Back</button>
     <img src="${product.thumbnail}" alt="${product.title}">
     </div> 
     <div>
     <h1>${product.title}</h1>
     <p>Brand: ${product.brand}</p>
     <h2>N${product.price} (-${product.discountPercentage}%)</h2>
     <p>${product.description}</p>
     <p>Stock: ${product.stock}</p>
     <button id="add-btn">Add to Cart</button>
     </div>
     `;

     document.getElementById("back-btn").addEventListener("click", function () {
        singleProductCont.style.display = "none";
        productCont.style.display = "grid";
     });
   

   document.getElementById("add-btn").addEventListener("click", function () {
    count = count + 1;
    cartBtn.textContent = "Cart (" + count +")";
   });
  });

    productCont.appendChild(productDiv);
   });
  });


  