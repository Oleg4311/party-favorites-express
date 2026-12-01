const router = require('express').Router();
const { Connect } = require('../../db/models');
const { wrap, parseId } = require('../lib/http');

router.delete('/', wrap(async (req, res) => {
  const partyId = parseId(req.body.id);
  const removed = partyId
    ? await Connect.destroy({ where: { userId: req.session.user.id, partyId } })
    : 0;
  if (!removed) return res.status(404).json({ error: 'В избранном такой вечеринки нет' });
  return res.json({ destroy: 'OK' });
}));

module.exports = router;
