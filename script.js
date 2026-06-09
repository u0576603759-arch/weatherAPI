async function SearchWeather() {
  let InputSearch = document.getElementById("weather-search").value;
  const container = document.getElementById("answer-container");
  
  container.style.display="block";
//store API key inside a constant
const APIkey = "ebf391f05e92b5226f92d1156adca605";


  //verify if InputSearch is empty or not
  if(InputSearch===""){
    console.log("There is nothing inside the search field");
    container.innerHTML=` 
         <h1>Sorry,but there is nothing inside the search field</h1>`;
    return;
  }
//now you need get longitude and latitude

async function GetLongAndLat(){
const codeCountry=1;
const geocodeUrl =`
https://api.openweathermap.org/geo/1.0/direct?q=${InputSearch.replace(" ", "%20")}&limit=1&appid=${APIkey}`;
//send a HTTP request to the URL
const response = await fetch(geocodeUrl);
//set a response if something goes wrong
if(!response.ok){
  console.log("Something went wrong",response.status);
    return;
}
//turn out the answer in a json string
const data = await response.json();

//check if there is a corrispondent valid value for the input

if(data.length==0){
  console.log("Something went wrong");
  container.innerHTML=`
  <h1>The input ${InputSearch} is not valid </h1>
  `;
  return;
}else{
  return data[0];//return the first corrispondence
}
}

async function PutTogheter(lon,lat) {
  //firstly get weather information
   const weatherUrl = `
https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIkey}
  `;
  //send the response
  const response = await fetch(weatherUrl);

  //now display the weather information
   const data = await response.json();
   //set how the response will be displayed
   container.style.display="flex";
   container.style.alignContent="center";
   container.style.justifyContent="center";
    container.style.padding="50px";
   container.style.color='white';
   container.style.fontSize="medium";
   container.style.border="1px solid transparent";
   container.style.borderRadius="2.5px";
   container
   container.style.backgroundColor="rgba(255, 255, 255, 0.406)";
   container.innerHTML=`
   <h2>${data.name}</h2> 
   <h2>${data.weather[0].description}</h2>
   <h2>Temperature:${Math.round(data.main.temp-273.15)}Celsius</h2>
 `;
}


document.getElementById("weather-search").value="";
const geocodeData = await GetLongAndLat();
  if (!geocodeData) return;
PutTogheter(geocodeData.lon,geocodeData.lat);
}
document.getElementById("btn-search").addEventListener("click", SearchWeather);
