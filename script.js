function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user==="admin" && pass==="1234"){
localStorage.setItem("login","true");
window.location="dashboard.html";
}else{
alert("Wrong Login");
}

}

function logout(){
localStorage.removeItem("login");
window.location="login.html";
}

const expenseCategory={
Food:["Company","Home","My"],
Fuel:["Cab","Wheel","Bike"],
Shopping:["GF","My"]
};

const category=document.getElementById("category");

if(category){

document.getElementById("type").addEventListener("change",()=>{

category.innerHTML="";

if(document.getElementById("type").value==="income"){

category.innerHTML=`
<option>Salary</option>
<option>Business Income</option>
<option>Extra Income</option>
`;

}else{

category.innerHTML=`
<option>Food</option>
<option>Fuel</option>
<option>Bill</option>
<option>Shopping</option>
`;

}

});

}

function showSubCategory(){

let cat=document.getElementById("category").value;

let sub=document.getElementById("subcategory");

if(expenseCategory[cat]){

sub.style.display="block";

sub.innerHTML="";

expenseCategory[cat].forEach(item=>{

sub.innerHTML+=`<option>${item}</option>`;

});

}else{

sub.style.display="none";

}

}

let records=JSON.parse(localStorage.getItem("records"))||[];

function addTransaction(){

let type=document.getElementById("type").value;
let category=document.getElementById("category").value;
let sub=document.getElementById("subcategory").value;
let amount=document.getElementById("amount").value;
let date=document.getElementById("date").value;

records.push({
type,
category,
sub,
amount,
date
});

localStorage.setItem("records",
JSON.stringify(records));

loadData();

}

function loadData(){

let tbody=document.getElementById("tbody");

if(!tbody) return;

tbody.innerHTML="";

let income=0;
let expense=0;

records.forEach(item=>{

tbody.innerHTML+=`
<tr>
<td>${item.date}</td>
<td>${item.type}</td>
<td>${item.category}</td>
<td>${item.sub}</td>
<td>${item.amount}</td>
</tr>
`;

if(item.type==="income"){
income+=Number(item.amount);
}else{
expense+=Number(item.amount);
}

});

document.getElementById("totalIncome").innerText=income;
document.getElementById("totalExpense").innerText=expense;
document.getElementById("balance").innerText=income-expense;

createChart(income,expense);

}

function createChart(income,expense){

let ctx=document.getElementById("financeChart");

if(!ctx) return;

new Chart(ctx,{
type:"bar",
data:{
labels:["Income","Expense"],
datasets:[{
data:[income,expense]
}]
}
});

}

loadData();