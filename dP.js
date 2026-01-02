import supabase from "./config.js";

let searchP = new URLSearchParams(window.location.search);
let prodId = searchP.get('id');
let myProduct = document.getElementById('myProduct');

let selectedColor = null; // To store the clicked color

async function OneProd() {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', prodId);

    if (data) {
      data.forEach(element => {
        myProduct.innerHTML += `
          <div class="row">
            <!-- Product Image Section -->
            <div class="col-lg-6">
              <div class="card p-3 shadow-sm">
                <img src="${element.imgUrl}" class="img-fluid rounded" alt="Product Image" />
              </div>
            </div>

            <div class="col-lg-6 mt-4 mt-lg-0">
              <div class="product-details">
                <h1 class="display-5">${element.name}</h1>
                <p class="text-muted">${element.category}</p>
                <p class="fs-3 fw-bold text-success">${element.price}</p>

                <div class="d-flex gap-2 mt-3" id="colorContainer-${element.id}">
                  ${element.colors.map(color => {
                    return `<div class="colorDiv" style="background-color:${color}; cursor:pointer;"></div>`;
                  }).join('')}
                </div>

                <div class="d-grid gap-2 mt-4">
                  <button class="btn btn-primary btn-lg" id="addToCartBtn-${element.id}">
                    Add to Cart
                  </button>
                  <button class="btn btn-outline-success btn-lg" type="button">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        `;

        // Add click event for color selection
        const colorDivs = document.querySelectorAll(`#colorContainer-${element.id} .colorDiv`);
        colorDivs.forEach(div => {
          div.addEventListener('click', () => {
            // Remove border from all colors
            colorDivs.forEach(d => d.style.border = '2px solid transparent');
            console.log(div);
            
            // Add border to selected color
            div.style.border = '2px solid black';
            selectedColor = div.style.backgroundColor;
            console.log(selectedColor);
            
          });
        });

        // Add click event for Add to Cart button
        document.getElementById(`addToCartBtn-${element.id}`).addEventListener('click', () => {
          addToCart(element);
        });
      });
    }
  } catch (err) {
    console.log(err);
  }
}

OneProd();

function addToCart(product) {
  if (!selectedColor) {
    alert('Please select a color!');
    return;
  }

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let existPro = cart.find(item => item.id === product.id && item.color === selectedColor);

  if (existPro) {
    existPro.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      imgUrl: product.imgUrl,
      price: product.price,
      quantity: 1,
      color: selectedColor,
      desc: product.desc
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`Added ${product.name} with color ${selectedColor} to cart`);
}



