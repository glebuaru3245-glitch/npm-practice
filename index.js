// Імпортуємо встановлений пакет lodash
const _ = require('lodash');

console.log("=== Перевірка роботи npm та пакета lodash ===");

// Створюємо масив із дублікатами
const numbers = [1, 2, 2, 3, 4, 4, 5, 5, 5, 6];

// Використовуємо функцію uniq з пакета lodash для фільтрації унікальних значений
const uniqueNumbers = _.uniq(numbers);

console.log("Оригінальний масив: ", numbers);
console.log("Очищений масив (унікальні числа):", uniqueNumbers);