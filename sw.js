/*
  Guarda os arquivos do app no celular para ele abrir sem internet.
  Ao publicar uma mudança, aumente o número da versão.
*/
const VERSAO = "outra-rotina-v1";
const ARQUIVOS = [
  "./", "index.html", "css/estilo.css", "js/conteudo.js", "js/app.js",
  "manifest.webmanifest", "icones/icone-192.png", "icones/icone-512.png",
  "icones/favicon.svg", "marca/simbolo-positivo.svg", "marca/simbolo-negativo.svg",
  "marca/logo-positivo.png", "marca/logo-negativo.png",
  "fontes/inter-400.woff2", "fontes/inter-600.woff2", "fontes/montserrat-700.woff2", "fontes/montserrat-800.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes.filter(n => n !== VERSAO).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

/* Tenta a internet primeiro (versão mais nova). Sem internet, usa a cópia guardada. */
self.addEventListener("fetch", e => {
  const mesmoSite = new URL(e.request.url).origin === location.origin;
  if (e.request.method !== "GET" || !mesmoSite) return;
  e.respondWith(
    fetch(e.request).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
  );
});
