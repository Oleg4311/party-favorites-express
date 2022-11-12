const express = require('express');

const router = express.Router();
const { Party } = require('../../db/models');
const renderTemplate = require('../lib/renderTemplate');
const CreateParty = require('../views/CreateParty');

router.get('/', (req, res) => {
  try {
    const userName = req.session?.username;
    if (userName) {
      const wrong = 'Пожалуйста заполните все поля. Незаполнение всех полей и отправки формы вас вернёт на главную страницу!';
      renderTemplate(CreateParty, { userName, wrong }, res);
    }
  } catch (error) {
    console.log('Ошибка:', error);
  }
});

router.post('/', async (req, res) => {
  const {
    partyName, location, description,
  } = req.body;
  try {
    if (partyName !== '' && location !== '' && description !== '') {
      await Party.create({
        partyName, location, description,
      });
      res.redirect('/');
    } else {
      res.redirect('/');
    }
  } catch (error) {
    res.send(`Error ----> ${error}`);
  }
});

module.exports = router;
