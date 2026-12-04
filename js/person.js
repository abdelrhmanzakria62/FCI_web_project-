const params = new URLSearchParams(window.location.search);
const personName = params.get("name");
const personContainer = document.getElementById("person-details");

let selectedPerson = null;

for (let i = 0; i < peopleData.length; i++) {
    if (peopleData[i].name === personName) {
        selectedPerson = peopleData[i];
        break;
    }
}

let worksHTML = "";
for (let i = 0; i < moviesSeries.length; i++) {
    const item = moviesSeries[i];
    if (item.director === personName || item.cast.indexOf(personName) !== -1) {
        if (worksHTML !== "") {
            worksHTML += " , ";
        }
        worksHTML += `<a class="person-link" href="details.html?id=${item.id}">${item.title}</a>`;
    }
}

if (selectedPerson) {
    document.title = "ZAGBest - " + selectedPerson.name;

    personContainer.innerHTML = `
    <div class="details-box">
        <img class="details-poster" src="./images/people/${selectedPerson.photo}" alt="${selectedPerson.name}" onerror="this.src='./images/welcome.jpg'">
        <div class="details-info">
            <h1 class="details-title">${selectedPerson.name}</h1>
            <p class="details-meta">${selectedPerson.role} - ${selectedPerson.nationality} - ${selectedPerson.born}</p>
            <p class="details-text"><span class="details-label">Bio:</span> ${selectedPerson.bio}</p>
            <p class="details-text"><span class="details-label">Known For on ZAGBest:</span> ${worksHTML}</p>
            <input type="button" class="back-btn" value="Back" onclick="history.back()">
        </div>
    </div>
    `;
} else if (personName) {
    document.title = "ZAGBest - " + personName;

    personContainer.innerHTML = `
    <div class="details-box">
        <div class="details-info">
            <h1 class="details-title">${personName}</h1>
            <p class="details-text">No biography added yet for this person.</p>
            <p class="details-text"><span class="details-label">Known For on ZAGBest:</span> ${worksHTML || "None"}</p>
            <input type="button" class="back-btn" value="Back" onclick="history.back()">
        </div>
    </div>
    `;
} else {
    personContainer.innerHTML = `
    <div class="details-box">
        <div class="details-info">
            <h1 class="details-title">Person not found</h1>
            <input type="button" class="back-btn" value="Back to Home" onclick="window.location.href='index.html'">
        </div>
    </div>
    `;
}