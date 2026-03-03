const apiKey = "816ab08eebec4542bac54721086bebd8"; // Colle ta clé entre les guillemets
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value;

    if (city === "") {
        alert("Choisis une ville, l'ami !");
        return;
    }

    // Appel à l'API
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                weatherResult.innerHTML = "<p>Ville introuvable... Réessaie !</p>";
            } else {
                displayWeather(data);
            }
        })
        .catch(err => console.error("Erreur : ", err));
});

function displayWeather(data) {
    const { name } = data;
    const { temp, humidity } = data.main;
    const { description, icon } = data.weather[0];

    weatherResult.innerHTML = `
        <h2>${name}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icone météo">
        <p class="temp">${Math.round(temp)}°C</p>
        <p class="desc">${description}</p>
        <p>Humidité : ${humidity}%</p>
    `;
}