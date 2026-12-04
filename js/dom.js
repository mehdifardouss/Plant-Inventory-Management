//--------------dom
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

//--------------------DomVilleMeteo
const selectVille =document.getElementById("villes");
const Nameville = document.querySelector(".meteo-city")
const searchForMeteo =document.getElementById("weather-search")
const VilleSelectione = document.getElementById("ville-choix")
const meteoTemperature = document.querySelector(".meteo-temperature");
const vitesseDuVent = document.querySelector(".vitesse-du-vent");
const precipitations = document.querySelector(".precipitations");
const meteoIcon = document.querySelector(".meteo-icon");
const conseille = document.querySelector(".conseille")