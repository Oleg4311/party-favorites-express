const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const {
  sequelize, User, Party, Connect,
} = require('../db/models');

let server;
let base;

// Мини-клиент с cookie; перенаправления не выполняются, чтобы их проверять.
function client() {
  let cookie = '';
  return async (method, path, body) => {
    const response = await fetch(base + path, {
      method,
      redirect: 'manual',
      headers: { 'Content-Type': 'application/json', ...(cookie && { cookie }) },
      body: body && JSON.stringify(body),
    });
    const set = response.headers.get('set-cookie');
    if (set) [cookie] = set.split(';');
    return response;
  };
}

async function signedUp(email, name = email.split('@')[0]) {
  const send = client();
  const response = await send('POST', '/signup', { name, email, password: 'test-password' });
  assert.equal(response.status, 200);
  return send;
}

async function createParty(send, partyName) {
  const fields = { partyName, location: 'Тестовый адрес', description: 'Тестовое описание' };
  assert.equal((await send('POST', '/createparty', fields)).status, 302);
  return Party.findOne({ where: { partyName }, raw: true });
}

test.before(async () => {
  await new Promise((resolve) => { server = app.listen(0, '127.0.0.1', resolve); });
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  server.closeAllConnections();
  server.close();
  await sequelize.close();
});

test('регистрация хеширует пароль и отклоняет повторный email', async () => {
  await signedUp('carol@example.test');
  const user = await User.findOne({ where: { email: 'carol@example.test' }, raw: true });
  assert.notEqual(user.password, 'test-password');
  const again = await client()('POST', '/signup', { name: 'x', email: 'carol@example.test', password: 'x' });
  assert.equal(again.status, 409);
});

test('вход проверяет пароль', async () => {
  await signedUp('dave@example.test');
  const send = client();
  const bad = await send('POST', '/signin', { email: 'dave@example.test', password: 'wrong' });
  assert.equal(bad.status, 401);
  assert.equal((await send('GET', '/favorites')).status, 302);
  const good = await send('POST', '/signin', { email: 'dave@example.test', password: 'test-password' });
  assert.equal(good.status, 200);
  assert.equal((await send('GET', '/favorites')).status, 200);
});

test('гость не может создавать вечеринки и менять избранное', async () => {
  const guest = client();
  assert.equal((await guest('GET', '/')).status, 200);
  assert.equal((await guest('GET', '/createparty')).status, 302);
  assert.equal((await guest('POST', '/createparty', {})).status, 401);
  assert.equal((await guest('POST', '/add', { id: 1 })).status, 401);
  assert.equal((await guest('DELETE', '/delete', { id: 1 })).status, 401);
});

test('форма создания сохраняет все поля и не принимает пустые', async () => {
  const send = await signedUp('erin@example.test');
  const html = await (await send('GET', '/createparty')).text();
  ['partyName', 'location', 'description'].forEach((name) => assert.ok(html.includes(`name="${name}"`)));
  const empty = await send('POST', '/createparty', { partyName: 'a', location: ' ', description: 'b' });
  assert.equal(empty.status, 400);
  const party = await createParty(send, '<b>Праздник</b>');
  assert.equal(party.location, 'Тестовый адрес');
  assert.equal(party.description, 'Тестовое описание');
  const page = await (await send('GET', `/party/${party.id}`)).text();
  assert.ok(page.includes('&lt;b&gt;Праздник'));
  assert.equal((await send('GET', '/party/999999')).status, 404);
  assert.equal((await send('GET', '/party/abc')).status, 404);
});

test('избранное: добавление отвечает, не дублируется и удаляется', async () => {
  const send = await signedUp('frank@example.test');
  const party = await createParty(send, 'Избранная');
  const where = { partyId: party.id };
  assert.equal((await send('POST', '/add', { id: party.id })).status, 200);
  assert.equal((await send('POST', '/add', { id: party.id })).status, 200);
  assert.equal(await Connect.count({ where }), 1);
  assert.ok((await (await send('GET', '/favorites')).text()).includes('Избранная'));
  assert.equal((await send('POST', '/add', { id: 999999 })).status, 404);
  assert.equal((await send('DELETE', '/delete', { id: party.id })).status, 200);
  assert.equal(await Connect.count({ where }), 0);
});

test('избранное принадлежит пользователю, а не его имени', async () => {
  const first = await signedUp('g1@example.test', 'Тёзка');
  const second = await signedUp('g2@example.test', 'Тёзка');
  const party = await createParty(first, 'Личная');
  await first('POST', '/add', { id: party.id });
  assert.ok(!(await (await second('GET', '/favorites')).text()).includes('Личная'));
  assert.equal((await second('DELETE', '/delete', { id: party.id })).status, 404);
  assert.equal(await Connect.count({ where: { partyId: party.id } }), 1);
});

test('после выхода закрытые страницы недоступны', async () => {
  const send = await signedUp('heidi@example.test');
  assert.equal((await send('GET', '/logout')).status, 302);
  assert.equal((await send('GET', '/favorites')).status, 302);
});
