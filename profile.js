import supabase from './config.js'

let nameEl = document.getElementById('name')
let btn = document.getElementById('btn')

async function loadProfile() {
  const { data } = await supabase.auth.getUser()
  if (data.user) {
    nameEl.innerHTML = data.user.user_metadata.userName
  }
}

loadProfile()

btn?.addEventListener('click', async () => {
  await supabase.auth.signOut()
  window.location.href = 'login.html'
})
