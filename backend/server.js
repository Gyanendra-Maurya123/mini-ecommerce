const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const authRoutes = require('./routes/auth');
const itemsRoutes = require('./routes/items');
const cartRoutes = require('./routes/cart');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/items', itemsRoutes);
app.use('/cart', cartRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server running on', PORT));
