var listCount = 0;
var currentType = "all";
var currentGenre = "all";
var currentLang = "all";

function showAll() {
    currentType = "all";
    currentGenre = "all";
    currentLang = "all";
    showCards();
}

function showType(type) {
    currentType = type;
    currentGenre = "all";
    showCards();
}

function showGenre(genre) {
    currentGenre = genre;
    currentType = "all";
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

function addToList(button) {
    if (button.value == "+ Watchlist") {
        button.value = "Added";
        button.style.backgroundColor = "green";
        listCount = listCount + 1;
    } else {
        button.value = "+ Watchlist";
        button.style.backgroundColor = "black";
        listCount = listCount - 1;
    }
    document.getElementById("watchlist").innerHTML = "Watchlist (" + listCount + ")";
}

function checkForm() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var message = document.getElementById("message");

    if (username == "") {
        message.style.color = "red";
        message.innerHTML = "Please enter your username";
    } else if (username.indexOf("@") == -1 || username.indexOf(".") == -1) {
        message.style.color = "red";
        message.innerHTML = "Username must be a valid email";
    } else if (password == "") {
        message.style.color = "red";
        message.innerHTML = "Please enter your password";
    } else if (password.length < 6) {
        message.style.color = "red";
        message.innerHTML = "Password must be at least 6 characters";
    } else {
        message.style.color = "green";
        message.innerHTML = "Login successful";
    }
}
