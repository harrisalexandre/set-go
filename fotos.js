// fotos que a própria pessoa tira dos aparelhos: ficam só neste celular, no tamanho original
const MINHAS = {};
const banco = () => new Promise((ok, erro) => {
  const r = indexedDB.open('setgo', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('fotos');
  r.onsuccess = () => ok(r.result);
  r.onerror = () => erro(r.error);
});
async function mexer(modo, fazer) {
  const db = await banco();
  return new Promise((ok, erro) => {
    const t = db.transaction('fotos', modo), r = fazer(t.objectStore('fotos'));
    t.oncomplete = () => ok(r.result);
    t.onabort = () => erro(t.error);
  });
}
function mostrar(id, arquivo) {
  if (MINHAS[id]) URL.revokeObjectURL(MINHAS[id]);
  if (arquivo) MINHAS[id] = URL.createObjectURL(arquivo); else delete MINHAS[id];
}
async function guardarFoto(id, arquivo) { await mexer('readwrite', s => s.put(arquivo, id)); mostrar(id, arquivo); }
async function apagarFoto(id) { await mexer('readwrite', s => s.delete(id)); mostrar(id); }
async function carregarFotos() {
  for (const id of await mexer('readonly', s => s.getAllKeys())) mostrar(id, await mexer('readonly', s => s.get(id)));
}
