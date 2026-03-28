import { useEffect, useState } from 'react';
import axios from 'axios';
import search from '../components/search.png';

import './HomePage.css';

const apiKey = "5c43b445dd0064e26cd82a6f30962b8e";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

export function HomePage() {
    const [city, setCity] = useState('tartus');
    const [data, setData] = useState();

    const searchTheValue = async () => {
        try {
            if(!city) return;
            const response = await axios.get(`${apiUrl}${city}&appid=${apiKey}`);

            setData(response.data);
            setCity('')
            console.log(response.data)

        }catch(error){
            console.error('error fetching data',error)
        }
        
    }
    useEffect(() => {
        searchTheValue();
        
    }, [])


    return (
        <>
            <title>weather-app</title>


            <div className="container">
                <div className="search">
                    <input
                        value={city}
                        onKeyUp={(e) => {
                            e.key === 'Enter'
                                ? searchTheValue()
                                : ''

                        }}
                        onChange={(e) => { setCity(e.target.value) }}
                        type="text"
                        placeholder="Enter city name"
                    />
                    <button

                        onClick={searchTheValue}

                    >
                        <img src={search} />
                    </button>
                </div>
                <div className="show-image">
                    <img src={`/${data?.weather?.[0]?.main}.png`} alt='weather'/>
                </div>
                <div className="show-degree">
                    {Math.round(data?.main?.temp) || '-'}°C
                </div>
                <div className="show-city-name">
                    {data?.name || '-'}
                </div>
                <div className="humidity-wind">
                    <div className="humidity">
                        <div className="humidity-image">
                            <img src = '/Humidity.png' alt='weather' className='icon' />
                        </div>
                        <div className="show-humidity">
                            <p>{data?.main?.humidity || '-'}%</p>
                            <p>Humidity</p>
                        </div>
                    </div>
                    <div className="wind">
                        <div className="wind-image">
                            <img src='/Wind.png' alt='weather' className='icon' />
                        </div>
                        <div className="show-wind">
                            <p>{data?.wind?.speed || '-'} km/h</p>
                            <p>Wind Speed</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}