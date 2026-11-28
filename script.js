const boutonTheme=document.getElementById("themeT");
const sauvegardeTheme=localStorage.getItem("theme");
if(sauvegardeTheme==="dark"){
        document.documentElement.setAttribute("data-theme","dark");
        boutonTheme.textContent="Thème clair";
}
boutonTheme.addEventListener("click",function(){
    const themeActuel=document.documentElement.getAttribute("data-theme");
    if(themeActuel==="dark"){
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem("theme","light");
        boutonTheme.textContent="Thème sombre";
    }
    else{
        document.documentElement.setAttribute("data-theme","dark");
        localStorage.setItem("theme","dark");
        boutonTheme.textContent="Thème clair";
    }
});