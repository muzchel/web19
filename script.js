// ЛР №19: Обработка данных в формате JSON на стороне клиента (Weather App)

// Ключ и базовый URL API (предоставлены в задании)
const API_KEY = '8643e5fa4d67cb1ad3c160e1d6c66d90';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function createWeatherApp() {
    
    // 1. Динамическое добавление стилей (CSS)
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        body {
            font-family: Arial, sans-serif;
            padding: 20px;
            max-width: 600px;
            margin: 0 auto;
        }
        h2 {
            color: #333;
            text-align: center;
        }
        .controls {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
        }
        #cityInput {
            flex-grow: 1;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
        #fetchButton {
            padding: 10px 15px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        #fetchButton:hover {
            background-color: #0056b3;
        }
        .weather-info {
            padding: 15px;
            border: 1px solid #ddd;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        .weather-info h3 {
            margin-top: 0;
            color: #333;
        }
        .weather-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .weather-table th, .weather-table td {
            border: 1px solid #eee;
            padding: 8px;
            text-align: left;
        }
        .recommendation {
            margin-top: 15px;
            padding: 10px;
            border-left: 5px solid #28a745;
            background-color: #e2f0d9;
        }
        .error-message {
            color: #dc3545;
            padding: 10px;
            border: 1px dashed #dc3545;
            border-radius: 4px;
        }
    `;
    document.head.appendChild(styleElement);


    // 2. Создание элементов DOM
    const header = document.createElement('h2');
    header.textContent = 'Прогноз погоды (Fetch API)';
    
    const controlsDiv = document.createElement('div');
    controlsDiv.classList.add('controls');

    const cityInput = document.createElement('input');
    cityInput.id = 'cityInput';
    cityInput.type = 'text';
    cityInput.placeholder = 'Введите название города (например, Minsk)';
    
    const fetchButton = document.createElement('button');
    fetchButton.id = 'fetchButton';
    fetchButton.textContent = 'Получить погоду';
    
    const resultContainer = document.createElement('div');
    resultContainer.id = 'result';

    controlsDiv.appendChild(cityInput);
    controlsDiv.appendChild(fetchButton);

    document.body.appendChild(header);
    document.body.appendChild(controlsDiv);
    document.body.appendChild(resultContainer);
    
    // 3. Функции логики

    // Функция для получения рекомендаций
    function getRecommendation(temp, weatherDesc) {
        let recommendation = '';
        
        // Рекомендации по температуре
        if (temp > 25) {
            recommendation += 'На улице жарко. Рекомендуется носить легкую одежду и пить больше воды. ';
        } else if (temp < 0) {
            recommendation += 'Очень холодно! Обязательно наденьте теплую куртку, шапку и перчатки. ';
        } else if (temp > 15 && temp <= 25) {
            recommendation += 'Приятная погода. Можно обойтись легкой курткой или свитером. ';
        }
        
        // Рекомендации по осадкам
        if (weatherDesc.includes('дождь') || weatherDesc.includes('ливень')) {
            recommendation += 'Не забудьте взять зонт или дождевик. ';
        } else if (weatherDesc.includes('снег')) {
            recommendation += 'Будьте осторожны, возможен гололед. ';
        } else if (weatherDesc.includes('ясно')) {
            recommendation += 'Отличный день! Солнечные очки будут кстати. ';
        }
        
        return recommendation.trim();
    }

    // Функция для отображения результатов
    function displayWeather(data) {
        const city = data.name;
        const temp = Math.round(data.main.temp);
        const humidity = data.main.humidity;
        // Используем первый элемент массива weather, т.к. он главный
        const weather = data.weather[0];
        const description = weather.description.charAt(0).toUpperCase() + weather.description.slice(1);
        const iconCode = weather.icon;
        const windSpeed = data.wind.speed;
        const windDeg = data.wind.deg;
        
        // Форматирование направления ветра
        function getWindDirection(deg) {
            const directions = ['С', 'ССВ', 'СВ', 'ВСВ', 'В', 'ВЮВ', 'ЮВ', 'ЮЮВ', 'Ю', 'ЮЮЗ', 'ЮЗ', 'ЗЮЗ', 'З', 'ЗСЗ', 'СЗ', 'ССЗ'];
            const index = Math.round(deg / 22.5);
            return directions[index % 16];
        }

        const windDirection = getWindDirection(windDeg);
        const recommendation = getRecommendation(temp, description);

        // Формирование HTML-таблицы
        resultContainer.innerHTML = `
            <div class="weather-info">
                <h3>Погода в городе: ${city}</h3>
                <table class="weather-table">
                    <tr>
                        <td><strong>Иконка погоды</strong></td>
                        <td><img src="https://openweathermap.org/img/wn/${iconCode}.png" alt="${description}" width="50" height="50"></td>
                    </tr>
                    <tr>
                        <td><strong>Температура воздуха</strong></td>
                        <td>${temp} °C</td>
                    </tr>
                    <tr>
                        <td><strong>Осадки/Состояние</strong></td>
                        <td>${description}</td>
                    </tr>
                    <tr>
                        <td><strong>Влажность</strong></td>
                        <td>${humidity} %</td>
                    </tr>
                    <tr>
                        <td><strong>Скорость ветра</strong></td>
                        <td>${windSpeed} м/с</td>
                    </tr>
                    <tr>
                        <td><strong>Направление ветра</strong></td>
                        <td>${windDirection}</td>
                    </tr>
                </table>
                <div class="recommendation">
                    <strong>Рекомендации:</strong> ${recommendation}
                </div>
            </div>
        `;
    }
    
    // Основная функция для Fetch-запроса
    async function getWeather() {
        const city = cityInput.value.trim();
        resultContainer.innerHTML = ''; // Очистка предыдущих результатов
        
        if (!city) {
            resultContainer.innerHTML = '<p class="error-message">Пожалуйста, введите название города.</p>';
            return;
        }

        // Формирование URL с параметрами: город, ключ, метрическая система, русский язык
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=ru`;
        
        try {
            // 1. Начало запроса и получение заголовков Response
            const response = await fetch(url);

            // Проверка HTTP-статуса (404, 500 и т.п.)
            if (!response.ok) { // response.ok == true для статусов 200-299 [cite: 202]
                if (response.status === 404) {
                    resultContainer.innerHTML = `<p class="error-message">Ошибка: Город "${city}" не найден (код 404).</p>`;
                } else {
                    resultContainer.innerHTML = `<p class="error-message">Ошибка HTTP: ${response.status} ${response.statusText}</p>`;
                }
                return;
            }

            // 2. Получение тела ответа и декодирование JSON
            const data = await response.json(); // [cite: 214]
            
            // Отображение данных
            displayWeather(data);

        } catch (error) {
            // Ошибка сети или другая ошибка, при которой fetch не смог выполнить запрос [cite: 198]
            resultContainer.innerHTML = `<p class="error-message">Произошла ошибка сети: ${error.message}</p>`;
        }
    }


    // 4. Обработчики событий
    fetchButton.addEventListener('click', getWeather);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            getWeather();
        }
    });

    // Автоматическое отображение примера для удобства
    cityInput.value = 'Minsk';
    getWeather();
}

// Запускаем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', createWeatherApp);