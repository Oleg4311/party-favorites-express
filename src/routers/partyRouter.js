const router = require('express').Router();
const { Party } = require('../../db/models');
const renderTemplate = require('../lib/renderTemplate');
const PartyPage = require('../views/Party');
const { wrap, parseId } = require('../lib/http');

router.get('/:id', wrap(async (req, res) => {
  const id = parseId(req.params.id);
  const party = id ? await Party.findByPk(id, { raw: true }) : null;
  if (!party) return res.status(404).send('Вечеринка не найдена');
  return renderTemplate(PartyPage, { party, userName: req.session.user.name }, res);
}));

module.exports = router;
