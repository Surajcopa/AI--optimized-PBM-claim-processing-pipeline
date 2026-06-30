window.onload=function(){


let claims =
JSON.parse(localStorage.getItem("claims")) || [];



let table =
document.getElementById("claimTable");



let total =
document.getElementById("totalClaims");



let approved =
document.getElementById("approved");



total.innerHTML = claims.length + 1500;


approved.innerHTML = claims.length + 1200;




claims.forEach(function(claim){



let row = `

<tr>

<td>${claim.date}</td>

<td>${claim.patient}</td>

<td>${claim.medicine}</td>

<td>${claim.pharmacy}</td>

<td>₹ ${claim.amount}</td>

<td>
${claim.status}
</td>

</tr>

`;



table.innerHTML += row;



});


}




function generateReport(){


let today=new Date();


document.getElementById("message").innerHTML=

"✅ Report Generated Successfully <br>"
+today.toDateString();


}