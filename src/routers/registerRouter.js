const bcrypt = require('bcrypt');
const router = require('express').Router();
const renderTemplate = require('../lib/renderTemplate');
const SignUp = require('../views/SignUp');
const { User } = require('../../db/models');
const { wrap, text, startSession } = require('../lib/http');

router.get('/', (req, res) => renderTemplate(SignUp, {}, res));

router.post('/', wrap(async (req, res) => {
  const name = text(req.body.name);
  const email = text(req.body.email);
  const password = String(req.body.password || '');
  if (!name || !email || !password) return res.status(400).json({ error: 'Заполните все поля' });
  let user;
  try {
    user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  } catch (error) {
    if (error.name !== 'SequelizeUniqueConstraintError') throw error;
    return res.status(409).json({ error: 'Указанный email уже используется' });
  }
  await startSession(req, { user: { id: user.id, name: user.name } });
  return res.sendStatus(200);
}));

module.exports = router;
