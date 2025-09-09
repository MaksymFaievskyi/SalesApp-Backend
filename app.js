const express = require('express');
const cors = require('cors');
const swaggerDocs = require('./swagger');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const dealRoutes = require('./routes/deal.routes');
const userRoutes = require('./routes/user.router');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/users', userRoutes);
swaggerDocs(app);

app.get('/', (req, res) => {
    res.send('API is running');
});

module.exports = app;