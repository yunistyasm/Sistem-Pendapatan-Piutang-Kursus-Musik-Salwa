const loginForm=document.getElementById("loginForm");
const loginError=document.getElementById("loginError");
const loginSubmit=document.getElementById("loginSubmit");

async function redirectAuthenticatedUser(){
  const {data,error}=await supabaseClient.auth.getSession();
  if(error){loginError.textContent=error.message;return}
  if(data.session)window.location.replace("index.html");
}

loginForm.addEventListener("submit",async event=>{
  event.preventDefault();
  loginError.textContent="";
  loginSubmit.disabled=true;
  loginSubmit.textContent="Memeriksa akun...";
  const {error}=await supabaseClient.auth.signInWithPassword({
    email:document.getElementById("loginEmail").value.trim(),
    password:document.getElementById("loginPassword").value
  });
  if(error){
    loginError.textContent=error.message;
    loginSubmit.disabled=false;
    loginSubmit.textContent="Masuk ke dashboard";
    return;
  }
  window.location.replace("index.html");
});

redirectAuthenticatedUser();