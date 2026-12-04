function saveData() {
    localStorage.setItem("plants", JSON.stringify(allplantes))
}

function returneData() {
    const lesPlantes = localStorage.getItem("plants")
    return JSON.parse(lesPlantes) || { plants: [] };
}