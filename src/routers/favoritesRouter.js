const express = require('express');

const router = express.Router();
const { User, Party, Connect } = require('../../db/models');
const renderTemplate = require('../lib/renderTemplate');
const Favorites = require('../views/Favorites');

router.get('/', async (req, res) => {
  try {
    const userName = req.session.username;
    const currentUserId = await User.findOne({ where: { name: userName }, raw: true });
    const userId = currentUserId.id;
    const userPartiesConnect = await Connect.findAll({ where: { userId } });
    const parties = [];
    for (let i = 0; i < userPartiesConnect.length; i++) {
      const a = await Party.findOne({ raw: true, where: { id: userPartiesConnect[i].partyId } });
      parties.push(a);
    }
    renderTemplate(Favorites, { userName, parties }, res);
  } catch (error) {
    console.log('Ошибка', error);
  }
});

module.exports = router;
