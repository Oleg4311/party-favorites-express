const router = require('express').Router();
const { Connect, Party } = require('../../db/models');
const { wrap, parseId } = require('../lib/http');

router.post('/', wrap(async (req, res) => {
  const partyId = parseId(req.body.id);
  if (!partyId || !(await Party.findByPk(partyId))) {
    return res.status(404).json({ error: 'Вечеринка не найдена' });
  }
  await Connect.findOrCreate({ where: { userId: req.session.user.id, partyId } });
  return res.json({ added: 'OK' });
}));

module.exports = router;
