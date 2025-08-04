function greetingWithWeather(name, weather) {
    if (weather === "sunny") {
        return `Chào ${name}! Hôm nay trời nắng tuyệt vời!`;
    } else if (weather === "rainy") {
        return `Chào ${name}! Hôm nay trời mưa, hãy mang theo ô!`;
    } else {
        return `Chào ${name}! Hôm nay thời tiết không xác định.`;
    }   
}

// Example usage
console.log(greetingWithWeather("An", "sunny"));
console.log(greetingWithWeather("Bình", "rainy"));
console.log(greetingWithWeather("Cường", "cloudy"));