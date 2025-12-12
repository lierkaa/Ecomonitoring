const express = require('express');
const cors = require('cors');
const connect = require('./config');

const app = express();
app.use(cors());
connect();

app.use(express.json());
app.use('/api/water', require('./routes/water'));
app.use('/api/water/mixing', require('./routes/waterMixing'));

app.listen(4000, () => console.log('Running on 4000'));
