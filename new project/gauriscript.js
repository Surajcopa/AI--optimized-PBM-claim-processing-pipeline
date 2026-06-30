function startProcessing(){


let claim =
document.getElementById("claimId").value;


let patient =
document.getElementById("patientId").value;



if(claim=="" || patient==""){


document.getElementById("status").innerHTML =
"⚠ Please enter claim details";


document.getElementById("status").style.color="red";


return;

}




document.getElementById("status").innerHTML =
"⏳ Processing Started...";



document.getElementById("validation").innerHTML =
"Checking Claim Data ⏳";





setTimeout(()=>{


document.getElementById("validation").innerHTML =
"✅ Data Validated";


document.getElementById("fraud").innerHTML =
"Scanning Fraud Risk ⏳";



},2000);







setTimeout(()=>{


document.getElementById("fraud").innerHTML =
"✅ No Fraud Detected";


document.getElementById("final").innerHTML =
"✅ Claim Approved";



document.getElementById("final").style.color="green";



document.getElementById("status").innerHTML =
"🎉 Processing Completed Successfully";



let queue =
Math.floor(Math.random()*20)+5;



document.getElementById("queue").innerHTML =
queue+" Claims Waiting";



},4000);



}