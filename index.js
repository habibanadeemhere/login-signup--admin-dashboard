// index.js
import supabase from './config.js'

const usernameEl = document.getElementById('username')
const logoutBtn = document.getElementById('logoutBtn')

async function checkUser() {
  const { data } = await supabase.auth.getUser()

  if (!data.user) {
    window.location.href = 'signup.html' 
    return
  }

  usernameEl.innerText = data.user.user_metadata.userName
}

checkUser()

logoutBtn.addEventListener('click', async () => {
  await supabase.auth.signOut()
  window.location.href = 'login.html'
})





let userProducts = document.getElementById('userProducts');

async function showProductsForUsers() {
  try {
    const { data: products, error } = await supabase
      .from('products')
      .select('*');

    if (error) {
      console.log(error);
      return;
    }

    products.forEach(product => {
      userProducts.innerHTML += `
        <div class="card m-2" style="width: 18rem; display:inline-block;">
          <img src="${product.imgUrl || 'https://via.placeholder.com/150'}" class="card-img-top" alt="${product.name}">
          <div class="card-body">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text">${product.category}</p>
            <p class="text-success fw-bold">$${product.price}</p>
            <button class="btn btn-primary" onclick="window.location.href='detailProd.html?id=${product.id}'">View Details</button>
          </div>
        </div>
      `;
    });

  } catch (err) {
    console.log(err);
  }
}

showProductsForUsers();
