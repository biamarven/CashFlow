let usuario = localStorage.getItem("usuario")

if(!usuario){
window.location="login.html"
}

let grafico;
let graficoCategorias;

async function carregar(){

let res = await fetch("api/listar.php?usuario="+usuario);
let dados = await res.json();

let lista = document.getElementById("lista");
lista.innerHTML="";

let saldo=0;
let entradas=0;
let saidas=0;
let categorias = {};

dados.forEach(t => {

    let valor = parseFloat(t.valor)

if(t.tipo=="entrada"){
saldo+=valor
entradas+=valor
}else{
saldo-=valor
saidas+=valor
}

if(!categorias[t.categoria]){
categorias[t.categoria] = 0
}

categorias[t.categoria] += valor

let cor = t.tipo == "entrada" ? "green" : "red";

lista.innerHTML += `
<li>
<span style="color:${cor}">
${t.tipo} - R$${t.valor} - ${t.categoria}
</span>
<button onclick="deletar(${t.id})">X</button>
</li>
`

})

document.getElementById("saldo").innerText =
saldo.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})

criarGrafico(entradas, saidas)
criarGraficoCategorias(categorias)

}
function criarGrafico(entradas, saidas){

let ctx = document.getElementById("grafico").getContext("2d")

if(grafico){
grafico.destroy()
}

grafico = new Chart(ctx,{
type:"pie",
data:{
labels:["Entradas","Saídas"],
datasets:[{
data:[entradas, saidas]
}]
}
})

}

function criarGraficoCategorias(categorias){

let ctx = document.getElementById("graficoCategorias").getContext("2d")

if(graficoCategorias){
graficoCategorias.destroy()
}

graficoCategorias = new Chart(ctx,{
type:"pie",
data:{
labels:Object.keys(categorias),
datasets:[{
data:Object.values(categorias)
}]
}
})

}

async function criar(){

let tipoInput = document.getElementById("tipo")
let valorInput = document.getElementById("valor")
let categoriaInput = document.getElementById("categoria")
let descricaoInput = document.getElementById("descricao")

let tipo = tipoInput.value
let valor = valorInput.value
let categoria = categoriaInput.value
let descricao = descricaoInput.value

await fetch(`api/criar.php?tipo=${tipo}&valor=${valor}&categoria=${categoria}&descricao=${descricao}&usuario=${usuario}`)

tipoInput.value = ""
valorInput.value = ""
categoriaInput.value = ""
descricaoInput.value = ""

fecharModal()

carregar()

}

async function deletar(id){

await fetch("api/deletar.php?id="+id)

carregar()

}

async function filtrar(){

let data = document.getElementById("filtroData").value

let res = await fetch("api/listar.php?usuario="+usuario)
let dados = await res.json()

let lista = document.getElementById("lista")
lista.innerHTML=""

dados.forEach(t => {

if(t.data == data){

lista.innerHTML += `
<li>
${t.tipo} - R$${t.valor} - ${t.categoria}
<button onclick="deletar(${t.id})">X</button>
</li>
`

}
})
} 

function logout(){

localStorage.removeItem("usuario")

window.location="login.html"

}

async function carregarUsuario(){

let res = await fetch("api/usuario.php?id="+usuario)
let dados = await res.json()
document.getElementById("nomeUsuario").innerText = "👤 " + dados.nome

}

window.onload = function(){
carregar()
carregarUsuario()
}

function abrirModal(){
document.getElementById("modal").style.display="flex"
}

function fecharModal(){
document.getElementById("modal").style.display="none"
}