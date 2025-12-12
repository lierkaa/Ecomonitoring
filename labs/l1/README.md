# Лабораторна робота 1  
Створення REST API на Express.js та MongoDB — Варіант 2: Water Quality API

---

## Мета
Реалізувати серверну частину застосунку для моніторингу якості води з використанням Node.js, Express.js та MongoDB. Організувати роботу з даними через CRUD-операції та модульну архітектуру (config, controllers, routes, model).

---

## Використані технології
- Node.js
- Express.js
- MongoDB (локально)
- Mongoose
- Архітектура: `config` / `controllers` / `routes` / `model`

---

## Структура проєкту
```bash
.
├── config.js              # Підключення до MongoDB
├── index.js               # Точка входу, налаштування Express
├── controllers/
│   └── waterController.js # CRUD-логіка для моделі Water
├── model/
│   └── Water.js           # Mongoose-модель якості води
└── routes/
    └── water.js           # Маршрути /api/water
```

Модель даних (Water)
```js
{
  region: String,       // Регіон / область
  ph: Number,           // pH води
  hardness: Number,     // Жорсткість
  contaminated: Boolean // Чи є забруднення (true/false)
}
```

---

## Вимоги
- Встановлений Node.js
- Встановлена та запущена MongoDB
- Доступ до командного рядка (терміналу)

---

## Підключення до бази даних
У `config.js` використовується:
```js
mongoose.connect('mongodb://127.0.0.1:27017/water_db');
```
Після старту сервера база `water_db` створюється автоматично при першому записі.

---

## Налаштування та запуск
1. Перейти в папку проєкту:
```bash
cd l1
# або
cd lab1_water
```
2. Встановити залежності:
```bash
npm install
# або за потреби:
npm install express mongoose
```
3. Переконатися, що запущена MongoDB:
```bash
mongod
# або
sudo systemctl start mongod
```
4. Запустити сервер:
```bash
node index.js
```
Сервер буде доступний за адресою: http://localhost:4000

---

## REST API — ендпоінти
Базовий префікс: `/api/water`

1) Створити запис (CREATE)  
POST /api/water  
Body (JSON):
```json
{
  "region": "Lviv",
  "ph": 7.1,
  "hardness": 5,
  "contaminated": false
}
```

2) Отримати всі записи (READ ALL)  
GET /api/water  
Відповідь:
```json
[
  {
    "_id": "…",
    "region": "Lviv",
    "ph": 7.1,
    "hardness": 5,
    "contaminated": false,
    "__v": 0
  }
]
```

3) Оновити запис (UPDATE)  
PUT /api/water/:id  
Body (JSON):
```json
{
  "region": "Lviv",
  "ph": 6.8,
  "hardness": 7,
  "contaminated": true
}
```

4) Видалити запис (DELETE)  
DELETE /api/water/:id  
Приклад відповіді:
```json
{
  "status": "removed"
}
```

---

## Приклади тестування через curl
Створення запису:
```bash
curl -X POST http://localhost:4000/api/water \
  -H "Content-Type: application/json" \
  -d '{
    "region": "Lviv",
    "ph": 7.1,
    "hardness": 5,
    "contaminated": false
  }'
```

Отримання всіх записів:
```bash
curl http://localhost:4000/api/water
```

Оновлення запису:
```bash
curl -X PUT http://localhost:4000/api/water/<ID_ДОКУМЕНТА> \
  -H "Content-Type: application/json" \
  -d '{
    "region": "Lviv",
    "ph": 6.8,
    "hardness": 7,
    "contaminated": true
  }'
```

Видалення запису:
```bash
curl -X DELETE http://localhost:4000/api/water/<ID_ДОКУМЕНТА>
```

---

## Висновки
- Створено модульну структуру серверної частини (config / model / controllers / routes).
- Реалізовано REST API для моніторингу якості води.
- Налаштовано підключення до MongoDB через Mongoose.
- Виконано повний набір CRUD-операцій та наведено приклади тестування.
