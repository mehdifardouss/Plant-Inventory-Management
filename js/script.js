
const url = "data/plants.json"
let allplantes = [];



const plantContainer = document.getElementById("plants-container");
// const meteoContainer = document.getElementById("weather-result");




function getDataPlants() {
    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Erreur dans la récupération des plantes");
            }
            return response.json();
        })
        .then(function (data) {
            allplantes = data
            displayPlantes(allplantes.plants)
            console.log(allplantes)
        })
        .catch(function (error) {
            console.log(error);
        });
}







function creatPlantCarte(plant) {
    const div1 = document.createElement("div");
    div1.className = "plant-card";
    div1.dataset.id = `${plant.id}`;

    const img = document.createElement("img");
    img.src = `${plant.image}`;
    img.alt = `${plant.name}`;

    const div2 = document.createElement("div");
    div2.className = "plant-info";

    const name = document.createElement("h3");
    name.textContent = `${plant.name}`;
    const category = document.createElement("p");
    category.textContent = `Catégorie : ${plant.category}`;
    const exposition = document.createElement("p");
    exposition.textContent = `Exposition : ${plant.exposition}`;
    const quantity = document.createElement("p");
    quantity.textContent = `Quantité : ${plant.quantity}`;
    const price = document.createElement("p");
    price.textContent = `Prix : ${plant.price} DH`;
  const stock = document.createElement("span");
if (plant.quantity <= 5) {
    stock.textContent = "Stock faible";
    stock.className = "critical";
} else {
    stock.textContent = "En stock";
}
    div2.append(name, category, exposition, quantity, price, stock);

    const div3 = document.createElement("div");
    div3.className = "plant-actions";

    const btnDelet = document.createElement("button");
    btnDelet.textContent = "Supprimer";
    const btnModif = document.createElement("button");
    btnModif.textContent = "Modifier";
    div3.append(btnDelet, btnModif);

    div1.append(img, div2, div3);

    return div1;
}


function displayPlantes(plant){
    plant.forEach(p => {
        plantContainer.append(creatPlantCarte(p))});
}




// function displayPlantes(plantes) {
//     plantContainer.innerHTML = ""
//     plantes.forEach((p) => {

//         plantContainer.innerHTML += `

// <div class="plant-card" id="${p.id}">


//     <img src="${p.image}" alt="Monstera">

//     <div class="plant-info">
//         <h3>${p.name}</h3>
//         <p>Catégorie : ${p.category}</p>
//         <p>Exposition : ${p.exposition}</p>
//         <p>Quantité :${p.quantity}</p>
//         <p>Prix :${p.price}</p>
//         <span class="plant-status">En stock</span>


//         <div class="plant-actions">
//             <button type="button">Modifier</button>
//             <button type="button">Supprimer</button>
//         </div>
//     </div>
// </div>`

//     })
// }

getDataPlants()