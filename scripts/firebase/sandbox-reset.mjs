import { ServerValue } from 'firebase-admin/database';
import { giftRecord, SEED_GIFTS } from './gifts-seed.mjs';
import { connect, fail, ROOT } from './lib.mjs';

const SANDBOX_LOGIN = { email: 'casal@exemplo.com', password: 'senha-12345' };

const reachable = await fetch('http://127.0.0.1:9000/', { signal: AbortSignal.timeout(3000) }).then(
  () => true,
  () => false
);
if (!reachable) fail('os emuladores não estão no ar. Use "yarn sandbox" (sobe tudo) ou rode "yarn emulators" antes.');

const { db, auth } = connect({ emulator: true });

await db.ref('/').remove();
const { users } = await auth.listUsers(1000);
if (users.length) await auth.deleteUsers(users.map((user) => user.uid));

const user = await auth.createUser({ ...SANDBOX_LOGIN, emailVerified: true });
await db.ref(`${ROOT}/admins/${user.uid}`).set(true);
for (const [index, gift] of SEED_GIFTS.entries())
  await db.ref(`${ROOT}/gifts/${gift[0]}`).set(giftRecord(gift, index, ServerValue.TIMESTAMP));

const EXTRA_GIFTS = [
  ['edredom', 'Edredom casal', 249.9],
  ['lencois', 'Jogo de lençóis', 179.9],
  ['aspirador', 'Aspirador de pó', 329],
  ['ferro', 'Ferro de passar', 139.9],
  ['espremedor', 'Espremedor de frutas', 89.9],
  ['tabua', 'Tábua de carnes', 59.9]
];
for (const [index, gift] of EXTRA_GIFTS.entries()) {
  await db.ref(`${ROOT}/gifts/${gift[0]}`).set(giftRecord(gift, SEED_GIFTS.length + index, ServerValue.TIMESTAMP));
}

const RESERVATIONS = [
  [
    'tacas',
    {
      name: 'Maria Souza',
      whatsapp: '73991278761',
      email: 'maria@exemplo.com',
      message: 'Parabéns pela casa nova! Com carinho.',
      anonymous: false
    }
  ],
  ['airfryer', { name: 'João Pereira', whatsapp: '7332123456', anonymous: true }]
];
for (const [giftId, reservation] of RESERVATIONS) {
  await db.ref(`${ROOT}/reservations/${giftId}`).set({ ...reservation, createdAt: ServerValue.TIMESTAMP });
  await db.ref(`${ROOT}/gifts/${giftId}/reserved`).set(true);
}

console.log('\n┌─ SANDBOX pronto (emulador local: nada aqui chega ao banco real)');
console.log(`│  ${SEED_GIFTS.length + EXTRA_GIFTS.length} presentes de exemplo (${RESERVATIONS.length} já reservados) · painel em /admin`);
console.log(`│  login: ${SANDBOX_LOGIN.email}  senha: ${SANDBOX_LOGIN.password}`);
console.log('└─ os dados somem ao encerrar (Ctrl+C) e voltam zerados na próxima vez\n');
await db.app.delete();
