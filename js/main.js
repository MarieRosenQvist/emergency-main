
    {document.querySelector("#dialog1").classList.add("fadeIn");
    document.querySelector("#dialog1").showModal();
}

function closeModal(){
   document.querySelector("#dialog1").close(); 
}
const html = document.querySelector("html");
const btn = document.querySelector(#toggle);

function toggleTheme(){
    html.classList.toggle("dark");
}

btn.addEventListener("click", toggleTheme);