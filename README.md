# Kühlschrank-Koch

Web-App fürs Handy: Kühlschrank fotografieren, drei Gerichte vorschlagen lassen, Schritt für Schritt kochen.
Nutzt Supabase-Projekt und Login des Familienkalenders mit.
„Fehlendes für Bring!“ bereitet einen verschlüsselten Link vor. Erst „In Bring! öffnen“ übergibt ihn an den Bring!-Import. Alternativ einzeln oder gesammelt kopieren.
Wer den Link hat, kann die fehlenden Zutaten samt Mengen 10 Minuten abrufen. Bereits importierte Daten können in Bring! verbleiben.
Die Edge Function kitchen-bring prüft beim POST den Login und die Familienmitgliedschaft selbst. GET benötigt den gültigen verschlüsselten Link. Deployment mit supabase functions deploy kitchen-bring --no-verify-jwt. Keine neue Tabelle nötig.
Die Einkaufsliste des Familienkalenders bleibt unberührt.

- `index.html`, `stil.css`, `app.js`: Oberfläche. `daten.js`: Anmeldung, Speichern, Abgleich.
- `supabase/setup.sql`: neue Tabellen (`kitchen_*`), einmal im SQL Editor ausführen.
- `supabase/functions/kitchen-ai/index.ts`: Edge Function `kitchen-ai`, "Verify JWT" aus (prüft Login und Familie selbst).
  Secret `ANTHROPIC_API_KEY`, optional `KITCHEN_LIMIT_USD` (Standard 5 Dollar im Monat).
- Alle Dateien liegen statisch auf einem HTTPS-Server, kein Build nötig. Nach Änderungen `CACHE` in `sw.js` hochzählen.

Geheime Schlüssel und Vorratsdaten gehören nicht in dieses Verzeichnis.
