const temp=document.getElementById("temp");
const windspeed=document.getElementById("speed");
const windhumidity=document.getElementById("humidity")
async function check() {
const city=document.getElementById("city").value;

const res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=a9ab6ebaa2ec1e10c42a2ce33ac12996&units=metric`);
const data= await res.json();
console.log(data);
temp.innerText=data.main.temp;
windspeed.innerText=data.wind.speed;
windhumidity.innerText=data.main.humidity;

}