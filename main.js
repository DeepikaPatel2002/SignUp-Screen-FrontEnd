
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db-connection');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', userRoutes);

sequelize.sync({ alter: false })
  .then(() => console.log("Database synced"))
  .catch(err => console.error(err));

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
