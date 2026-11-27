// Contenuti delle pagine dei servizi.
// Ogni servizio genera una pagina all'indirizzo /<slug>.
// Nei testi, **parola** viene mostrata in grassetto.

export const SERVIZI = [
  {
    slug: 'impianti-elettrici',
    menu: 'Impianti elettrici',
    titoloPagina: 'Impianti elettrici civili e industriali a Bordighera | Carlo Iezzi',
    descrizione:
      'Realizzazione, rifacimento e messa a norma di impianti elettrici civili e industriali a Bordighera, Sanremo e Ventimiglia. Dichiarazione di conformità.',
    hero: 'impImage',
    titolo: 'Impianti elettrici',
    sottotitolo: 'Realizzazione, adeguamento e manutenzione di impianti civili e industriali',
    intro: {
      h1: 'Impianti sicuri e a norma',
      h2: 'Per abitazioni, uffici, negozi e capannoni',
      paragrafi: [
        "L'impianto elettrico è il cuore di ogni edificio: deve essere **sicuro**, **efficiente** e pensato per le esigenze di chi lo utilizza ogni giorno. Mi occupo di **nuovi impianti**, **rifacimenti completi** e **adeguamenti** di impianti esistenti, sia in ambito civile che industriale.",
      ],
      lista: [
        'Progettazione e realizzazione di nuovi impianti',
        'Rifacimento e messa a norma di impianti datati',
        'Quadri elettrici civili e industriali',
        'Impianti di messa a terra',
        'Ricerca guasti e interventi di manutenzione',
        'Dichiarazione di conformità (D.M. 37/08)',
      ],
      foto: { src: 'impianti-interruttori.jpg', alt: 'interruttori automatici in un quadro elettrico' },
    },
    sezione: {
      titolo: 'Cosa posso fare per te',
      sottotitolo: 'Soluzioni complete per ogni tipo di impianto',
      colonne: 3,
      card: [
        { icona: 'home', titolo: 'Impianti civili', testo: 'Impianti per appartamenti, ville e condomini: prese, punti luce, quadri, linee dedicate per cucine e climatizzatori.' },
        { icona: 'apartment', titolo: 'Impianti industriali', testo: 'Distribuzione elettrica per laboratori, capannoni e attività commerciali, con quadri e linee di potenza.' },
        { icona: 'lighter', titolo: 'Illuminazione', testo: 'Illuminazione interna ed esterna, anche a LED, per ridurre i consumi e valorizzare gli ambienti.' },
        { icona: 'license', titolo: 'Adeguamenti e certificazioni', testo: "Verifica dello stato dell'impianto, messa a norma e rilascio della documentazione di conformità." },
        { icona: 'car', titolo: 'Ricarica auto elettriche', testo: 'Installazione di wallbox e punti di ricarica per veicoli elettrici in box, garage e parcheggi.' },
        { icona: 'cog', titolo: 'Manutenzione', testo: 'Ricerca guasti, sostituzioni e interventi di manutenzione ordinaria e straordinaria.' },
      ],
    },
    fascia: 'bg-fulmine',
  },
  {
    slug: 'domotica',
    menu: 'Domotica',
    titoloPagina: 'Domotica e casa intelligente a Bordighera | Carlo Iezzi',
    descrizione:
      'Impianti domotici per gestire luci, tapparelle, clima e sicurezza anche dallo smartphone. Installazione in provincia di Imperia.',
    hero: 'domImage',
    titolo: 'Domotica',
    sottotitolo: 'La casa intelligente che si controlla con un tocco, anche dallo smartphone',
    intro: {
      h1: 'Comfort, sicurezza e risparmio',
      h2: 'Una casa che lavora per te',
      paragrafi: [
        "Con un impianto **domotico** luci, tapparelle, clima, carichi elettrici e sicurezza dialogano tra loro e si gestiscono da un'unica interfaccia: pulsanti, touch screen, comandi vocali o **app per smartphone**, anche quando sei fuori casa.",
        'Progetto e installo soluzioni domotiche su misura, sia nelle **nuove costruzioni** che nelle **ristrutturazioni**, con sistemi espandibili nel tempo.',
      ],
      lista: [
        'Gestione di luci e scenari',
        'Controllo di tapparelle e tende motorizzate',
        'Termoregolazione e climatizzazione',
        'Controllo carichi per evitare il distacco del contatore',
        'Integrazione con antifurto e videocitofono',
      ],
      foto: { src: 'domotica-app.jpg', alt: 'casa controllata dallo smartphone' },
      inset: { src: 'domotica-termostato.jpg', alt: 'termostato intelligente' },
    },
    sezione: {
      titolo: 'I vantaggi della domotica',
      sottotitolo: 'Tecnologia semplice da usare, pensata per la vita di tutti i giorni',
      colonne: 3,
      card: [
        { icona: 'smartphone', titolo: 'Controllo remoto', testo: 'Accendi, spegni e verifichi lo stato della casa da qualsiasi luogo tramite app.' },
        { icona: 'leaf', titolo: 'Risparmio energetico', testo: 'Programmazioni e automatismi riducono gli sprechi di elettricità e riscaldamento.' },
        { icona: 'magic-wand', titolo: 'Scenari su misura', testo: 'Con un solo comando attivi lo scenario "esco", "notte" o "cinema" in tutta la casa.' },
      ],
    },
  },
  {
    slug: 'sorveglianza',
    menu: 'Sicurezza e videosorveglianza',
    menuBreve: 'Sicurezza',
    titoloPagina: 'Antifurto e videosorveglianza a Bordighera | Carlo Iezzi',
    descrizione:
      'Installazione di impianti antifurto, telecamere di videosorveglianza, videocitofoni e controllo accessi per case e aziende in provincia di Imperia.',
    hero: 'sorvImage',
    titolo: 'Sicurezza e videosorveglianza',
    sottotitolo: 'Antifurto, telecamere e controllo accessi per proteggere ciò che conta',
    briciola: 'Sicurezza',
    intro: {
      h1: 'Proteggi casa e attività',
      h2: 'Sistemi di sicurezza su misura',
      paragrafi: [
        'Installo **impianti antifurto** e **sistemi di videosorveglianza** per abitazioni, negozi, uffici e aziende. Ogni impianto viene studiato in base agli ambienti da proteggere, con la possibilità di **controllare tutto dallo smartphone** e ricevere notifiche in tempo reale.',
      ],
      lista: [
        'Antifurto filari e wireless',
        'Telecamere di videosorveglianza interne ed esterne',
        'Registrazione e visione da remoto',
        'Videocitofoni e controllo accessi',
        'Rilevatori di fumo e allagamento',
      ],
      foto: { src: 'sicurezza-telecamera.jpg', alt: 'telecamera di videosorveglianza installata a parete' },
    },
    sezione: {
      titolo: 'Le soluzioni',
      sottotitolo: 'Un sistema di sicurezza completo, integrato con gli altri impianti',
      colonne: 4,
      card: [
        { icona: 'alarm', titolo: 'Antifurto', testo: 'Sensori perimetrali e volumetrici, sirene e combinatori telefonici.' },
        { icona: 'camera-video', titolo: 'Videosorveglianza', testo: 'Telecamere ad alta risoluzione con visione notturna e registrazione.' },
        { icona: 'lock', titolo: 'Controllo accessi', testo: 'Videocitofoni, serrature elettriche e sistemi di apertura sicuri.' },
        { icona: 'smartphone', titolo: 'Gestione da app', testo: "Inserisci l'allarme e guarda le telecamere ovunque ti trovi." },
      ],
    },
    fascia: 'bg-fulmine',
  },
  {
    slug: 'automazioni',
    menu: 'Automazioni',
    titoloPagina: 'Automazioni cancelli e porte a Bordighera | Carlo Iezzi',
    descrizione:
      'Automazioni per cancelli, porte da garage, tapparelle e tende motorizzate: installazione, riparazione e manutenzione in provincia di Imperia.',
    hero: 'automazImage',
    titolo: 'Automazioni',
    sottotitolo: 'Cancelli, porte basculanti, tapparelle e tende motorizzate',
    intro: {
      h1: 'Praticità ogni giorno',
      h2: 'Automatizza gli accessi e le aperture',
      paragrafi: [
        'Installo e mantengo **automazioni per cancelli** scorrevoli e a battente, **porte da garage**, **barriere**, **tapparelle** e **tende**. Soluzioni affidabili e sicure, comandabili con telecomando, pulsante o smartphone.',
      ],
      lista: [
        'Motorizzazione di cancelli scorrevoli e a battente',
        'Porte basculanti, sezionali e serrande',
        'Tapparelle e tende da sole motorizzate',
        'Dispositivi di sicurezza: fotocellule, lampeggianti, coste sensibili',
        'Riparazione e manutenzione di automazioni esistenti',
      ],
      foto: { src: 'automazioni-cancello.jpg', alt: 'cancello scorrevole automatico' },
      inset: { src: 'automazioni-portone.jpg', alt: 'cancello in metallo chiuso' },
    },
    sezione: {
      titolo: 'Perché automatizzare',
      sottotitolo: 'Comodità, sicurezza e valore aggiunto per la tua proprietà',
      colonne: 3,
      card: [
        { icona: 'power-switch', titolo: 'Comodità', testo: "Apri e chiudi senza scendere dall'auto, anche con la pioggia." },
        { icona: 'license', titolo: 'Sicurezza', testo: 'Impianti installati con tutti i dispositivi di sicurezza previsti dalle normative.' },
        { icona: 'cog', titolo: 'Assistenza', testo: 'Manutenzione periodica e riparazioni per garantire il funzionamento nel tempo.' },
      ],
    },
    fascia: 'bg-lampadina',
  },
  {
    slug: 'fotovoltaico',
    menu: 'Fotovoltaico',
    titoloPagina: 'Impianti fotovoltaici a Bordighera | Carlo Iezzi',
    descrizione:
      'Progettazione e installazione di impianti fotovoltaici e sistemi di accumulo per case e aziende a Bordighera, Sanremo e Ventimiglia.',
    hero: 'fotovImage',
    titolo: 'Impianti fotovoltaici',
    sottotitolo: 'Produci la tua energia pulita e riduci il costo della bolletta',
    briciola: 'Fotovoltaico',
    intro: {
      h1: 'Energia dal sole',
      h2: 'Fotovoltaico per casa e azienda',
      paragrafi: [
        "La Riviera ligure gode di un'ottima esposizione al sole: un **impianto fotovoltaico** permette di produrre energia elettrica pulita, abbattere i costi in bolletta e aumentare il valore dell'immobile.",
        "Seguo ogni fase: dal **sopralluogo** e dimensionamento dell'impianto all'**installazione**, fino al collegamento e all'assistenza nel tempo. Su richiesta, l'impianto può essere abbinato a **sistemi di accumulo** per usare l'energia prodotta anche di sera.",
      ],
      lista: [
        'Sopralluogo e dimensionamento',
        'Installazione di pannelli e inverter',
        'Batterie di accumulo',
        'Integrazione con wallbox e pompe di calore',
        'Manutenzione e controllo della produzione',
      ],
      foto: { src: 'fotovoltaico-casa.jpg', alt: 'casa con pannelli fotovoltaici sul tetto' },
      inset: { src: 'fotovoltaico-posa.jpg', alt: 'installazione di un pannello fotovoltaico' },
    },
    sezione: {
      titolo: 'I vantaggi del fotovoltaico',
      sottotitolo: "Un investimento per il futuro, per te e per l'ambiente",
      colonne: 3,
      card: [
        { icona: 'sun', titolo: 'Energia gratuita', testo: "Usi direttamente l'energia prodotta dal tuo tetto e riduci i prelievi dalla rete." },
        { icona: 'chart-bars', titolo: 'Bollette più leggere', testo: 'Un impianto ben dimensionato riduce in modo significativo i costi energetici.' },
        { icona: 'earth', titolo: 'Ambiente', testo: 'Energia rinnovabile che riduce le emissioni di CO₂.' },
      ],
    },
  },
]

// Punti di forza mostrati in home e nella pagina Azienda
export const PUNTI_DI_FORZA = [
  { icona: 'license', titolo: 'Lavori a norma', testo: 'Impianti realizzati secondo le norme CEI, con rilascio della dichiarazione di conformità (D.M. 37/08).' },
  { icona: 'thumbs-up', titolo: 'Qualità', testo: 'Materiali selezionati e lavorazioni curate nel dettaglio, per impianti sicuri e duraturi.' },
  { icona: 'diamond', titolo: 'Convenienza', testo: 'Preventivi chiari e senza impegno, con soluzioni pensate per il tuo budget.' },
  { icona: 'clock', titolo: 'Puntualità', testo: 'Tempi certi, cantiere ordinato e assistenza anche dopo la fine dei lavori.' },
]
