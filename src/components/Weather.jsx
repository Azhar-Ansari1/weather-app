import { useEffect, useState } from "react"
import Search from "./search"
import Content from "./content"
import axios from "axios"

function Weather() {
    const [city, setCity] = useState("")
    const [weatherData, setWeatherData] = useState(null)
    const fetchWeather = async () => {
        try {
            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city || "delhi"}&appid=732b6c02fca97d8e2836870cc6424c65&units=metric`)

            setWeatherData(response.data)
        } catch (error) {
            console.log("Error fetching weather data:", error);
        }
    }
    useEffect(() => {
        fetchWeather()
    }, [city])
    return (
        <div className=" h-screen flex flex-col  items-center relative p-8 rounded-lg shadow-md overflow-hidden">
            <div
                className="absolute inset-0 bg-center bg-no-repeat bg-contain opacity-50 scale-150"
                style={{
                    backgroundImage: `url(https://openweathermap.org/img/wn/${weatherData?.weather?.[0]?.icon}@4x.png)`,
                }}
            />

            <Search setCity={setCity} city={city} />
            <Content weatherData={weatherData} />
        </div>

    )
}

export default Weather