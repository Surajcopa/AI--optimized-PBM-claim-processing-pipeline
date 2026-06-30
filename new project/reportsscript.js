function generateReport(){


let msg =
document.getElementById("msg");


msg.innerHTML =
"Generating AI PBM Report...";

msg.style.color="blue";



setTimeout(()=>{


msg.innerHTML =
"✅ Report Generated Successfully";


msg.style.color="green";



},2000);



}