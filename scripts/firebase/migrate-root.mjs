import { isDeepStrictEqual } from 'node:util';
import { connect, fail, printBanner, readArgs, ROOT } from './lib.mjs';

const OLD_ROOT = 'chaCasaNova';

const { values } = readArgs({ 'remove-old': { type: 'boolean', default: false } });
const connection = connect(values);
printBanner(connection, values.apply);

const count = (node) => Object.keys(node ?? {}).length;
const summary = (data) => `${count(data?.gifts)} presentes · ${count(data?.admins)} administradores`;

const oldData = (await connection.db.ref(OLD_ROOT).get()).val();
const newData = (await connection.db.ref(ROOT).get()).val();
console.log(`/${OLD_ROOT} (antigo): ${oldData ? summary(oldData) : 'vazio'}`);
console.log(`/${ROOT} (novo):       ${newData ? summary(newData) : 'vazio'}\n`);

if (values['remove-old']) {
  if (!oldData) {
    console.log('O prefixo antigo já está vazio. Nada a apagar.');
  } else if (!isDeepStrictEqual(oldData, newData)) {
    fail(`/${ROOT} não é idêntico a /${OLD_ROOT}; rode primeiro a cópia (--apply) e confira. Nada foi apagado`);
  } else if (values.apply) {
    await connection.db.ref(OLD_ROOT).remove();
    console.log(`Apagado: /${OLD_ROOT}. Os dados vivem só em /${ROOT}.`);
  } else {
    console.log(`Simulação: /${OLD_ROOT} é idêntico a /${ROOT} e seria apagado. Rode de novo com --apply.`);
  }
} else if (!oldData) {
  console.log(newData ? 'Nada a copiar: o prefixo antigo está vazio e o novo já tem dados.' : 'Nada a copiar: os dois estão vazios.');
} else if (isDeepStrictEqual(oldData, newData)) {
  console.log('Nada a copiar: o novo já é idêntico ao antigo.');
} else if (newData) {
  fail(`/${ROOT} já tem dados diferentes de /${OLD_ROOT}; não vou sobrescrever. Confira os dois antes de continuar`);
} else if (values.apply) {
  await connection.db.ref(ROOT).set(oldData);
  const copy = (await connection.db.ref(ROOT).get()).val();
  if (!isDeepStrictEqual(copy, oldData)) fail('a cópia não ficou idêntica ao original; confira o banco antes de continuar');
  console.log(`Copiado e conferido: /${ROOT} tem ${summary(copy)}. O prefixo antigo (/${OLD_ROOT}) continua intacto.`);
} else {
  console.log(`Simulação: seria copiado para /${ROOT}: ${summary(oldData)}. Rode de novo com --apply.`);
}

await connection.db.app.delete();
