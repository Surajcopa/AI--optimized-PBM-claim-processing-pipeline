function checkRules(){


let category =
document.getElementById("category").value;


let amount =
Number(document.getElementById("amount").value);



let plan =
document.getElementById("plan").value;




if(amount==""){


document.getElementById("message").innerHTML =
"⚠ Enter claim amount";


document.getElementById("message").style.color="red";


return;

}





if(category=="covered"){



document.getElementById("eligibility").innerHTML =
"✅ Drug Eligible";



let coverage;



if(plan=="premium"){

coverage = amount * 0.90;

}

else{

coverage = amount * 0.70;

}




let copay =
amount - coverage;



document.getElementById("coverage").innerHTML =
"₹ "+coverage.toFixed(2);



document.getElementById("copay").innerHTML =
"₹ "+copay.toFixed(2);



document.getElementById("decision").innerHTML =
"CLAIM APPROVED ✔";


document.getElementById("decision").style.color="green";



document.getElementById("message").innerHTML =
"✅ Benefit Rules Passed Successfully";

document.getElementById("message").style.color="green";



}




else{



document.getElementById("eligibility").innerHTML =
"❌ Drug Not Covered";



document.getElementById("coverage").innerHTML =
"₹ 0";



document.getElementById("copay").innerHTML =
"Full Amount";



document.getElementById("decision").innerHTML =
"CLAIM REJECTED ❌";


document.getElementById("decision").style.color="red";



document.getElementById("message").innerHTML =
"⚠ Manual Review Required";


document.getElementById("message").style.color="red";


}



}