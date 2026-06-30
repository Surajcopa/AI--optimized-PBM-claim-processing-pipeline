function login(){

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;


if(email=="" || password==""){

document.getElementById("loginMsg").innerHTML =
"⚠ Please enter login details";

document.getElementById("loginMsg").style.color="red";

}

else{

document.getElementById("loginMsg").innerHTML =
"✅ Login Successful";

document.getElementById("loginMsg").style.color="green";


// Save login data

localStorage.setItem("userEmail",email);

}

}





function submitClaim(){


let patient =
document.getElementById("patientId").value;


let medicine =
document.getElementById("medicine").value;


let pharmacy =
document.getElementById("pharmacy").value;


let amount =
document.getElementById("amount").value;


let date =
document.getElementById("date").value;



let email =
localStorage.getItem("userEmail");



if(patient=="" || medicine=="" || pharmacy=="" || amount=="" || date==""){


document.getElementById("claimMsg").innerHTML =
"⚠ Please fill all claim details";


document.getElementById("claimMsg").style.color="red";


}

else{


// Create claim object

let claim = {

email:email,

patient:patient,

medicine:medicine,

pharmacy:pharmacy,

amount:amount,

date:date,

status:"Approved"

};



// Get old claims

let claims =
JSON.parse(localStorage.getItem("claims")) || [];



// Add new claim

claims.push(claim);



// Save claims

localStorage.setItem(
"claims",
JSON.stringify(claims)
);





document.getElementById("claimMsg").innerHTML =
"✅ Claim Submitted Successfully";


document.getElementById("claimMsg").style.color="green";



// clear form

document.querySelectorAll("input")
.forEach(input=>input.value="");


}


}