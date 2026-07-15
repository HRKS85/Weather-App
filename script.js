const weatherDatabase = {
        "mumbai": { temp: 36, desc: "Sunny", icon: "☀️" },
        "rajkot": { temp: 40, desc: "Hot & Dry", icon: "🔥" },
        "ahmedabad": { temp: 25, desc: "Rainy", icon: "🌧️" },
        "surat": { temp: 30, desc: "Cloudy", icon: "☁️" }
    };

    let currentTempC = 25; 
    let isCelsius = true;

    function fetchWeather() {
        const city = document.getElementById('myInput').value;
        
        if (weatherDatabase[city]) {
            const data = weatherDatabase[city];
            currentTempC = data.temp;
            isCelsius = true;

            document.getElementById('temperatureDisplay').textContent = `${currentTempC}°C`;
            document.getElementById('weatherDesc').textContent = data.desc;
            document.getElementById('weatherIcon').textContent = data.icon;
            document.querySelector('button[onclick="toggleTemp()"]').textContent = "Convert to °F";
            
        }
    }

    function toggleTemp() {
        const display = document.getElementById('temperatureDisplay');
        const btn = document.querySelector('button[onclick="toggleTemp()"]');
        
        if (isCelsius) {
            const tempF = Math.round((currentTempC * 9/5) + 32);
            display.textContent = `${tempF}°F`;
            btn.textContent = "Convert to °C";
            isCelsius = false;
        } else {
            display.textContent = `${currentTempC}°C`;
            btn.textContent = "Convert to °F";
            isCelsius = true;
        }
    }

function updateClock() {
    const timeString = new Date().toLocaleTimeString();
    document.getElementById('clock').textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000);
