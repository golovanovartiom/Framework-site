ФРЕЙМВОРК: React 18.3.1 (сборка UMD, подключается обычным <script>, сборщик не нужен)

Сайт работает и без этих файлов: если их нет в этой папке, index.html сам
подключит React из интернета (cdnjs). Чтобы сайт работал без интернета,
скачайте два файла и положите их в эту папку под ТОЧНО такими именами:

  1) react.production.min.js
     https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js

  2) react-dom.production.min.js
     https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js

Как скачать: откройте ссылку в браузере, нажмите Ctrl+S (Сохранить как)
и сохраните файл в эту папку. Или в терминале, из папки framework:

  curl -O https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js
  curl -O https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js

Как они подключены: в index.html, блок «1. Фреймворк React».
Сначала грузятся эти файлы, при ошибке подключается CDN.
