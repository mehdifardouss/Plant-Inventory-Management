
const url = "data/plants.json"
let allplantes = returneData();
let filteredplants = [];
let plantToEdit = null;

//---localstorage
function saveData() {
    localStorage.setItem("plants", JSON.stringify(allplantes))
}

function returneData() {
    const lesPlantes = localStorage.getItem("plants")
    return JSON.parse(lesPlantes) || { plants: [] };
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
const allPlant = document.getElementById("total-plants");
const allPlantQuantity = document.getElementById("total-quantity");
const totalValuee = document.getElementById("total-value");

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

//-------------------fetchdataplant

function getDataPlants() {
    const savedPlants = localStorage.getItem("plants");

    if (savedPlants) {
        allplantes = JSON.parse(savedPlants);
        displayPlantes(allplantes.plants);
    }
    else {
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
    Swal.fire({
         title: "Oups ! Une erreur est survenue",
        text: "Impossible de récupérer les plantes. réessayez.",
        icon: "error",
        background: "#121419",
        color: "#075f29",
        confirmButtonText: "Réessayer",
        confirmButtonColor: "#084b11",
    });

    console.log(error);
});;
    }
}

//-------------dashbordstate

function updateDashboard(array) {
    const plants = array;

    const totalReferences = plants.length;

    const totalStock = plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);

    const totalValue = plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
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

    div2.append(name, scientificName, category, exposition, Arrosage, quantity, price, stock);

    const div3 = document.createElement("div");
    div3.className = "plant-actions";

    const btnDelet = document.createElement("button");
    btnDelet.type = "button";
    btnDelet.textContent = "Supprimer";
    btnDelet.className = "btnDelet";
    btnDelet.dataset.id = `${plant.id}`;

    const btnModif = document.createElement("button");
    btnModif.type = "button";
    btnModif.textContent = "Modifier";
    btnModif.className = "btnModif";
    btnModif.dataset.id = `${plant.id}`;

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

    updateDashboard(plants);
}

//-----------------------------------------AddfRomform

function addPlant() {
    const newPlant = {
        id: Date.now(),
        image: plantImage.value,
        name: plantName.value,
        scientificName: plantScientific.value,
        category: plantCategory.value,
        exposition: plantExposure.value,
        watering: plantWatering.value,
        quantity: Number(plantQuantity.value),
        price: Number(plantPrice.value),
    }
if (newPlant.quantity <= 5) {
    Swal.fire({
        title: "Stock faible !",
        text: `Tu ajoute ${newPlant.quantity} unite le stock sera faible.`,
        icon: "warning"
    });

}
else{Swal.fire({
    title: "Succes !",
    text: "Plante ajoutee avec succes.",
    icon: "success"
});}
    allplantes.plants.push(newPlant);
    saveData();

    plantForm.reset();
    UpdateFilter();
}

btnCancel.addEventListener("click", () => {
    plantForm.reset();
    plantToEdit = null;
    btnAjouterPlant.textContent = "Ajouter une plante";
});

//---------------------------------------------------Modifycard

function modifyPlant(id) {
    const plantToModify = allplantes.plants.find(p => p.id == id);

    if (!plantToModify) return;

    plantToEdit = id;

    plantName.value = plantToModify.name;
    plantScientific.value = plantToModify.scientificName;
    plantCategory.value = plantToModify.category;
    plantExposure.value = plantToModify.exposition;
    plantWatering.value = plantToModify.watering;
    plantQuantity.value = plantToModify.quantity;
    plantPrice.value = plantToModify.price;
    plantImage.value = plantToModify.image;

    document.getElementById("plant-form-element").scrollIntoView();
    btnAjouterPlant.textContent = "Modifier";
}

function updatePlant() {
    const plant = allplantes.plants.find(p => p.id == plantToEdit);

    if (!plant) return;

    plant.name = plantName.value;
    plant.scientificName = plantScientific.value;
    plant.category = plantCategory.value;
    plant.exposition = plantExposure.value;
    plant.watering = plantWatering.value;
    plant.quantity = Number(plantQuantity.value);
    plant.price = Number(plantPrice.value);
    plant.image = plantImage.value;

    saveData();

    plantForm.reset();
    plantToEdit = null;
    btnAjouterPlant.textContent = "Ajouter une plante";

    UpdateFilter();
    Swal.fire({
    title: "Succès !",
    text: "Plante modifie avec succes.",
    icon: "success"
});
}

plantContainer.addEventListener("click", (event) => {
    const btnModif = event.target.closest(".btnModif");

    if (btnModif) {
        modifyPlant(btnModif.dataset.id);
    }
});

plantForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (plantToEdit !== null) {
        updatePlant();
    } else {
        addPlant();
    }
});

//---------------------------------------------------------------Deletcard

function deletPlan(id) {
    allplantes.plants = allplantes.plants.filter(p => p.id != id);

    saveData();
    UpdateFilter();
    Swal.fire({
    title: "Succès !",
    text: "Plante supprime avec succes.",
    icon: "success"
});
}

plantContainer.addEventListener("click", (event) => {
    const btnDelet = event.target.closest(".btnDelet");

    if (btnDelet) {
        deletPlan(btnDelet.dataset.id);
    }
});

//---------------------------------------------------------------------------filter&sort&search

function UpdateFilter() {
    filteredplants = allplantes.plants;

    const SearchedPlant = searchPlant.value.toLowerCase().trim();

    if (SearchedPlant !== "") {
        filteredplants = filteredplants.filter(p =>
            p.name.toLowerCase().includes(SearchedPlant)
        );
    }

    if (filterCategory.value !== "all") {
        filteredplants = filteredplants.filter(p =>
            p.category === filterCategory.value.trim()
        );
    }

    if (filteredplants.length === 0) {
        plantContainer.textContent = "Aucune plante trouvée";
        updateDashboard(filteredplants);
        return;
    }

    if (sortPlants.value === "name-asc") {
        sortPlantes(filteredplants, (a, b) => a.name.localeCompare(b.name));
    }
    else if (sortPlants.value === "name-desc") {
        sortPlantes(filteredplants, (a, b) => b.name.localeCompare(a.name));
    }
    else if (sortPlants.value === "price-asc") {
        sortPlantes(filteredplants, (a, b) => a.price - b.price);
    }
    else if (sortPlants.value === "price-desc") {
        sortPlantes(filteredplants, (a, b) => b.price - a.price);
    }
    else if (sortPlants.value === "quantity-asc") {
        sortPlantes(filteredplants, (a, b) => a.quantity - b.quantity);
    }
    else if (sortPlants.value === "quantity-desc") {
        sortPlantes(filteredplants, (a, b) => b.quantity - a.quantity);
    }
    else {
        displayPlantes(filteredplants);
    }
}

//-------------------SORT

function sortPlantes(array, condition) {
    const sortedPlants = array.sort(condition);
    displayPlantes(sortedPlants);
}

//-------------------------EVENTS

filterCategory.addEventListener("change", UpdateFilter);
searchPlant.addEventListener("input", UpdateFilter);
sortPlants.addEventListener("change", UpdateFilter);

getDataPlants();
