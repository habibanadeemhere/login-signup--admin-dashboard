import supabase from "../config.js";

async function checkRole(params) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    alert("create your account");
    return (window.location.href = "../login.html");
  }
  try {
    const { data: profile, error } = await supabase
      .from("users")
      .select("role")
      .eq("userId", user.id)
      .single();
    console.log(profile);

    if (profile.role != "admin") {
      alert("access denied");
      return (window.location.href = "../index.html");
    }
  } catch (err) {
    console.log(err);
  }
}

checkRole();

let colorsGroup = document.getElementById("colorsGroup");
let addColors = document.getElementById("addColors");
let _addProduct = document.getElementById('addProduct')
let pname = document.getElementById('pname')
let pprice = document.getElementById('pprice')
let pcategory = document.getElementById('pcategory')
let pdesc = document.getElementById('pdesc')
let pimage = document.getElementById('pimage')

addColors && addColors.addEventListener("click", () => {
  let div = document.createElement("div");
  div.innerHTML = ` <input type="color" name="" class="colorsInp" >
    <p  class="removeColor">X</p>

    `;
  colorsGroup.appendChild(div);

  div.querySelector(".removeColor").addEventListener("click", () => {
    div.remove();
  });
});
let imageUrl;

async function uploadFile(f) {

  // ✅ Check if a file is selected
  if (!f) {
    alert("Please select an image");
    return null;
  }

  try {
    // ✅ Create unique file name
    let fileName = Date.now() + "-" + f.name;

    // ✅ Upload file to "products" bucket
    const { data, error } = await supabase.storage
      .from("products")
      .upload(`products/${fileName}`, f, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.log("Upload error:", error.message);
      return null; // important to return null on error
    }

    // ✅ Get public URL
    const { data: urlData } = supabase.storage
      .from("products")
      .getPublicUrl(data.path);

    if (!urlData) {
      console.log("Error getting public URL");
      return null;
    }

    // ✅ Return the image URL
    return urlData.publicUrl;

  } catch (err) {
    console.log("Upload failed:", err);
    return null;
  }
}


async function addProduct(e) {
    e.preventDefault()
   let colorsArr = []
   let colorsInp = document.querySelectorAll('.colorsInp')
   console.log(colorsInp);
   colorsInp.forEach(color=>{
      console.log(color.value);
      colorsArr.push(color.value.trim())
      
   })
   console.log(colorsArr);
   
    console.log(pimage.files[0]);
    let uploadFunc = await uploadFile(pimage.files[0])
    try {
        const { error } = await supabase
  .from('products')
  .insert({
    name: pname.value, 
    category: pcategory.value,
    price:pprice.value,
    desc:pdesc.value,
    colors:colorsArr,
    imgUrl:uploadFunc
})
if(error){
    console.log(error);
    
}else{
  alert('added successfully');
    console.log('added successfully');
    
}
    } catch (error) {
        
    }
    
}

_addProduct && _addProduct.addEventListener('submit',addProduct)

// function add (a){
//     let adding = a +10
//     return adding
// }

// let retCh = add(20)
// console.log(retCh);

let allProd = document.getElementById('allProd')

async function showAllProduct(params) {
  try{
    const { data, error } = await supabase
  .from('products')
  .select('*')
  if(data){
data.forEach((product) => {

  const imgSrc = product.imgUrl || 'https://via.placeholder.com/150';

  allProd.innerHTML += `
    <div class="card" style="width: 18rem;">
      <img src="${imgSrc}" class="card-img-top" alt="...">
      <div class="card-body">
        <h5 class="card-title">${product.name}</h5>
        <p class="card-text">${product.category}</p>
        <button class="btn btn-primary" onclick="window.location.href='../DetailProd.html?id=${product.id}'">View Details</button>
      </div>
    </div>
  `
    
  })
    
  }else{
    console.log(error);
    
  }
  }catch(error){
    console.log(error);
    
  }
}


showAllProduct()