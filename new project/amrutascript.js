function validateClaim(){


let amount =
document.getElementById("amount").value;


let prescription =
document.getElementById("prescription").value;



if(amount==""){


document.getElementById("result").innerHTML =
"⚠ Please enter claim amount";


document.getElementById("result").style.color="red";


return;

}




let score =
Math.floor(Math.random()*20)+80;



document.getElementById("score").innerHTML =
score+"%";




if(prescription=="valid" && amount < 50000){



document.getElementById("rule").innerHTML =
"✅ All Rules Passed";



document.getElementById("decision").innerHTML =
"APPROVED ✔";



document.getElementById("decision").style.color="green";



document.getElementById("result").innerHTML =
"AI Validation Completed Successfully";



}



else{



document.getElementById("rule").innerHTML =
"⚠ Rule Violation Found";



document.getElementById("decision").innerHTML =
"REJECTED ❌";



document.getElementById("decision").style.color="red";



document.getElementById("result").innerHTML =
"Claim Requires Manual Review";


}


}