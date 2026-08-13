
const apiKey = "ac6f42c148d19bb217ab69e3a8b164cc";

const apiUrl =
"https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");

const searchBtn = document.querySelector(".search button");

const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){

const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

if(response.status == 404){

document.querySelector(".error").style.display="block";

document.querySelector(".weather").style.display="none";

return;

}

let data = await response.json();
console.log(data.weather[0].main);
console.log(data.weather[0].description);

document.querySelector(".city").innerHTML=data.name;

document.querySelector(".temp").innerHTML=
Math.round(data.main.temp)+"°C";

document.querySelector(".humidity").innerHTML=
data.main.humidity+"%";

document.querySelector(".wind").innerHTML=
data.wind.speed+" km/h";


if (data.weather[0].main == "Clouds") {
    weatherIcon.src = "weather-9-svgrepo-com.svg";
}
else if (data.weather[0].main == "Clear") {
    weatherIcon.src = "weather-icon.svg";
}
else if (data.weather[0].main == "Rain") {
    weatherIcon.src = "weather-rain-svgrepo-com.svg";
}
else if (data.weather[0].main == "Drizzle") {
    weatherIcon.src = "drizzle-svgrepo-com.svg";
}

else if (data.weather[0].main == "Snow") {
    weatherIcon.src = "weather-19-svgrepo-com.svg";
}
else if (data.weather[0].main == "Thunderstorm") {
    weatherIcon.src = "21-weather-s-svgrepo-com.svg";
}

document.querySelector(".weather").style.display="block";

document.querySelector(".error").style.display="none";

}

searchBtn.addEventListener("click",()=>{

checkWeather(searchBox.value);

});

searchBox.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

checkWeather(searchBox.value);

}

});
