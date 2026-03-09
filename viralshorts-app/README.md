# ViralShorts - Shotlist Generator

## Live in 5 minuten

### Stap 1: Anthropic API Key
1. Ga naar https://console.anthropic.com
2. Maak een account aan en genereer een API key
3. Bewaar deze key (begint met `sk-ant-...`)

### Stap 2: Upload naar GitHub
1. Ga naar https://github.com/new
2. Naam: `viralshorts-shotlist` (of wat je wilt)
3. Klik "Create repository"
4. Klik "uploading an existing file"
5. Sleep ALLE bestanden uit deze map erin
6. Klik "Commit changes"

**Mapstructuur moet er zo uitzien:**
```
app/
  api/
    generate/
      route.js        ← Server-side AI proxy
  globals.css         ← Styling
  layout.js           ← HTML wrapper
  page.js             ← Complete applicatie
public/
  logo.png            ← ViralShorts logo
.env.example
.gitignore
next.config.js
package.json
README.md
```

### Stap 3: Deploy op Vercel
1. Ga naar https://vercel.com/new
2. Log in met GitHub
3. Klik "Import" naast je repository
4. **BELANGRIJK - Environment Variables toevoegen:**
   - Key: `ANTHROPIC_API_KEY`
   - Value: je API key uit stap 1
   - Klik "Add"
5. Klik "Deploy"
6. Wacht 1-2 minuten... klaar!

### Stap 4: Je eigen URL
Je krijgt een URL zoals: `https://viralshorts-shotlist.vercel.app`

Eigen domein? Ga naar Vercel Settings > Domains.

---

## Aanpassingen maken

Edit bestanden direct op GitHub of lokaal:
1. Pas aan wat je wilt
2. Commit & push
3. Vercel deployt automatisch

### Belangrijke bestanden

| Bestand | Wat doet het? |
|---------|--------------|
| `app/page.js` | Complete UI + alle logica |
| `app/api/generate/route.js` | AI proxy (houdt API key veilig) |
| `app/globals.css` | Globale styling |
| `app/layout.js` | Pagina-titel en fonts |

---

## Kosten

| Wat | Kosten |
|-----|--------|
| Vercel hosting | Gratis (Hobby plan) |
| GitHub | Gratis |
| Anthropic API | ~$0.01-0.05 per shotlist |
| **Geschat maandelijks** | **$10-50 bij normaal gebruik** |

---

## Problemen oplossen

**"ANTHROPIC_API_KEY niet geconfigureerd"**
→ Check Environment Variables in Vercel dashboard

**Lege resultaten**
→ Check of je API key geldig is en tegoed heeft op console.anthropic.com

**Build error**
→ Zorg dat de mapstructuur exact klopt (zie boven)
