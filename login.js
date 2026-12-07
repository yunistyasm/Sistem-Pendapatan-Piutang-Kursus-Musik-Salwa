const loginForm=document.getElementById("loginForm");
const loginError=document.getElementById("loginError");
const loginSubmit=document.getElementById("loginSubmit");
let activeLoginAttempt=0;

async function redirectAuthenticatedUser(){
  try{
    const {data,error}=await supabaseClient.auth.getSession();
    if(error)throw error;
    if(data.session)window.location.replace("index.html");
  }catch(error){
    loginError.textContent=`Sesi tidak dapat diperiksa: ${error.message||"periksa koneksi internet."}`;
  }
}

loginForm.addEventListener("submit",async event=>{
  event.preventDefault();
  const attempt=++activeLoginAttempt;
  loginError.textContent="";
  loginSubmit.disabled=true;
  loginSubmit.textContent="Memeriksa akun...";
  let timedOut=false;
  const timeoutId=setTimeout(()=>{
    if(attempt!==activeLoginAttempt)return;
    timedOut=true;
    loginError.textContent="Koneksi ke Supabase terlalu lama. Periksa internet atau status proyek Supabase, lalu coba lagi.";
    loginSubmit.disabled=false;
    loginSubmit.textContent="Masuk ke dashboard";
  },15000);
  try{
    const {error}=await supabaseClient.auth.signInWithPassword({
      email:document.getElementById("loginEmail").value.trim(),
      password:document.getElementById("loginPassword").value
    });
    if(error){
      if(attempt===activeLoginAttempt){
        loginError.textContent=error.message;
        loginSubmit.disabled=false;
        loginSubmit.textContent="Masuk ke dashboard";
      }
      return;
    }
    window.location.replace("index.html");
  }catch(error){
    if(attempt===activeLoginAttempt){
      loginError.textContent=timedOut?"Koneksi ke Supabase terlalu lama. Periksa internet atau status proyek Supabase, lalu coba lagi.":`Tidak dapat masuk: ${error.message||"periksa koneksi internet."}`;
      loginSubmit.disabled=false;
      loginSubmit.textContent="Masuk ke dashboard";
    }
  }finally{
    clearTimeout(timeoutId);
  }
});

redirectAuthenticatedUser();
