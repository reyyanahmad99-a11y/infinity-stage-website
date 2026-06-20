# Infinity Stage – Website

Statische Website (HTML/CSS/JS, kein Build-Schritt nötig) für die Infinity Stage GmbH. Die Seite ist als Lead-Magnet aufgebaut: Hauptziel ist, dass Besucher über das Formular im Abschnitt „Kontakt" ein kostenloses Beratungsgespräch anfragen.

## Dateien

```
index.html        Die eigentliche Website (eine Landingpage mit Sektionen)
impressum.html     Muster-Impressum (Pflichtangaben ergänzen!)
datenschutz.html   Muster-Datenschutzerklärung (Pflichtangaben ergänzen!)
css/style.css      Design (Farben, Layout, Animationen)
js/script.js       Navigation, Animationen, FAQ, Galerie, Formular-Versand
images/            Optimierte Fotos (jpg + webp, jeweils volle & kleine Größe)
```

## 1. Vor dem Live-Gang unbedingt erledigen

### Formular anschließen (Pflicht – sonst kommen keine Anfragen an)

Das Kontaktformular sendet aktuell noch nirgendwohin. Es ist für [Formspree](https://formspree.io) vorbereitet (kostenloser Plan reicht für den Start):

1. Auf formspree.io kostenlos registrieren, am besten mit `info@infinitystage.de`.
2. Ein neues Formular („New Form") anlegen und die Formular-ID kopieren (sieht aus wie `xabcwxyz`).
3. In [js/script.js](js/script.js) die Zeile

   ```js
   var FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
   ```

   anpassen und `YOUR_FORM_ID` durch die echte ID ersetzen.
4. Die erste Test-Anfrage über das Formular abschicken und in Formspree per E-Mail bestätigen (einmalig nötig).

Danach landet jede Anfrage direkt als E-Mail im Postfach. Solange `YOUR_FORM_ID` nicht ersetzt ist, zeigt das Formular eine Fehlermeldung statt zu senden, damit keine Anfragen verloren gehen.

### Rechtliche Pflichtangaben ergänzen

`impressum.html` und `datenschutz.html` sind **Muster-Texte** mit `[Platzhaltern in eckigen Klammern]` (z. B. Geschäftsführer, Handelsregisternummer, USt-ID, Hosting-Anbieter). Bitte ausfüllen und – da es sich um rechtlich bindende Texte handelt – von einem Anwalt/Steuerberater prüfen lassen, bevor die Seite live geht.

### Instagram-Link

Im Footer ist ein Instagram-Icon verlinkt, aber noch ohne Ziel (`href="#"`). In [index.html](index.html) suchen nach `TODO: echten Instagram-Link einfügen` und die echte URL eintragen.

### Telefonnummer & Adresse prüfen

Telefonnummer und Adresse wurden 1:1 von der bisherigen Website übernommen (Mühlenweg 141, 22844 Norderstedt / +49 177 31 88 363). Bitte kurz gegenprüfen, ob alles aktuell ist.

## 2. Inhalte anpassen

- **Texte**: direkt in `index.html` ändern, alles ist normaler, lesbarer HTML-Text auf Deutsch.
- **Bilder austauschen/ergänzen**: neue Fotos in `images/` legen. Für beste Ladezeiten am besten vorher komprimieren (z. B. mit [squoosh.app](https://squoosh.app), max. ~1600px breite Seite, JPEG-Qualität ~80 reicht für Web).
- **FAQ**: die sechs Fragen im Abschnitt `<section id="faq">` sind Startinhalte – bitte mit den tatsächlichen Antworten (genaue Kapazitäten, Vorlaufzeiten etc.) abgleichen.
- **Statistiken** (100+ Events, 100+ Kunden, 42 Sessions, 25 Partner) wurden von der bestehenden Seite übernommen – bei Bedarf in `index.html` im Abschnitt `<section class="stats">` aktualisieren.

## 3. Lokal ansehen

Einfach `index.html` per Doppelklick im Browser öffnen, oder für eine lokale Vorschau mit funktionierenden relativen Pfaden:

```bash
# Python (meist vorinstalliert)
python -m http.server 8080
# dann im Browser: http://localhost:8080
```

## 4. Hosting / Live schalten

Da es eine rein statische Seite ist, geht jedes einfache Webhosting oder:

- **Netlify** oder **Vercel**: Ordner per Drag & Drop hochladen – fertig, inkl. kostenlosem SSL.
- **GitHub Pages**: Repository erstellen, Dateien pushen, Pages aktivieren.
- **Klassisches Webhosting**: alle Dateien per FTP in das Stammverzeichnis (z. B. `httpdocs` oder `public_html`) hochladen.

Domain (z. B. infinitystage.de) anschließend beim Hosting-Anbieter auf das jeweilige Ziel verweisen.

## Design-Hinweise

- Farbschema: dunkles Anthrazit/Violett mit Gold-Akzenten, passend zur vorhandenen Eventfotografie (violette Beleuchtung, Kerzenlicht).
- Schriften: „Cormorant Garamond" (Überschriften, elegant/seriös) + „Inter" (Fließtext, gut lesbar), beide von Google Fonts geladen.
- Alle CTA-Buttons führen zum Formular im Abschnitt „Kontakt", inkl. einer mobilen Sticky-Leiste am unteren Bildschirmrand.
