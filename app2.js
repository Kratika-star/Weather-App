
const apikey = "f6693b70d525ca49c6b9a2b9fd9174f8";

const Base_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let inputval = document.querySelector(".inputval");
let submitbtn = document.querySelector(".submitbtn");
let weathericon = document.querySelector(".weather-icon");

const checkweather = async (city) => {

    if (city.trim() === "") {
        alert("Please enter a city name");
        return;
    }

    try {
        const response = await fetch(Base_URL + encodeURIComponent(city) + `&appid=${apikey}`);

        if (!response.ok) {
            alert("City not found!");
            return;
        }

        let data = await response.json();

        console.log(data);

        document.querySelector(".city").textContent = data.name;
        document.querySelector(".temp").textContent = Math.floor(data.main.temp) + "°C";
        document.querySelector(".humidity").textContent = data.main.humidity + "%";
        document.querySelector(".wind").textContent = (data.wind.speed * 3.6).toFixed(1) + " km/h";

        if (data.weather[0].main === "Clouds") {
            weathericon.src = "img/clouds.png";
        }
        else if (data.weather[0].main === "Clear") {
            weathericon.src = "img/clear.png";
        }
        else if (data.weather[0].main === "Drizzle") {
            weathericon.src = "img/drizzle.png";
        }
        else if (data.weather[0].main === "Mist") {
            weathericon.src = "img/mist.png";
        }
        else if (data.weather[0].main === "Rain") {
            weathericon.src = "img/rain.png";
        }
        else if (data.weather[0].main === "Snow") {
            weathericon.src = "img/snow.png";
        }
        else {
            weathericon.src = "img/clouds.png";
        }

    } catch (error) {
        console.log("Error:", error);
        alert("Something went wrong. Check your internet connection.");
    }
};

submitbtn.addEventListener("click", () => {
    checkweather(inputval.value);
});
