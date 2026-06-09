import { TbTemperatureSun } from "react-icons/tb";
function Content({ weatherData }) {
  

    return (
        <div className="p-8 rounded-lg mt-15 shadow-md text-center">

           
            <div>
                <h2 className="text-2xl font-bold">{weatherData?.name}</h2>
                <p>{weatherData?.sys?.country}</p>
            </div>
            <div className="flex items-center justify-center gap-2 text-4xl font-bold mb-4">
                <TbTemperatureSun />
                <p>{weatherData?.main?.temp}°C</p>
            </div>

            <div>
                <p className="capitalize">{weatherData?.weather?.[0]?.description}</p>
            </div>
            <div><p>Humidity: {weatherData?.main?.humidity}%</p></div>
            <div><p>Wind Speed: {weatherData?.wind?.speed} m/s</p></div>
            <div>
                <p>Pressure: {weatherData?.main?.pressure} hPa</p>
            </div>


        </div>

    )
}
export default Content