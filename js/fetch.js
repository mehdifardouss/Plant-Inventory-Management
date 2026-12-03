const villeUrl = "data/ville.json"
let ville = [];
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
            if (!response.ok) 
                {throw new Error("Erreur dans la recuperation des ville");}

            return response.json()
        })
        .then(data => {
            ville = data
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

FetchMeteo()