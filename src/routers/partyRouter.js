const express = require('express');

const router = express.Router();

const { Party, Comment, User } = require('../../db/models');

const renderTemplate = require('../lib/renderTemplate');

const PartyComponent = require('../views/Party');

router.get('/:id', async (req, res) => {
  const userName = req.session?.username;
  const { id } = req.params;

  try {
    const currentUser = await User.findOne({ where: { name: userName }, raw: true });
    const party = await Party.findOne({ where: { id } });
    renderTemplate(PartyComponent, { party, userName, currentUser }, res);
  } catch (error) {
    console.log('Ошибка:', error);
  }
});

module.exports = router;
