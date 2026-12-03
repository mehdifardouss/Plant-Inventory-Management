
const url = "data/plants.json"
let allplantes = returneData();
let filteredplants =[];
let plantToEdit = null; 

//---localstorage
function saveData(){
localStorage.setItem("plants" , JSON.stringify(allplantes))
}
function returneData(){
const lesPlantes = localStorage.getItem("plants")
return JSON.parse(lesPlantes) ||{plants:[] };
}
//-------------------dom
const plantContainer = document.getElementById("plants-container");


//----------------------domform
const plantName = document.getElementById("plant-name");
const plantScientific = document.getElementById("plant-scientific");
const plantCategory = document.getElementById("plant-category");
const plantExposure = document.getElementById("plant-exposure");
const plantWatering = document.getElementById("plant-watering");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");

//-------------------------domformbtns
const plantForm = document.getElementById("plant-form-element");
const btnCancel = document.getElementById("cancel-edit")
const btnEdit = document.getElementById("edit")
const btnAjouterPlant = document.getElementById("submit-plant");

//---------------------------------Domdashbordstat
const allPlant =document.getElementById("total-plants");
const allPlantQuantity =document.getElementById("total-quantity");
const totalValuee =document.getElementById("total-value");

//-------------------------------------------------domError
const nomError = document.getElementById("nomerror");
const nomSpecError = document.getElementById("nomspecerror");
const categorieError = document.getElementById("categorieerror");
const expositionError = document.getElementById("expositionerror");
const arrosageError = document.getElementById("arrosageerror");
const quantiteError = document.getElementById("quantiteeror");
const prixError = document.getElementById("prixerror");
const imgError = document.getElementById("imgerror");

//---------------------- DOMsearchetfilter

const searchPlant = document.getElementById("search-plant");
const filterCategory = document.getElementById("filter-category");
const sortPlants = document.getElementById("sort-plants");

// const btnDelet = document.querySelectorAll(".btnDelet");
// const btnModif =document.querySelectorAll(".btnModif");



//-------------------fetchdataplant


function getDataPlants() {
     const savedPlants = localStorage.getItem("plants");

    if (savedPlants) {
        allplantes = JSON.parse(savedPlants);
        displayPlantes(allplantes.plants);}
        else{
              fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Erreur dans la récupération des plantes");
            }
            return response.json();
        })
        .then(function (data) {
            allplantes = data
             saveData();
            displayPlantes(allplantes.plants)
            console.log(allplantes)
        })
        .catch(function (error) {
            console.log(error);
        });
        }
  
}

//-------------dashbordstate


function updateDashboard(array) {
    const plants = array;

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
     const scientificName = document.createElement("p");
    scientificName.textContent = `Nom sientifique : ${plant.scientificName}`;
    const category = document.createElement("p");
    category.textContent = `Catégorie : ${plant.category}`;
    const exposition = document.createElement("p");
    exposition.textContent = `Exposition : ${plant.exposition}`;
    const Arrosage = document.createElement("p");
    Arrosage.textContent = `Arrosage : ${plant.watering}`;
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
         stock.className = "in-stock";
    }
    div2.append(name,scientificName , category, exposition,Arrosage, quantity, price, stock);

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
    btnModif.href ="#plant-form"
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
    updateDashboard(allplantes.plants);
}

//-----------------------------------------AddfRomform


function addPlant() {

    const newPlant = {
        id: Date.now(),
        image: plantImage.value,
        name: plantName.value,
        scientificName:plantScientific.value,
        category: plantCategory.value,
        exposition: plantExposure.value,
        watering:plantWatering.value,
        quantity: Number(plantQuantity.value),
        price: Number(plantPrice.value),

    }
   
    allplantes.plants.push(newPlant)
     saveData();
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
    plantScientific.value=plantToModify.scientificName;
    plantCategory.value = plantToModify.category;
    plantExposure.value = plantToModify.exposition;
    plantWatering.value = plantToModify.watering;
    plantQuantity.value = plantToModify.quantity;
    plantPrice.value = plantToModify.price;
    plantImage.value = plantToModify.image;
    document.getElementById("plant-form-element").scrollIntoView();
}

