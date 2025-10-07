
// header area start
const header = document.getElementById("header");
if (header){
  fetch("./header.html")
  .then(res => res.text())
  .then(html => {
    header.innerHTML = html;
  })
}
// header area end
// footer area start
const footer = document.getElementById("footer");
if (footer){
  fetch("./footer.html")
  .then(res => res.text())
  .then(html => {
    footer.innerHTML = html;
  })
}
// footer area end




// চেক করো — shop.html এ আছো কিনা
const productList = document.getElementById("product-list");

// যদি shop page হয়
if (productList) {
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(products => {
      products.forEach(product => {
        const card = `
          <div class="col-sm-6 col-md-4 col-lg-4 mb-5">
            <div class="card h-100">
              <img class="card-img-top shop-card-img" style="height: 300px; object-fit: cover; object-position: center center" src="${product.image}" alt="${product.title}">
              <div class="card-body p-4">
                <div class="text-center">
                  <h5 class="fw-bolder">${product.title}</h5>
                  $${product.price.toFixed(2)}
                </div>
              </div>
              <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
                <div class="text-center">
                  <a href="singleProductPage.html?id=${product.id}" class="btn btn-outline-dark mt-auto">View Details</a>
                </div>
              </div>
            </div>
          </div>
        `;
        productList.innerHTML += card;
      });
    })
    .catch(err => console.error("Error loading products:", err));
}

// ---------------------------

// চেক করো — single.html এ আছো কিনা
const productDetail = document.getElementById("product-detail");

// যদি single page হয়
if (productDetail) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  fetch(`https://fakestoreapi.com/products/${id}`)
    .then(res => res.json())
    .then(product => {
      productDetail.innerHTML = `
        <div class="col-md-6">
          <img src="${product.image}" alt="${product.title}" class="img-fluid rounded">
        </div>
        <div class="col-md-6">
          <h2>${product.title}</h2>
          <p class="text-muted">${product.category}</p>
          <h4 class="text-success">$${product.price.toFixed(2)}</h4>
          <p>${product.description}</p>
          <button class="btn btn-dark mt-3">Add to Cart</button>
        </div>
      `;
    })
    .catch(err => console.error("Error loading product:", err));
}



