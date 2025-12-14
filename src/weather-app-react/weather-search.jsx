import { createContext, useState } from "react";
import { WeatherDetails } from "./weather-details";


export let CityContext = createContext(null);
export function WeatherSearch(){
    const [cityName, setCityName] = useState("Coventry");
    const [contextValue, setContextValue] = useState("Coventry");
      
    function handleCityChange(e){
        setCityName(e.target.value);
    }
    
    function handleSearchCity(){
        setContextValue(cityName);
    }

    return (
        <div className="bg-secondary p-4 d-flex justify-content-center" style={{height:"100vh"}}>
            <div className="w-50 p-5 bg-light">
                <div className="fw-bold fs-2 my-3">
                    Weather App <span className="bi bi-cloud"></span>
                </div>
                <div className="input-group">
                    <input type="text" onChange={handleCityChange} className="form-control" placeholder="Enter City Name" />
                    <button onClick={handleSearchCity} className="btn btn-warning bi bi-search"></button>
                </div>
                <div>
                    <CityContext value={contextValue}>
                        <WeatherDetails />
                    </CityContext>
                </div>
            </div>
        </div>
    )
}
export default WeatherSearch;