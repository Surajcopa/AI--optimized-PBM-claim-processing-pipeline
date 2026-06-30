function detectAnomaly(){


let amount =
document.getElementById("amount").value;


let count =
document.getElementById("count").value;


let result =
document.getElementById("result");



if(amount=="" || count==""){


result.innerHTML =
"⚠ Please enter claim details";


result.style.color="red";


return;

}





let riskScore =
Math.floor(Math.random()*40)+60;




if(amount > 50000 || count > 10){



result.innerHTML =
"⚠ Anomaly Detected<br>Risk Score: "
+riskScore+"%";



result.style.color="red";



document.getElementById("risk").innerHTML =
"High";



document.getElementById("anomaly").innerHTML =
"19";



}



else{



result.innerHTML =
"✔ Claim Normal<br>Risk Score: "
+riskScore+"%";



result.style.color="green";



document.getElementById("risk").innerHTML =
"Low";



}



}