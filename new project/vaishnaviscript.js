function processClaim(){


let claim =
document.getElementById("claimId").value;


let patient =
document.getElementById("patientId").value;


let amount =
document.getElementById("amount").value;



if(claim=="" || patient=="" || amount==""){


document.getElementById("message").innerHTML=
"⚠ Please fill all details";


return;

}



document.getElementById("message").innerHTML=
"Processing Started...";



setTimeout(()=>{


document.getElementById("validation").innerHTML=
"✅ Data Validation Completed";


},1000);



setTimeout(()=>{


document.getElementById("cleaning").innerHTML=
"✅ Data Cleaning Completed";


},2500);



setTimeout(()=>{


document.getElementById("storage").innerHTML=
"✅ Database Storage Completed";



document.getElementById("status").innerHTML=
"✅ Claim Processed Successfully";


document.getElementById("status").style.color="green";



document.getElementById("message").innerHTML=
"🎉 Processing Completed";


},4000);



}