let allplantes = returneData();
let filteredplants = [];
let ville = [];
let meteo = [];
let villeCordonne = []
let plantToEdit = null;


//---localstorage
//-------voiredossier js/localstorage.js



//-------------------dom
//------voiredossier js/ DOMException.js



//-------------------fetchdataplant
//-voiredossier js /fetch.js



//-------------dashbordstate

function updateDashboard(array) {

    const plants = array;

    const totalReferences = plants.length;

    const totalstock = plants.reduce((total, plant) => {
        return total + plant.quantity; }, 0);

    const totalValue = plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);}, 0);

    allPlant.textContent = totalReferences;
    allPlantQuantity.textContent = totalstock;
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
    else {
        Swal.fire({
            title: "Succes !",
            text: "Plante ajoutee avec succes.",
            icon: "success"
        });
    }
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

// plantForm.addEventListener("submit", (event) => {
//     event.preventDefault();

//     if (plantToEdit !== null) {
//         updatePlant();
//     } else {
//         addPlant();
//     }
// });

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

//-------------------sort

function sortPlantes(array, condition) {
    const sortedPlants = array.sort(condition);
    displayPlantes(sortedPlants);
}

//-------------------------events
filterCategory.addEventListener("change", UpdateFilter);
searchPlant.addEventListener("input", UpdateFilter);
sortPlants.addEventListener("change", UpdateFilter);

//-------------------------afichage des ville dans select

function creatCitysInput(lesville) {
    lesville.forEach(vil => {
        const villeOption = document.createElement("option");
        villeOption.textContent = `${vil.ville}`;
        villeOption.value = `${vil.ville}`;
        villeOption.id = `${vil.id}`
        villeOption.className = "inputville"
        selectVille.append(villeOption);


    }
    );

}
function changeMeteoData() {
    const villeSelectione = VilleSelectione.value;
    VilleSelectione.value = ""
    Nameville.textContent = villeSelectione
    getDataCordonne(villeSelectione);
}

function afficherMeteo() {
    meteoTemperature.textContent = "---- " + meteo.current.temperature_2m + " °C";
    precipitations.lastChild.textContent = " " + meteo.current.precipitation + " mm";
    vitesseDuVent.lastChild.textContent = " " + meteo.current.wind_speed_10m + " km/h";
    changerIconeMeteo(meteo.current.weather_code);
}




function changerIconeMeteo(code) {

    let icon = "not-available";

    if (code === 0 || code === 1) {
        icon = "clear-day";
        conseille.textContent = "Arrosez vos plantes tôt le matin ou en fin de journée pour limiter l'évaporation."
    }

    else if (code === 2 || code === 3) {
        icon = "partly-cloudy-day";
        conseille.textContent = "Vérifiez l'humidité du sol avant d'arroser vos plantes."
    }

    else if (code >= 51 && code <= 67 || code >= 80 && code <= 82) {
        icon = "rain";
        conseille.textContent = "Réduisez l'arrosage et vérifiez que l'eau s'évacue correctement."
    }


    meteoIcon.src = `https://cdn.meteocons.com/3.0.0-next.10/svg/fill/${icon}.svg`;
}
searchForMeteo.addEventListener("click", changeMeteoData)

//-------------------------formvalidation 

const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,30}$/;
const scientificRegex = /^[A-Za-z\s-]{3,50}$/;
const quantityRegex = /^[1-9]\d*$/;
const priceRegex = /^(?!0$)\d+([,.]\d+)?$/;
const imageRegex = /^https?:\/\/.+/;

function validateInput(input, regex, errorElement, message) {
    const value = input.value.trim();

    if (!regex.test(value)) {
        errorElement.textContent = message;
        return false;
    }

    errorElement.textContent = "";
    return true;
}


function validateSelect(input, errorElement, message) {

    if (input.value === "") {
        errorElement.textContent = message;
        return false;
    }

    errorElement.textContent = "";
    return true;
}

plantForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameValid = validateInput(plantName, nameRegex, nomError, "Nom invalide");
    const scientificValid = validateInput(plantScientific, scientificRegex, nomSpecError, "Nom scientifique invalide");

    const categoryValid = validateSelect(plantCategory, categorieError, "Choisissez une catégorie");
    const exposureValid = validateSelect(plantExposure, expositionError, "Choisissez une exposition");
    const wateringValid = validateSelect(plantWatering, arrosageError, "Choisissez un arrosage");

    const quantityValid = validateInput(plantQuantity, quantityRegex, quantiteError, "Quantité invalide");
    const priceValid = validateInput(plantPrice, priceRegex, prixError, "Prix invalide");
    const imageValid = validateInput(plantImage, imageRegex, imgError, "Image invalide");

    if (!nameValid || !scientificValid || !categoryValid || !exposureValid || !wateringValid || !quantityValid || !priceValid || !imageValid) {
        return;
    }

    if (plantToEdit !== null) {
        updatePlant();
    } else {
        addPlant();
    }
});
getDataVille();
getDataPlants(); 