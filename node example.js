const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Ортаны баптау
app.use(cors());
app.use(bodyParser.json());

// Тапсырыстарды сақтауға арналған уақытша массив (дерекқор орнына)
let orders = [];

// 1. Тапсырыс қабылдау (POST)
app.post('/api/order', (req, res) => {
    const newOrder = {
        id: orders.length + 1,
        user: req.body.user,
        amount: req.body.amount,
        date: new Date()
    };
    orders.push(newOrder);
    console.log("Жаңа тапсырыс келді:", newOrder);
    res.status(201).send({ message: "Тапсырыс сәтті сақталды!" });
});

// 2. Барлық тапсырыстарды көру (GET)
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

app.listen(PORT, () => {
    console.log(`Сервер жұмыс істеп тұр: http://localhost:${PORT}`);
});