require('dotenv').config();
require('@babel/register');
const path = require('path');
const express = require('express');
const morgan = require('morgan');
const session = require('express-session');
const FileStore = require('session-file-store')(session);

const allParties = require('./routers/allPartiesRouter');
const party = require('./routers/partyRouter');
const CreateParty = require('./routers/createPartyRouter');
const registerRouter = require('./routers/registerRouter');
const loginRouter = require('./routers/loginRouter');
const logoutRouter = require('./routers/logoutRouter');
const Favorites = require('./routers/favoritesRouter');
const addParty = require('./routers/addPartyRouter');
const deletePartyFav = require('./routers/deletePartyRouter');
const cors = require('./middlewares/cors');

const { PORT } = process.env;
const { sequelize } = require('../db/models');

const app = express();

app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, '../public/')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  name: 'Parties',
  store: new FileStore(),
  secret: process.env.SECRET || 'change-me',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false },
}));

app.use('/', allParties);
app.use('/party', cors, party);
app.use('/createparty', cors, CreateParty);
app.use('/favorites', cors, Favorites);
app.use('/add', cors, addParty);
app.use('/delete', cors, deletePartyFav);
app.use('/signup', registerRouter);
app.use('/signin', loginRouter);
app.use('/logout', cors, logoutRouter);

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    console.log('Database is connected!');
  } catch (error) {
    console.error('Database is not connected!', error.message);
  }
  console.log(`Server is started on ${PORT} port!`);
});
