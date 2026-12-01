const router = require('express').Router();
const { User, Party } = require('../../db/models');
const renderTemplate = require('../lib/renderTemplate');
const Favorites = require('../views/Favorites');
const { wrap } = require('../lib/http');

router.get('/', wrap(async (req, res) => {
  const { id, name } = req.session.user;
  const parties = await Party.findAll({
    include: { model: User, where: { id }, attributes: [] },
    order: [['id', 'ASC']],
  });
  renderTemplate(Favorites, { userName: name, parties: parties.map((p) => p.get({ plain: true })) }, res);
}));

module.exports = router;
