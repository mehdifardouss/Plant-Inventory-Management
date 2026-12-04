const villeUrl = "data/ville.json"
const url = "data/plants.json"
// const meteoApi =
 const urlAltitudeEtLangetudeVille = `https://geocoding-api.open-meteo.com/v1`;
console.log("hello");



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


function FetchMeteo() {
    fetch(villeUrl)
        .then(response => {
            if (!response.ok) { throw new Error("Erreur dans la recuperation des ville"); }

            return response.json()
        })
        .then(data => {
            ville = data
            console.log(ville)
            creatCitysInput(ville);
            creatCitysInput(ville)
        })
        .catch(function (error) {
            Swal.fire({
                title: "Oups ! Une erreur est survenue",
                text: "Impossible de récupérer les ville. réessayez.",
                icon: "error",
                background: "#121419",
                color: "#075f29",
                confirmButtonText: "Réessayer",
                confirmButtonColor: "#084b11",

            });
        });
};

function getMeteoData() {

    fetch(meteoApi)
        .then(response => {
            if (!response.ok) { throw new Error(" un probleme est survenue lors de fetch de meteo "); }
            return response.json()
        })

        .then(data => {
            data = meteo;
            console.log(meteo)
        })
        .catch(error => {
             Swal.fire({
                    title: "Oups ! Une erreur est survenue",
                    text: "Impossible de récupérer les plantes. réessayez.",
                    icon: "error",
                    background: "#121419",
                    color: "#075f29",
                    confirmButtonText: "Réessayer",
                    confirmButtonColor: "#084b11",
                });

        })
}

 function getCityCoordinates(city) {

     fetch(`${urlAltitudeEtLangetudeVille}/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`)
     .then( response => { 
        if(!response.ok)
    { throw new Error (" une ereure est survenu lors de fetch de cordone de ville")};
        return response.json()})

        .then( data => {
           villeCordonne = data ;
          console.log("data est ", villeCordonne);
        
        })
        .catch(error => {
            Swal.fire({
                    title: "Oups ! Une erreur est survenue",
                    text: "Impossible de récupérer les plantes. réessayez.",
                    icon: "error",
                    background: "#121419",
                    color: "#075f29",
                    confirmButtonText: "Réessayer",
                    confirmButtonColor: "#084b11",
                });
        })
    }
    
    

    

