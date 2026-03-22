function calculateDistancePythagoras(lat1, lon1, lat2, lon2) {
    const KM_PER_DEGREE_LAT = 111.32;

    // Длина 1 градуса долготы зависит от широты
    const avgLat = (lat1 + lat2) / 2;
    const KM_PER_DEGREE_LON = 111.32 * Math.cos(avgLat * Math.PI / 180);

    // Находим катеты "прямоугольника" в километрах
    const sideA = Math.abs(lat2 - lat1) * KM_PER_DEGREE_LAT;
    const sideB = Math.abs(lon2 - lon1) * KM_PER_DEGREE_LON;

    // Находим гипотенузу (диагональ)
    const distance = Math.sqrt(sideA ** 2 + sideB ** 2);

    return distance;
}

// Входные данные (Координаты)
const userLat = 55.7558; // Москва
const userLon = 37.6173;
const destLat = 59.9343; // Санкт-Петербург
const destLon = 30.3351;

// Расчет
const result = calculateDistancePythagoras(userLat, userLon, destLat, destLon);

// Вывод результата в консоль браузера
console.log(`Расстояние (Метод Пифагора): ${result.toFixed(2)} км`);
// Homework 4 completed