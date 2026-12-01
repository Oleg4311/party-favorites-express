const router = require('express').Router();
const { Party } = require('../../db/models');
const renderTemplate = require('../lib/renderTemplate');
const CreateParty = require('../views/CreateParty');
const { wrap, text } = require('../lib/http');

router.get('/', (req, res) => {
  renderTemplate(CreateParty, { userName: req.session.user.name }, res);
});

router.post('/', wrap(async (req, res) => {
  const partyName = text(req.body.partyName);
  const location = text(req.body.location);
  const description = text(req.body.description);
  if (!partyName || !location || !description) {
    res.status(400);
    return renderTemplate(CreateParty, { userName: req.session.user.name, error: 'Заполните все поля' }, res);
  }
  await Party.create({ partyName, location, description });
  return res.redirect('/');
}));

module.exports = router;
