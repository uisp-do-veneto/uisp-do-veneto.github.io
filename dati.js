/*
  DATI DELLA PAGINA "DISCIPLINE ORIENTALI UISP VENETO"
  ----------------------------------------------------
  Tutto quello che si vede nella pagina sta qui: referenti, calendario,
  eventi con foto e video, contatti. La grafica (index.html) non si tocca.
  Per aggiornare la pagina basta cambiare questo file.

  Date nel formato AAAA-MM-GG (es. "2027-01-17").
  "da_verificare: true" = dato non ancora confermato da Luciano: la pagina
  lo mostra con un segno, da togliere prima della pubblicazione.
*/
window.DATI = {

  aggiornato: "2026-12-30",

  presentazione:
    "Il Settore Discipline Orientali (DO) di UISP Veneto riunisce le associazioni che praticano " +
    "arti marziali e discipline orientali nei Comitati Territoriali della regione: karate, judo, " +
    "jujutsu, kung fu, taijiquan e qi gong, qwan ki do, muay thai, capoeira, aikido e altre. " +
    "Lavoriamo per conoscerci, unirci ed espanderci: formazione dei tecnici, eventi aperti a tutte " +
    "le discipline e una rete di referenti in ogni territorio.",

  /* ---------------- ORGANIGRAMMA ---------------- */
  responsabile: {
    nome: "Luciano Preatoni",
    ruolo: "Rappresentante Regionale Discipline Orientali",
    nota: "Referente della formazione DO per il Veneto"
  },

  // Referenti regionali di disciplina (Piano di Sviluppo DO Veneto 2026/27)
  discipline: [
    { disciplina: "Karate",            nome: "Marino Pedrali" },
    { disciplina: "Judo",              nome: "Guido Marsciani" },
    { disciplina: "Jujutsu",           nome: "Rocco Ventrella" },
    { disciplina: "Kung Fu",           nome: "Romano Rossi" },
    { disciplina: "Taijiquan e Qi Gong", nome: "Alida Pellanda" },
    { disciplina: "Qwan Ki Do",        nome: "Silvia Amanolesei" },
    { disciplina: "Muay Thai",         nome: "Matteo Giacometti" },
    { disciplina: "Capoeira",          nome: "Silvia Zanella" },
    { disciplina: "Pugilato",          nome: "Orlando Luis" },
    { disciplina: "Aikido",            nome: "" }   // vuoto = "da nominare"
  ],

  // Referenti territoriali DO, uno per Comitato
  territori: [
    { comitato: "Padova",          nome: "Matteo Giacometti", sito: "https://www.uisp.it/padova" },
    { comitato: "Verona",          nome: "Marco Gennari",     sito: "https://www.uisp.it/verona" },
    { comitato: "Treviso-Belluno", nome: "",                  sito: "https://www.uisp.it/treviso" },
    { comitato: "Venezia",         nome: "",                  sito: "https://www.uisp.it/venezia2" },
    { comitato: "Rovigo",          nome: "",                  sito: "https://www.uisp.it/rovigo" },
    { comitato: "Vicenza",         nome: "",                  sito: "https://www.uisp.it/vicenza" }
  ],

  /* ---------------- CALENDARIO ----------------
     tipo: "trasversale" = aperto a tutte le discipline; "settore" = una disciplina
     fine: solo per gli eventi di più giorni */
  calendario: [
    { data: "2026-10-17", ora: "15:00-17:00", titolo: "Stage regionale di Karate Wado Ryu", tipo: "settore", disciplina: "Karate", luogo: "Mestre (VE)" },
    { data: "2026-12-19", ora: "15:00-17:00", titolo: "Stage regionale di Karate Wado Ryu", tipo: "settore", disciplina: "Karate", luogo: "Mestre (VE)" },
    { data: "2027-01-17", ora: "tutto il giorno", titolo: "Corso Operatore Sportivo di base DO", tipo: "trasversale", luogo: "Bresseo di Teolo (PD)",
      descrizione: "Primo livello della formazione UISP per chi aiuta in palestra. Aperto a tutte le discipline.",
      link: "https://forms.gle/qQZpVGDZ8a3zmgE18", link_testo: "Iscriviti" },
    { data: "2027-01-23", ora: "15:00-17:00", titolo: "Stage regionale di Karate Wado Ryu", tipo: "settore", disciplina: "Karate", luogo: "Mestre (VE)" },
    { data: "2027-01-31", ora: "pomeriggio", titolo: "Campionato Interregionale di Kata UISP", tipo: "settore", disciplina: "Karate", luogo: "Palazzetto dello sport, Bresseo di Teolo (PD)",
      link: "https://docs.google.com/forms/d/e/1FAIpQLSfgH56LF0L21fm8epqs80vlCaQ0hPEfZbW5df7kDv4e3W7Ewg/viewform", link_testo: "Iscriviti" },
    { data: "2027-02-13", titolo: "Festa per i 10 anni del Club DAO", tipo: "settore", disciplina: "Qwan Ki Do", luogo: "da definire" },
    // periodo: evento senza giorno fisso; data serve solo a metterlo in ordine (inizio del periodo)
    { data: "2027-03-01", periodo: "mar-apr", titolo: "1° Raduno Regionale di Judo", tipo: "settore", disciplina: "Judo", luogo: "sede da definire",
      descrizione: "Allenamento regionale di primavera aperto alle associazioni di judo, anche di altri enti e federazioni. Lo organizzano Guido Marsciani e Marco Gennari: data e sede in arrivo." },
    { data: "2027-03-14", ora: "mattina", titolo: "Torneo Sticky Hands", tipo: "trasversale", luogo: "Palazzetto dello sport, Bresseo di Teolo (PD)",
      descrizione: "Torneo pilota regionale aperto a tutte le discipline: si gioca a contatto, mani incollate, senza colpire." },
    { data: "2027-04-04", ora: "8:00-13:00", titolo: "UISP Martial Games, 5ª edizione", tipo: "trasversale", luogo: "Palazzetto dello sport, Bresseo di Teolo (PD)",
      descrizione: "La festa-gara delle arti marziali per bambini e ragazzi, con le prove di tutte le discipline." },
    { data: "2027-05-15", fine: "2027-05-16", titolo: "Giocagin Padova", tipo: "trasversale", luogo: "Padova",
      descrizione: "Le discipline orientali in piazza con il Team Esibizioni." },

    // Formazione Muay Luang 2027 (locandina del settore Muay Thai, Matteo Giacometti, 28/12/2026).
    // Sedico (BL): date da confermare con Matteo, sulla locandina "16-17 marzo" (martedì e mercoledì).
    { data: "2027-01-15", fine: "2027-01-17", titolo: "Formazione Muay Luang: mani nude e spada corta", tipo: "settore", disciplina: "Muay Thai", luogo: "Padova",
      descrizione: "Muay tradizionale. Venerdì 15 (17:00-20:00) solo maestri, istruttori e allenatori; sabato 16 programma base mani nude (10:00-13:00 e 14:00-17:00) e domenica 17 programma base Krabi, spada corta (10:00-13:00), aperti a tutti.",
      link: "https://wa.me/393335343675", link_testo: "Info e prenotazioni (WhatsApp)" },
    { data: "2027-02-05", fine: "2027-02-07", titolo: "Formazione Muay Luang: Krabi, spada corta", tipo: "settore", disciplina: "Muay Thai", luogo: "Padova",
      descrizione: "Muay tradizionale. Venerdì 5 (17:00-20:00) solo maestri, istruttori e allenatori; sabato 6 (10:00-13:00 e 14:00-17:00) e domenica 7 (10:00-13:00) programma base Krabi, aperti a tutti.",
      link: "https://wa.me/393335343675", link_testo: "Info e prenotazioni (WhatsApp)" },
    { data: "2027-06-19", fine: "2027-06-20", titolo: "Formazione Muay Luang: esami", tipo: "settore", disciplina: "Muay Thai", luogo: "Padova",
      descrizione: "Muay tradizionale. Sabato 19 spada ed esami, domenica 20 programma base mani nude ed esami.",
      link: "https://wa.me/393335343675", link_testo: "Info e prenotazioni (WhatsApp)" }
  ],

  /* ---------------- EVENTI CON FOTO E VIDEO ----------------
     foto: file nella cartella img/eventi
     video: file nella cartella video, oppure "youtube:CODICE" */
  eventi: [
    { titolo: "UISP Martial Games 2026", quando: "2026",
      testo: "La quarta edizione al palazzetto di Bresseo: bambini e ragazzi di tutte le discipline sullo stesso tatami, tra prove di abilità, esibizioni e tanta festa.",
      copertina: "mg2026-8.jpg",
      foto: ["mg2026-8.jpg", "mg2026-30.jpg", "mg2026-55.jpg", "mg2026-80.jpg"],
      video: "mg2026.mp4" },
    { titolo: "Sticky Hands al Giocagin di Padova", quando: "giugno 2026",
      testo: "Il debutto di Sticky Hands, il gioco di sensibilità e equilibrio a mani incollate che unisce tutte le discipline.",
      copertina: "sticky-1.jpg", in_alto: false,
      foto: ["sticky-1.jpg", "sticky-2.jpg", "sticky-3.jpg"] },
    { titolo: "Corso Operatore Sportivo DO 2025", quando: "2025",
      testo: "Una giornata di formazione per i nuovi operatori sportivi delle discipline orientali: metodo, sicurezza, gioco.",
      copertina: "corso-45.jpg",
      foto: ["corso-10.jpg", "corso-45.jpg"] },
    { titolo: "Giocagin Padova 2024", quando: "2024",
      testo: "Le arti marziali in piazza: esibizioni all'aperto e prove per tutti, con il Team Esibizioni UISP.",
      copertina: "giocagin-40.jpg",
      foto: ["giocagin-10.jpg", "giocagin-40.jpg"] },
    { titolo: "Festa delle Arti Marziali UISP Veneto", quando: "",
      testo: "Associazioni di tutto il Veneto insieme per una giornata di dimostrazioni e lezioni aperte.",
      copertina: "festa-15.jpg",
      foto: ["festa-15.jpg", "festa-50.jpg"] }
  ],

  /* ---------------- CONTATTI ---------------- */
  contatti: {
    settore: {
      titolo: "Settore Discipline Orientali UISP Veneto",
      email: "disciplineorientali.veneto@uisp.it",
      whatsapp: "+39 339 3123652"   // solo messaggi WhatsApp
    },
    comitato: {
      titolo: "Comitato Regionale UISP Veneto",
      indirizzo: "Via Don Armando Berna 3, 30175 Marghera (VE)",
      telefono: "041 5385314",
      email: "veneto@uisp.it",
      sito: "https://www.uisp.it/veneto2"
    }
  }
};
