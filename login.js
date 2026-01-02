// login.js
import supabase from './config.js'

const email = document.getElementById('exampleInputEmail')
const password = document.getElementById('exampleInputPassword')
const loginForm = document.getElementById('loginForm')

async function login(e) {
  e.preventDefault()

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value
  })

  if (error) {
    alert(error.message)
    return
  }

  window.location.href = 'index.html' 
}

loginForm.addEventListener('submit', login)
