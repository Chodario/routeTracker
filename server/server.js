const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const routeRoutes = require('./routes/routeRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/routes', routeRoutes);

app.get ('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running.' });
})

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
})

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});