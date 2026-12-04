var currentType = "all";
var currentGenre = "all";
var currentLang = "all";

function showAll() {
    currentType = "all";
    currentGenre = "all";
    currentLang = "all";
    document.getElementById("search").value = "";
    document.getElementById("genre-select").value = "all";
    showCards();
}

function showType(type) {
    currentType = type;
    showCards();
}

function showGenre(genre) {
    currentGenre = genre;
    showCards();
}

function showLang(lang) {
    currentLang = lang;
    showCards();
}

function showCards() {
    var text = document.getElementById("search").value.toLowerCase();
    var cards = document.getElementsByClassName("card");
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var title = card.getElementsByClassName("card-title")[0].innerHTML.toLowerCase();
        var sameType = card.getAttribute("data-type") == currentType || currentType == "all";
        var sameGenre = card.getAttribute("data-genre") == currentGenre || currentGenre == "all";
        var sameLang = card.getAttribute("data-lang") == currentLang || currentLang == "all";
        if (title.indexOf(text) != -1 && sameType && sameGenre && sameLang) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    }
}