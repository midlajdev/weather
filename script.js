const apikey = "8edd51a6928cb9b076104cc3f7f4e113";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

searchbox = document.querySelector('.inputs input');
searchBut = document.querySelector('.search button');
weatherIcon = document.querySelector('.weather img');
cityh2 = document.querySelector('.city');

async function checkweather(cityname){
    const response = await fetch(apiurl + cityname + `&appid=${apikey}`);

    if(response.status == 404 ){
        weatherIcon.src = 'images/animation.gif';
        cityh2.innerHTML = 'Sorry ! <br><br> Please Enter a valid city name';
        document.querySelector('.wind').innerHTML = '';
        document.querySelector('.humidity').innerHTML = '';
        const tempelements = document.querySelectorAll('.temp');
        tempelements.forEach(element => {
            element.innerHTML = '';
        });
        
    }
    else{
    var data = await response.json();

    document.querySelector('.city').innerHTML = data.name;
    document.querySelector('.wind').innerHTML = data.wind.speed + ' km/h';
    document.querySelector('.humidity').innerHTML = data.main.humidity + '%';
    const tempelements = document.querySelectorAll('.temp');
    tempelements.forEach(element=>{
        element.innerHTML =Math.round(data.main.temp) + '&deg;C';
    });
    
    if(data.weather[0].main == 'Clouds'){
        weatherIcon.src = 'images/cloud.png';
    }
    else if(data.weather[0].main == 'Clear'){
        weatherIcon.src = 'images/clear.png';
    }
    else if(data.weather[0].main == 'Drizzle'){
        weatherIcon.src = 'images/drizzle.png';
    }
    else if(data.weather[0].main == 'Mist'){
        weatherIcon.src = 'images/mist.png';
    }
    else if(data.weather[0].main == 'Rain'){
        weatherIcon.src = 'images/rain.png';
    }
    else if(data.weather[0].main == 'Snow'){
        weatherIcon.src = 'images/snow.png';
    }
    


    console.log(data);
    }
}

searchBut.addEventListener('click',()=>{
    checkweather(searchbox.value)
})

document.addEventListener('DOMContentLoaded',()=>{
    checkweather('New york');
})







