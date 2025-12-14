import { useContext, useEffect, useState } from "react"
import { CityContext } from "./weather-search"
import axios from "axios";

export function WeatherDetails(){

    let context = useContext(CityContext);

    const [weatherData, setWeatherData] = useState({name:null, main:{temp:0}, weather:[{description:null}]});

    function LoadWeatherData(){
        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${context}&appid=7f673506ba9b46fb08e7647f18128717&units=metric`)
              .then(response => {
                setWeatherData(response.data);
              })
    }

    useEffect(()=>{
        LoadWeatherData();
    },[context])

    return(
        <div className="bg-light mt-5 text-center shadow shadow-lg p-4">
            <div>
                <h3>City Name: {weatherData.name}</h3>
            </div>
            <div className="fs-2 fw-bold">
                Temparature: {weatherData.main.temp}&deg;
            </div>
            <div className="mt-2 fs-4">
                Description: {weatherData.weather[0].description}
            </div>
        </div>
    )
}