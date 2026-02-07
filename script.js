function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    // Get latitude & longitude
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(response => response.json())
        .then(data => {
            if (!data.results) {
                document.getElementById("result").innerHTML = "City not found";
                return;
            }

            const lat = data.results[0].latitude;
            const lon = data.results[0].longitude;

            return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        })
        .then(response => response.json())
        .then(weather => {
            document.getElementById("result").innerHTML = `
                <p>Temperature: ${weather.current_weather.temperature} °C</p>
                <p>Wind Speed: ${weather.current_weather.windspeed} km/h</p>
            `;
        })
        .catch(() => {
            document.getElementById("result").innerHTML = "Error fetching data";
        });
}
