const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");
const detailsContainer = document.getElementById("details");

function personExists(name) {
    for (let i = 0; i < peopleData.length; i++) {
        if (peopleData[i].name === name) {
            return true;
        }
    }
    return false;
}

function makeLinks(namesText) {
    const separator = namesText.indexOf("،") !== -1 ? "، " : ", ";
    const names = namesText.split(separator);
    let result = "";

    for (let i = 0; i < names.length; i++) {
        const cleanName = names[i].trim();
        if (personExists(cleanName)) {
            result += `<a class="person-link" href="person.html?name=${encodeURIComponent(cleanName)}">${cleanName}</a>`;
        } else {
            result += cleanName;
        }

        if (i < names.length - 1) {
            result += separator;
        }
    }
    return result;
}

let selectedItem = null;

for (let i = 0; i < moviesSeries.length; i++) {
    if (moviesSeries[i].id == movieId) {
        selectedItem = moviesSeries[i];
        break;
    }
}

if (selectedItem) {
    const typeLabel = selectedItem.type === "movie" ? "Movie" : "Series";
    detailsContainer.innerHTML = `
    <div class="details-box">
        <img class="details-poster" src="./images/${selectedItem.poster}" alt="${selectedItem.title}">
        <div class="details-info">
            <h1 class="details-title">${selectedItem.title}</h1>
            <p class="details-meta">${selectedItem.year} - ${typeLabel} - ${selectedItem.genre.toUpperCase()} - &#9733; ${selectedItem.rating.toFixed(1)}</p>
            <p class="details-text"><span class="details-label">Duration:</span> ${selectedItem.duration}</p>
            <p class="details-text"><span class="details-label">Director:</span> ${makeLinks(selectedItem.director)}</p>
            <p class="details-text"><span class="details-label">Cast:</span> ${makeLinks(selectedItem.cast)}</p>
            <p class="details-text"><span class="details-label">Story:</span> ${selectedItem.description}</p>
            <input type="button" class="back-btn" value="Back to Home" onclick="window.location.href='index.html'">
        </div>
    </div>
    `;
} else {
    detailsContainer.innerHTML = `
    <div class="details-box">
        <div class="details-info">
            <h1 class="details-title">Item not found</h1>
            <input type="button" class="back-btn" value="Back to Home" onclick="window.location.href='index.html'">
        </div>
    </div>
    `;
}