NILS BRAUCHT BUZZCUT – VERCEL EDITION

WAS NEU IST
- Alle Besucher lesen und schreiben dieselben Stimmen in einer Postgres-Datenbank.
- Die öffentliche Liste zeigt jeden Eintrag als „Ja“, auch wenn intern „Nein“ gespeichert wurde.
- Begründungen sind nur über die geschützte Admin-API abrufbar.
- Dev Access nutzt ein HttpOnly-Session-Cookie; das Passwort steht nicht im Browser-Code.
- Die öffentliche Liste aktualisiert sich automatisch alle 10 Sekunden.

EINRICHTUNG
1. Lade diesen kompletten Ordner als Vercel-Projekt hoch (oder pushe ihn zu GitHub und importiere das Repository).
2. In Vercel: Storage/Marketplace bzw. Integrations → Neon → Install / Create database. Verbinde die Datenbank mit diesem Projekt.
3. Prüfe, dass Vercel eine Umgebungsvariable DATABASE_URL (alternativ POSTGRES_URL) für Production gesetzt hat.
4. In Project → Settings → Environment Variables diese Variablen hinzufügen:
   DEV_PASSWORD = Nilsbrauchteinbuzzcut!
   SESSION_SECRET = ein langer zufälliger geheimer Wert (mindestens 32 zufällige Zeichen)
   Gilt für Production (und Preview, falls du dort testen willst).
5. Neu deployen. Beim ersten API-Aufruf wird die Tabelle „votes“ automatisch angelegt.
6. Website öffnen und abstimmen. Alle Besucher sehen danach dieselben Stimmen.

WICHTIG
- Das frühere Passwort war im alten HTML sichtbar. Es ist jetzt nur serverseitig konfiguriert.
- Begründungen werden nicht öffentlich ausgeliefert; nur die Admin-API liefert sie nach gültigem Login.
- „Nein“ bleibt intern als Nein gespeichert, wird öffentlich aber absichtlich als Ja angezeigt.
- Für echten Schutz vor Spam/Bot-Abstimmungen sollte später noch Rate-Limiting oder CAPTCHA ergänzt werden.
- Neon ist ein Datenbankanbieter im Vercel Marketplace; Vercel Postgres als eigenes Produkt wurde eingestellt.
