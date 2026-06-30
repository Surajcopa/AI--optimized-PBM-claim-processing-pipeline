console.log("AI PBM Dashboard Loaded");


let menu=document.querySelectorAll(".sidebar li");


menu.forEach(item=>{

item.onclick=function(){

menu.forEach(x=>x.classList.remove("active"));

this.classList.add("active");

}

});