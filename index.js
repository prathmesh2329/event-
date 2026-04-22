const input = document.getElementById("input")
const box = document.getElementById("box")
const selectbox = document.getElementById("selectbox")
selectbox.addEventListener("click",() =>{
    box.style.bordercolor = selectbox.value;
})
box.addEventListener("mouseover",() =>{
    box.style.backgroundColor = "yellow";
})
box.addEventListener("mouseleave",() =>{
    box.style.backgroundColor = "white";
})
input.addEventListener("input", ()=>{
    box.textContent = input.value;
})
