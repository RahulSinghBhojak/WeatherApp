const base = "https://weather.visualcrossing.com/"
const path = "VisualCrossingWebServices/rest/services/timeline/"
const loc = "delhi?"
const unit = "unitGroup=metric&"
const time = "include=current"
const url = base + path + loc + unit + time
async function getTemrature(){
    try{
        const response = await fetch(url)
        const data = await response.json();
        const now = data.currentConditions
        console.log(now.temp, now.conditions);
    }
    catch(error){
        console.error(error);
    }

}
getTemrature();