function updatePlant() {
    const plant = allplantes.plants.find(p => p.id == plantToEdit);

    plant.id =plant.id
    plant.name = plantName.value;
    plant.scientificName =plantScientific.value;
    plant.category = plantCategory.value;
    plant.exposition = plantExposure.value;
    plant.watering = plantWatering.value;
    plant.quantity = Number(plantQuantity.value);
    plant.price = Number(plantPrice.value);
    plant.image = plantImage.value;
saveData();
    displayPlantes(allplantes.plants);

    plantForm.reset();
    plantToEdit = null;
          btnAjouterPlant.textContent= "Ajouter une plante";
}

plantContainer.addEventListener("click", (event) => {
    const btnModif = event.target.closest(".btnModif");
    if (btnModif) {
        const id = Number(btnModif.dataset.id);
        modifyPlant(id);
        btnAjouterPlant.textContent= "modifier";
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

    saveData();

    if (searchPlant.value.trim() !== "") {
        searchPlante();
    } else if (filterCategory.value !== "all") {
        FiltByCategorie();
    } else {
        displayPlantes(allplantes.plants);
    }
}

plantContainer.addEventListener("click", (event) => {
    const btnDelet = event.target.closest(".btnDelet");
    if (btnDelet) {
        const id =  Number(btnDelet.dataset.id);
        // console.log(id);
        deletPlan(id);
    }
   
});
//---------------------------------------------------------------------------filter&sort&search

// //-------------------filter

function FiltByCategorie() {
  
    if (filterCategory.value !== "all") 
        {filteredplants = allplantes.plants.filter(b => b.category === filterCategory.value.trim());}
    else
        {filteredplants = allplantes.plants;}

    plantContainer.innerHTML = "";

    if (filteredplants.length === 0)

        { plantContainer.textContent = "Aucun plante trouvé.";}

    else {
        displayPlantes(filteredplants)
        updateDashboard(filteredplants)
    }
    
}

filterCategory.addEventListener("change", FiltByCategorie);


//---------------------------------------sort
function sortPlantes( array , condition) {
array.sort(condition)
displayPlantes(array)

}

sortPlants.addEventListener("change", () => {

    if (sortPlants.value === "all") {
        displayPlantes(allplantes.plants);
    }
    else if (sortPlants.value === "name-asc") {
        sortPlantes(allplantes.plants,);
    }
    else if (sortPlants.value === "name-desc") {
        sortPlantes(allplantes.plants, );
    }
    else if (sortPlants.value === "price-asc") {
        sortPlantes(allplantes.plants, );
    }
    else if (sortPlants.value === "price-desc") {
        sortPlantes(allplantes.plants, );
    }
    else if (sortPlants.value === "quantity-asc") {
        sortPlantes(allplantes.plants, );
    }
    else if (sortPlants.value === "quantity-desc") {
        sortPlantes(allplantes.plants, );
    }
     
});


//--------------------------------------------------------search


function searchPlante(){
    const SearchedPlant = searchPlant.value.toLowerCase().trim()
let plantSerached = allplantes.plants.filter( p => p.name.toLowerCase().includes(SearchedPlant))
displayPlantes(plantSerached)
}
searchPlant.addEventListener("input", searchPlante);



//------------------------------------------------------------------------------------formvalidation

// const nomRegex = /^[a-zA-Z ]+$/;
// const nomSpecRegex = /^[a-zA-Z ]+$/;
// const quantiteRegex = /^[0-9]+$/;
// const prixRegex = /^[0-9]+(\.[0-9]+)?$/;
// const imgRegex = /^https?:\/\/.+$/;
// plantCategory.value !== ""
// plantExposure.value !== ""
// plantWatering.value !== ""



getDataPlants()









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
