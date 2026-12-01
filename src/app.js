require('dotenv').config();
require('@babel/register');
const path = require('path');
const express = require('express');
const morgan = require('morgan');
const sessionMiddleware = require('./lib/session');

const allParties = require('./routers/allPartiesRouter');
const party = require('./routers/partyRouter');
const createParty = require('./routers/createPartyRouter');
const registerRouter = require('./routers/registerRouter');
const loginRouter = require('./routers/loginRouter');
const logoutRouter = require('./routers/logoutRouter');
const favorites = require('./routers/favoritesRouter');
const addParty = require('./routers/addPartyRouter');
const deletePartyFav = require('./routers/deletePartyRouter');
const { requireAuth } = require('./middlewares/auth');
const { sequelize } = require('../db/models');

const app = express();

if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, '../public/')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(sessionMiddleware('Parties'));

app.use('/', allParties);
app.use('/party', requireAuth, party);
app.use('/createparty', requireAuth, createParty);
app.use('/favorites', requireAuth, favorites);
app.use('/add', requireAuth, addParty);
app.use('/delete', requireAuth, deletePartyFav);
app.use('/signup', registerRouter);
app.use('/signin', loginRouter);
app.use('/logout', logoutRouter);

app.use((error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);
  return res.status(error.status || 500).json({ error: 'Не удалось выполнить запрос' });
});

async function start() {
  const port = process.env.PORT || 3000;
  await sequelize.authenticate();
  app.listen(port, () => console.log(`Сервер запущен на порту ${port}`));
}

if (require.main === module) {
  start().catch((error) => {
    console.error('Не удалось запустить приложение:', error.message);
    process.exit(1);
  });
}

module.exports = app;
