
const url = "data/plants.json"
let allplantes = [];
let plantToEdit = null; 

//----------dom
const plantContainer = document.getElementById("plants-container");
const plantName = document.getElementById("plant-name");
const plantScientific = document.getElementById("plant-scientific");
const plantCategory = document.getElementById("plant-category");
const plantExposure = document.getElementById("plant-exposure");
const plantWatering = document.getElementById("plant-watering");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");
const btnCancel = document.getElementById("cancel-edit")
const plantForm = document.getElementById("plant-form-element");
const allPlant =document.getElementById("total-plants");
const allPlantQuantity =document.getElementById("total-quantity");
const totalValuee =document.getElementById("total-value");


// const btnDelet = document.querySelectorAll(".btnDelet");
// const btnModif =document.querySelectorAll(".btnModif");


//-------------dashbordstate


function updateDashboard() {
    const plants = allplantes.plants;

    const totalReferences = plants.length;

    const totalStock = plants.reduce((total, plant) => {
        return total + (plant.quantity);
    }, 0);

    const totalValue = plants.reduce((total, plant) => {
        return total + ((plant.quantity) * (plant.price));
    }, 0);

    allPlant.textContent = totalReferences;
    allPlantQuantity.textContent = totalStock;
    totalValuee.textContent = totalValue + " DH";
}
//-------------------fetchdataplant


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

//------------------------CreatPlantCard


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
    btnDelet.className = "btnDelet"
    btnDelet.dataset.id = `${plant.id}`;
    // btnDelet.onclick  = deletPlan(plant.id)
    const btnModif = document.createElement("button");
    btnModif.textContent = "Modifier";
    btnModif.className = "btnModif"
    btnModif.dataset.id = `${plant.id}`;
    // btnModif .onclick = modifyPlant(plant.id)
    div3.append(btnDelet, btnModif);

    div1.append(img, div2, div3);

    return div1;
}

//-------------------------------------display


function displayPlantes(plants) {
    plantContainer.innerHTML = "";
    plants.forEach(p => {
        plantContainer.append(creatPlantCarte(p));
    });
    updateDashboard();
}

//-----------------------------------------AddfRomform


function addPlant() {

    const newPlant = {
        id: Date.now(),
        image: plantImage.value,
        name: plantName.value,
        category: plantCategory.value,
        exposition: plantExposure.value,
        quantity: Number(plantQuantity.value),
        price: Number(plantPrice.value),

    }
    allplantes.plants.push(newPlant)
    displayPlantes(allplantes.plants);
    plantForm.reset();
}


btnCancel.addEventListener("click", () => {
    plantForm.reset();
    plantToEdit = null;
});

//---------------------------------------------------Modifycard

function modifyPlant(id) {
    const plantToModify = allplantes.plants.find(p => p.id == id);

    plantToEdit = id;

    plantName.value = plantToModify.name;
    plantCategory.value = plantToModify.category;
    plantExposure.value = plantToModify.exposition;
    plantQuantity.value = plantToModify.quantity;
    plantPrice.value = plantToModify.price;
    plantImage.value = plantToModify.image;
}

function updatePlant() {
    const plant = allplantes.plants.find(p => p.id == plantToEdit);


    plant.name = plantName.value;
    plant.category = plantCategory.value;
    plant.exposition = plantExposure.value;
    plant.quantity = Number(plantQuantity.value);
    plant.price = Number(plantPrice.value);
    plant.image = plantImage.value;

    displayPlantes(allplantes.plants);

    plantForm.reset();
    plantToEdit = null;
}

plantContainer.addEventListener("click", (event) => {
    const btnModif = event.target.closest(".btnModif");

    if (btnModif) {
        const id = btnModif.dataset.id;
        modifyPlant(id);
    }
});

plantForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (plantToEdit !== null ) {
        updatePlant();
    } else {
        addPlant();
    }
});

//---------------------------------------------------------------Deletcard

function deletPlan(id) {
    allplantes.plants = allplantes.plants.filter(p => p.id !== id);
    console.log(allplantes.plants);
    displayPlantes(allplantes.plants);

}

plantContainer.addEventListener("click", (event) => {
    const btnDelet = event.target.closest(".btnDelet");
    if (btnDelet) {
        const id = btnDelet.dataset.id;
        // console.log(id);
        deletPlan(id);
    }
});


//-----------------------------------------------------------------------formvalidation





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