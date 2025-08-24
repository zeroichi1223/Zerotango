self.addEventListener("install", e => {
  console.log("Service Worker installed");
});

self.addEventListener("fetch", e => {
  // キャッシュ処理を追加する場合はここに書く
});