const button = document.querySelector("#getQuotes");
const quoteContainer = document.querySelector("#quoteContainer");

button.addEventListener("click", function () {

    fetch("https://dummyjson.com/quotes")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {

            quoteContainer.innerHTML = "";

            for (let i = 0; i < data.quotes.length; i++) {

                const card = document.createElement("div");
                card.classList.add("quote-card");

                const quote = document.createElement("p");
                quote.textContent = `"${data.quotes[i].quote}"`;

                const author = document.createElement("h3");
                author.textContent = `Author: ${data.quotes[i].author}`;

                card.appendChild(quote);
                card.appendChild(author);

                quoteContainer.appendChild(card);
            }
        })
        .catch(function (error) {
            console.log("Error:", error);
        });
});