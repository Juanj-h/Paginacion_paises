const URL = "https://restcountries.com/v3.1/all?fields=name,flags,capital,region";

let countries = [];
let page = 1;
let limit = 10;

const countriesContainer = document.getElementById("countries");
const paginationContainer = document.getElementById("pagination");
const pageInfo = document.getElementById("pageInfo");
const loader = document.getElementById("loader");
const limitSelect = document.getElementById("limit");

function showLoader(){
loader.classList.remove("hidden");
}

function hideLoader(){
loader.classList.add("hidden");
}

async function loadCountries(){

try{

showLoader();

const res = await fetch(URL);

if(!res.ok){
throw new Error("Error API");
}

countries = await res.json();

render();

}catch(error){

countriesContainer.innerHTML =
"<p>Error cargando países</p>";

console.error(error);

}finally{

hideLoader();

}

}

function totalPages(){
return Math.ceil(countries.length / limit);
}

function getPageData(){

const start = (page - 1) * limit;
const end = start + limit;

return countries.slice(start,end);

}

function renderCountries(){

const data = getPageData();

countriesContainer.innerHTML = data.map(c => `
<div class="card">
<img src="${c.flags.png}">
<h3>${c.name.common}</h3>
<p><b>Capital:</b> ${c.capital ? c.capital[0] : "N/A"}</p>
<p><b>Región:</b> ${c.region}</p>
</div>
`).join("");

}

function renderPagination(){

let html = "";

html += `<button onclick="firstPage()">First</button>`;
html += `<button onclick="prevPage()"><<</button>`;

for(let i=1;i<=totalPages();i++){

html += `
<button class="${i===page?"active":""}" onclick="goPage(${i})">
${i}
</button>
`;

}

html += `<button onclick="nextPage()">>></button>`;
html += `<button onclick="lastPage()">Last</button>`;

paginationContainer.innerHTML = html;

}

function updateInfo(){

pageInfo.textContent = `Página ${page} de ${totalPages()}`;

}

function render(){

showLoader(); // mostrar spinner

countriesContainer.innerHTML = ""; // limpiar países actuales

setTimeout(()=>{

renderCountries();
renderPagination();
updateInfo();

hideLoader(); // ocultar spinner

},400); // pequeño delay para que se vea el spinner

}

function nextPage(){

if(page < totalPages()){
page++;
render();
}

}

function prevPage(){

if(page > 1){
page--;
render();
}

}

function firstPage(){

page = 1;
render();

}

function lastPage(){

page = totalPages();
render();

}

function goPage(p){

page = p;
render();

}

limitSelect.addEventListener("change",(e)=>{

limit = Number(e.target.value);
page = 1;
render();

});

loadCountries();