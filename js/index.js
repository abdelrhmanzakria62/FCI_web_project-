const cardsContainer = document.querySelector(".cards");
let cardsHTML = "";

for (let i = 0; i < moviesSeries.length; i++) {
    const item = moviesSeries[i];
    const typeLabel = item.type === "movie" ? "Movie" : "Series";
    const added = isInWatchlist(item.id);
    const btnText = added ? "Added" : "+ Watchlist";
    const btnStyle = added ? 'style="background-color: green;"' : "";

    cardsHTML += `
    <div class="card" data-type="${item.type}" data-genre="${item.genre}" data-lang="${item.lang}">
        <img class="poster" src="./images/${item.poster}" alt="${item.title}">
        <p class="card-title">${item.title}</p>
        <p class="card-info">${item.year} - ${typeLabel} - ${item.rating.toFixed(1)}</p>
        <input type="button" class="watch-btn" value="${btnText}" ${btnStyle} onclick="addToList(this, ${item.id})">
        <input type="button" class="details-btn" value="Details" onclick="openDetails(${item.id})">
    </div>
    `;
}

cardsContainer.innerHTML = cardsHTML;

function openDetails(id) {
    window.location.href = "details.html?id=" + id;
}