function getWatchlist() {
    const saved = localStorage.getItem("watchlist");
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

function saveWatchlist(list) {
    localStorage.setItem("watchlist", JSON.stringify(list));
}

function isInWatchlist(id) {
    const list = getWatchlist();
    return list.indexOf(id) !== -1;
}

function updateWatchlistCount() {
    const navLink = document.getElementById("watchlist");
    if (navLink) {
        const list = getWatchlist();
        navLink.innerHTML = "Watchlist (" + list.length + ")";
    }
}

function addToList(button, id) {
    const list = getWatchlist();
    const index = list.indexOf(id);

    if (index === -1) {
        list.push(id);
        button.value = "Added";
        button.style.backgroundColor = "green";
    } else {
        list.splice(index, 1);
        button.value = "+ Watchlist";
        button.style.backgroundColor = "#e50914";
    }

    saveWatchlist(list);
    updateWatchlistCount();
}

function removeFromWatchlist(id) {
    const list = getWatchlist();
    const index = list.indexOf(id);

    if (index !== -1) {
        list.splice(index, 1);
        saveWatchlist(list);
    }

    updateWatchlistCount();
    renderWatchlistPage();
}

function renderWatchlistPage() {
    const container = document.getElementById("watchlist-cards");
    if (!container) {
        return;
    }

    const list = getWatchlist();

    if (list.length === 0) {
        container.innerHTML = `
            <div>
                <p>Your watchlist is empty.</p>
                <input type="button" class="watch-btn" value="Browse Movies" onclick="window.location.href='index.html'">
            </div>
        `;
        return;
    }

    let cardsHTML = "";

    for (let i = 0; i < moviesSeries.length; i++) {
        const item = moviesSeries[i];
        if (list.indexOf(item.id) !== -1) {
            const typeLabel = item.type === "movie" ? "Movie" : "Series";
            cardsHTML += `
            <div class="card">
                <img class="poster" src="./images/${item.poster}" alt="${item.title}">
                <p class="card-title">${item.title}</p>
                <p class="card-info">${item.year} - ${typeLabel} - ${item.rating.toFixed(1)}</p>
                <input type="button" class="watch-btn" value="Remove" onclick="removeFromWatchlist(${item.id})">
                <input type="button" class="details-btn" value="Details" onclick="window.location.href='details.html?id=${item.id}'">
            </div>
            `;
        }
    }

    container.innerHTML = cardsHTML;
}

updateWatchlistCount();
renderWatchlistPage();