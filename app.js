const apikey="f6693b70d525ca49c6b9a2b9fd9174f8"
const Base_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let inputval=document.querySelector(".inputval")
let submitbtn=document.querySelector(".submitbtn")
let weathericon=document.querySelector(".weather-icon")


const checkweather=async (city)=>{
   const response= await fetch(Base_URL + city +`&appid=${apikey}`)
   
   let data= await response.json();
   console.log(data)
   document.querySelector(".city").innerHTML=data.name
   document.querySelector(".temp").innerHTML=data.main.temp+"°c"
   document.querySelector(".humidity").innerHTML=data.main.humidity+"%"
   document.querySelector(".wind").innerHTML=data.wind.speed+"km/h"
   if(data.weather[0].main=="Clouds"){
    weathericon.src="img/clouds.png"}
    else if(data.weather[0].main=="Clear"){
    weathericon.src="img/clear.png"}
     else if(data.weather[0].main=="Drizzle"){
    weathericon.src="img/drizzle.png"} 
    else if(data.weather[0].main=="Mist"){
    weathericon.src="img/mist.png"}
     else if(data.weather[0].main=="Rain"){
    weathericon.src="img/rain.png"}
     else if(data.weather[0].main=="Snow"){
    weathericon.src="img/snow.png"}
}

submitbtn.addEventListener("click",()=>{
checkweather(inputval.value);
})
