# Weather App - Sito Meteo Minimale

Un sito meteo interattivo e minimale creato con HTML, CSS e JavaScript puro.

## 📋 Caratteristiche

- **Ricerca città dinamica** - Cerca il meteo di qualsiasi città
- **Visualizzazione meteo attuale** - Temperatura, descrizione e icona animata
- **Dettagli meteo** - Umidità, velocità del vento, pressione e visibilità
- **Previsioni orarie** - Previsioni per le prossime 5 ore
- **Design elegante** - Estetica minimale con gradiente blu
- **Responsive** - Funziona perfettamente su mobile e desktop
- **Dati di fallback** - Funziona anche senza connessione API

## 🚀 Come usare

### Opzione 1: Aprire direttamente nel browser
Semplicemente apri il file `index.html` nel tuo browser preferito.

### Opzione 2: Usare un server locale
Se vuoi testare con un server locale, puoi usare Python:

```bash
python3 -m http.server 8000
```

Poi visita `http://localhost:8000` nel tuo browser.

## 📁 Struttura dei file

```
weather-simple/
├── index.html      # Struttura HTML
├── style.css       # Stili CSS
├── script.js       # Logica JavaScript
└── README.md       # Questo file
```

## 🎨 Estetica

- **Colori**: Palette blu elegante (gradiente da #1e3a8a a #3b82f6)
- **Font**: System font stack per massima compatibilità
- **Animazioni**: Smooth transitions e animazioni fluide
- **Layout**: Grid responsive e flexbox moderno

## 🔧 Tecnologie

- **HTML5** - Struttura semantica
- **CSS3** - Styling moderno con CSS variables
- **JavaScript** - Logica vanilla (nessun framework)
- **OpenWeather API** - Dati meteo in tempo reale

## 📝 Note

- La chiave API OpenWeather è inclusa nel file `script.js`
- Se la chiave API non funziona, il sito mostrerà dati di demo per Roma e Milano
- Il sito supporta le seguenti città di demo: Roma, Milano
- Per aggiungere altre città di demo, modifica l'oggetto `DEMO_DATA` in `script.js`

## 🌐 Browser supportati

- Chrome/Edge (versioni recenti)
- Firefox (versioni recenti)
- Safari (versioni recenti)
- Opera (versioni recenti)

## 📄 Licenza

Libero da usare e modificare.
