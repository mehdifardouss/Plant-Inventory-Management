const villeUrl = "data/ville.json"
const url = "data/plants.json"
const urlMeteo = "https://api.open-meteo.com/v1/forecast";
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


function getDataVille() {
    fetch(villeUrl)
        .then(response => {
            if (!response.ok) { throw new Error("Erreur dans la recuperation des ville"); }

            return response.json()
        })
        .then(data => {
            ville = data
            creatCitysInput(ville);
            console.log(ville)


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

function getDataMeteo() {

    fetch(`${urlMeteo}?latitude=${villeCordonne.latitude}&longitude=${villeCordonne.longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code     `)
        .then(response => {
            if (!response.ok) { throw new Error(" un probleme est survenue lors de fetch de meteo "); }
            return response.json()
        })

        .then(data => {
            meteo = data;
            console.log(data)
            afficherMeteo()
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

function getDataCordonne(city) {

    fetch(`${urlAltitudeEtLangetudeVille}/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`)
        .then(response => {
            if (!response.ok) { throw new Error(" une ereure est survenu lors de fetch de cordone de ville") };
            return response.json()
        })

        .then(data => {
            villeCordonne = data.results[0];
            console.log("data est ", villeCordonne);
            console.log(villeCordonne.latitude);
            console.log(villeCordonne.longitude);
              
            getDataMeteo()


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





