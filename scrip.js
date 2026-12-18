const mean = document.getElementById("menus");

const Dom = document.getElementById("Dom");
Dom.addEventListener("click", ()=>{
    mean.classList.add("active");
});

mean.querySelectorAll("a").forEach(link =>
    {
    link.addEventListener("click", ()=> {
        mean.classList.remove("active");
    });
});