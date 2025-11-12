const APILINK = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=57e7831181b0d5507f9e2ab01ac72696&page=1';
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?api_key=57e7831181b0d5507f9e2ab01ac72696&query=";

const main = document.getElementById('section');
const form = document.getElementById('form');
const search = document.getElementById('query');

returnMovies(APILINK)
// POST request: Send a rating to TMDb
function postRating(movieId, ratingValue) {
    fetch(`https://api.themoviedb.org/3/movie/${movieId}/rating?api_key=57e7831181b0d5507f9e2ab01ac72696`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json;charset=utf-8'
        },
        body: JSON.stringify({
            value: ratingValue   // TMDb expects a "value" field (0.5–10.0)
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Rating response:', data);
        alert(`You rated movie ${movieId} with ${ratingValue}`);
    })
    .catch(error => console.error('Error posting rating:', error));
}


function  returnMovies(url){
    fetch(url).then(res => res.json())
    .then(function(data){
        console.log(data.results);
        data.results.forEach(element => {
            const div_card = document.createElement('div')
            div_card.setAttribute("class", 'card')

            const div_row = document.createElement('div')
            div_row.setAttribute('class', 'row')

            const div_column = document.createElement('div')
            div_column.setAttribute('class', 'column')

            const image = document.createElement('img')
            image.setAttribute('class', 'thumbnail')
            image.setAttribute('id', 'image')
            image.src = IMG_PATH + element.poster_path

            const title = document.createElement('h3')
            title.setAttribute('id', 'title');

            const center = document.createElement('center')
            center.setAttribute('id', 'center');


            title.innerHTML = `${element.title}`
            if (!element.poster_path) return; // Skip this movie if no poster path

        // Create button to submit rating
        const rateButton = document.createElement('button');
        rateButton.innerText = "Submit Rating";
        rateButton.classList.add("rate-button");

        // Create input field for rating
        const ratingInput = document.createElement('input');
        ratingInput.type = "number";
        ratingInput.min = "0.5";
        ratingInput.max = "10";
        ratingInput.step = "0.5";
        ratingInput.placeholder = "Rate 0.5 - 10";

        

        // When button is clicked, send POST request with user’s rating
        rateButton.addEventListener("click", () => {
            const ratingValue = parseFloat(ratingInput.value);
            if (ratingValue >= 0.5 && ratingValue <= 10) {
                postRating(element.id, ratingValue);
            } else {
                alert("Please enter a rating between 0.5 and 10");
            }
        });




            center.appendChild(image)
            div_card.appendChild(center)
            div_card.appendChild(title)
            div_card.appendChild(ratingInput);
            div_card.appendChild(rateButton);
            div_column.appendChild(div_card)
            div_row.appendChild(div_column)
            

            main.appendChild(div_row)
        });
    });
}


form.addEventListener("submit", (e) => {
    e.preventDefault();
    main.innerHTML = '';

    const searchItem = search.value;
    if(searchItem) {
        returnMovies(SEARCHAPI + searchItem);
        search.value = '';
    }
});



