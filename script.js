const form = document.querySelector('#weather-form');
const loctionInput = document.querySelector('#location-input');

form.addEventListener("submit", (event)=>{
    event.preventDefault();
    const loc = loctionInput.value.trim();
    console.log(loc);
    getTemrature(loc);
}) 


const base = "https://weather.visualcrossing.com/"
const path = "VisualCrossingWebServices/rest/services/timeline/"
const unit = "?unitGroup=metric&"
const time = "include=current"
async function getTemrature(loc){
    const url = base + path + encodeURIComponent(loc) + unit + time;
    const output = document.querySelector('#weather-output');
    try{
        const response = await fetch(url);
        const data = await response.json();
        const now = data.currentConditions;
        console.log(now.temp, now.conditions);
        output.textContent = `${loc} : ${now.temp} , ${now.conditions}`;
    }
    catch(error){
        console.error(error);
    }
}
