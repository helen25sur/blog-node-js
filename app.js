const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const authRouter = require('./routes/auth');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Activate EJS view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(authRouter);

app.use(function (error, req, res, next) {
  console.log(error);
  res.status(500).send({message: error.message});
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});