const express = require('express');

const router = express.Router();

const { Party } = require('../../db/models');

const renderTemplate = require('../lib/renderTemplate');

const Main = require('../views/Main');

router.get('/', async (req, res) => {
  try {
    const userName = req.session?.username;
    const parties = await Party.findAll({ raw: true });
    renderTemplate(Main, { parties, userName }, res);
  } catch (error) {
    console.log('Ошибка:', error);
  }
});

module.exports = router;
