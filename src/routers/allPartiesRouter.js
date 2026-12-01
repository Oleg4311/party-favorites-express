const router = require('express').Router();
const { Party } = require('../../db/models');
const renderTemplate = require('../lib/renderTemplate');
const Main = require('../views/Main');
const { wrap } = require('../lib/http');

router.get('/', wrap(async (req, res) => {
  const parties = await Party.findAll({ order: [['id', 'ASC']], raw: true });
  renderTemplate(Main, { parties, userName: req.session.user?.name }, res);
}));

module.exports = router;
