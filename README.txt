Nevím, na co koukat

Spuštění: dvakrát klikni na index.html.

Plakáty a informace o filmech jsou předem stažené v souboru plakaty.js.
Vlastní klíč k TMDB je potřeba jen pro plakáty k ručně přidaným filmům.
Klíč i seznamy zůstávají uložené v prohlížeči, ve kterém aplikaci otevřeš.
Když vymažeš data prohlížeče, složku přesuneš nebo přejmenuješ, seznamy mohou zmizet.
Zálohu stáhneš v aplikaci přes Nastavení.

Film dne (ikona kalendáře): jeden film na den podle toho, co máš oblíbené, chtěné a odmítnuté.

Ovládání
  doprava / šipka vpravo   chci vidět
  doleva / šipka vlevo     nechci vidět
  dolů / šipka dolů        viděl jsem
  nahoru nebo klepnutí     více informací (šipka nahoru)
  Backspace                vrátit poslední

Soubory
  index.html    stránka
  styl.css      vzhled
  ikona*        ikony, nahled.jpg je obrázek při sdílení odkazu
  manifest.webmanifest  název a ikona po přidání na plochu telefonu
  filmy.js      seznam filmů, další přidáš jako nový řádek
  aplikace.js   ovládání a načítání z TMDB
  filmy-tmdb.js další filmy z TMDB, vytváří se automaticky
  paho-mqtt.min.js knihovna Eclipse Paho (licence EPL) pro vybírání ve dvou
  plakaty.js    odkazy na plakáty, vytváří se automaticky
  info/         popisy a herci, vytváří se automaticky
  scripts/plakaty.mjs            stahování dat z TMDB
  .github/workflows/plakaty.yml  spouští stahování každý měsíc a po změně filmy.js
                                 (klíč čte z tajného údaje repozitáře TMDB_KEY)

Aplikace používá TMDB a rozhraní TMDB API, ale není společností TMDB schválena ani certifikována.
