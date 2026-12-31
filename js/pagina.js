/* Costruisce la pagina a partire da dati.js. Non serve modificarlo per aggiornare i contenuti. */
(function () {
  var D = window.DATI;
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var MESI_BREVI = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
  var oggi = new Date(); oggi.setHours(0, 0, 0, 0);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function data(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dataLunga(s) { var d = data(s); return d.getDate() + " " + MESI[d.getMonth()] + " " + d.getFullYear(); }
  function verif(flag) { return flag ? " da-verificare" : ""; }
  function fineEvento(e) { return data(e.fine || e.data); }

  /* Chi siamo */
  document.getElementById("presentazione").textContent = D.presentazione;

  /* Organigramma */
  function card(etichetta, nome, flag, link) {
    var vuota = !nome;
    var et = link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(etichetta) + "</a>" : esc(etichetta);
    return '<div class="org-card' + (vuota ? " vuota" : "") + verif(flag) + '"><div class="org-etichetta">' + et +
      '</div><div class="org-persona">' + (vuota ? "da nominare" : esc(nome)) + "</div></div>";
  }
  var r = D.responsabile;
  document.getElementById("org").innerHTML =
    '<div class="org-vertice"><div class="org-nome">' + esc(r.nome) + '</div><div class="org-ruolo">' + esc(r.ruolo) +
    '</div><div class="org-nota">' + esc(r.nota) + "</div></div><div class=\"org-linea\"></div>" +
    '<div class="org-gruppo-titolo">Referenti regionali di disciplina</div><div class="org-griglia">' +
    D.discipline.map(function (x) { return card(x.disciplina, x.nome, x.da_verificare); }).join("") + "</div>" +
    '<div class="org-gruppo-titolo">Referenti dei Comitati territoriali</div><div class="org-griglia">' +
    D.territori.map(function (x) { return card(x.comitato, x.nome, x.da_verificare, x.sito); }).join("") + "</div>";

  /* Menu a tendina della testata */
  document.getElementById("menu-discipline").innerHTML = D.discipline.map(function (x) {
    return '<li><a href="#organigramma">' + esc(x.disciplina) + "</a></li>";
  }).join("");
  document.getElementById("menu-comitati").innerHTML = D.territori.map(function (x) {
    return '<li><a href="' + esc(x.sito) + '">' + esc(x.comitato) + "</a></li>";
  }).join("");

  /* Calendario */
  var cal = D.calendario.slice().sort(function (a, b) { return a.data < b.data ? -1 : 1; });
  function linkGoogle(e) {
    var d1 = e.data.replace(/-/g, "");
    var f = data(e.fine || e.data); f.setDate(f.getDate() + 1);
    var d2 = f.getFullYear() + String(f.getMonth() + 1).padStart(2, "0") + String(f.getDate()).padStart(2, "0");
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e.titolo) +
      "&dates=" + d1 + "/" + d2 + "&location=" + encodeURIComponent(e.luogo || "") +
      "&details=" + encodeURIComponent((e.ora ? "Orario: " + e.ora + "\n" : "") + (e.descrizione || "") + "\nUISP Discipline Orientali Veneto");
  }
  var filtroCal = "prossimi";
  function disegnaCalendario(filtro) {
    if (filtro) filtroCal = filtro; else filtro = filtroCal;
    var disc = $("#cal-disciplina").val();
    var righe = cal.filter(function (e) {
      // con una disciplina scelta: i suoi eventi più quelli aperti a tutte le discipline
      if (disc && e.tipo !== "trasversale" && e.disciplina !== disc) return false;
      if (filtro === "prossimi") return fineEvento(e) >= oggi;
      if (filtro === "trasversale") return e.tipo === "trasversale" && fineEvento(e) >= oggi;
      return true;
    });
    var html = "", meseCorrente = "";
    righe.forEach(function (e) {
      var d = data(e.data);
      var mese = MESI[d.getMonth()] + " " + d.getFullYear();
      if (mese !== meseCorrente) { html += '<div class="cal-mese">' + mese + "</div>"; meseCorrente = mese; }
      var giorni = e.periodo ? '<span class="cal-periodo">' + esc(e.periodo) + "</span>" : (e.fine ? d.getDate() + "-" + data(e.fine).getDate() : d.getDate());
      var passato = fineEvento(e) < oggi;
      html += '<div class="cal-riga ' + (e.tipo === "trasversale" ? "trasversale" : "settore") + (passato ? " passato" : "") + verif(e.da_verificare) + '">' +
        '<div class="cal-data"><div class="g">' + giorni + '</div><div class="m">' + (e.periodo ? "da definire" : MESI_BREVI[d.getMonth()]) + "</div></div>" +
        '<div class="cal-testo"><div class="cal-tit">' + esc(e.titolo) + "</div>" +
        '<div class="cal-info"><span class="cal-badge">' + (e.tipo === "trasversale" ? "tutte le discipline" : esc(e.disciplina || "disciplina")) + "</span>" +
        (e.ora ? esc(e.ora) + " · " : "") + esc(e.luogo || "") + "</div>" +
        (e.descrizione ? '<div class="cal-desc">' + esc(e.descrizione) + "</div>" : "") +
        (passato ? "" : '<div class="cal-azioni">' +
          (e.link ? '<a href="' + esc(e.link) + '" target="_blank" rel="noopener"><i class="fa-solid fa-pen-to-square"></i> ' + esc(e.link_testo || "Informazioni") + "</a>" : "") +
          (e.periodo ? "" : '<a href="' + linkGoogle(e) + '" target="_blank" rel="noopener"><i class="fa-regular fa-calendar-plus"></i> Aggiungi al tuo calendario</a>') + "</div>") +
        "</div></div>";
    });
    document.getElementById("cal").innerHTML = html || "<p>Nessun appuntamento in programma.</p>";
  }
  var discCal = {};
  cal.forEach(function (e) { if (e.tipo !== "trasversale" && e.disciplina) discCal[e.disciplina] = 1; });
  Object.keys(discCal).sort(function (x, y) { return x.localeCompare(y, "it"); }).forEach(function (v) {
    $("#cal-disciplina").append($("<option>").val(v).text(v));
  });
  $("#cal-disciplina").on("change", function () { disegnaCalendario(); });
  disegnaCalendario("prossimi");
  $(".cal-filtri .btn").on("click", function () {
    $(".cal-filtri .btn").removeClass("attivo"); $(this).addClass("attivo");
    disegnaCalendario($(this).data("filtro"));
  });

  /* Prossimi appuntamenti (colonna destra) */
  document.getElementById("prossimi").innerHTML = cal.filter(function (e) { return fineEvento(e) >= oggi; }).slice(0, 4).map(function (e) {
    return '<li><span class="d">' + (e.periodo ? esc(e.periodo) + " " + data(e.data).getFullYear() + ", data da definire" : dataLunga(e.data)) + "</span><br>" + esc(e.titolo) + "</li>";
  }).join("") + '<li><a href="#calendario">Tutto il calendario »</a></li>';

  /* Video */
  function videoHtml(v, poster) {
    if (!v) return "";
    if (v.indexOf("youtube:") === 0) return '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.slice(8)) + '" allowfullscreen></iframe>';
    return '<video controls preload="none"' + (poster ? ' poster="img/eventi/' + esc(poster) + '"' : "") + '><source src="video/' + esc(v) + '" type="video/mp4"></video>';
  }
  var conVideo = D.eventi.filter(function (e) { return e.video; })[0];
  document.getElementById("video-dx").innerHTML = conVideo ? videoHtml(conVideo.video, conVideo.copertina) +
    '<div style="padding:6px;font-size:80%;font-weight:700">' + esc(conVideo.titolo) + "</div>" : "";

  /* Slide in alto: gli eventi con copertina */
  document.getElementById("slide-interne").innerHTML = D.eventi.map(function (e, i) { if (e.in_alto === false) return "";
    return '<div class="item' + (i === 0 ? " active" : "") + '"><a href="#eventi" data-evento="' + i + '">' +
      '<img src="img/eventi/' + esc(e.copertina) + '" alt="' + esc(e.titolo) + '" style="width:100%;max-height:420px;object-fit:cover"></a>' +
      '<div class="carousel-caption"><h3>' + esc(e.titolo) + "</h3><p>" + esc(e.quando) + "</p></div></div>";
  }).join("");

  /* Eventi: schede come le notizie del sito */
  document.getElementById("uisp-news-grandi").innerHTML = D.eventi.map(function (e, i) {
    var n = (e.foto || []).length;
    return '<div class="col-md-6 nopadding"><div class="thumbnail uisp-news-grandi" data-evento="' + i + '">' +
      '<div class="copertina"><img class="onmousefadeto" src="img/eventi/' + esc(e.copertina) + '" alt="' + esc(e.titolo) + '">' +
      '<span class="icona-media">' + (n ? '<i class="fa-solid fa-camera"></i> ' + n + " " : "") + (e.video ? '<i class="fa-solid fa-video"></i>' : "") + "</span></div>" +
      '<div class="caption title text-left"><a href="#eventi"><h3>' + esc(e.titolo) + "</h3></a></div>" +
      '<div class="caption testo"><p>' + esc(e.testo) + "</p></div>" +
      '<div class="caption footer"><p class="nopadding' + verif(e.da_verificare_data) + '">' + esc(e.quando) + "</p></div>" +
      "</div></div>";
  }).join("");

  $(document).on("click", "[data-evento]", function (ev) {
    ev.preventDefault();
    var e = D.eventi[+$(this).data("evento")];
    $("#evento-titolo").text(e.titolo + (e.quando ? " · " + e.quando : ""));
    $("#evento-corpo").html(videoHtml(e.video, e.copertina) + "<p>" + esc(e.testo) + '</p><div class="galleria">' +
      (e.foto || []).map(function (f) { return '<img src="img/eventi/' + esc(f) + '" alt="">'; }).join("") + "</div>");
    $("#finestra-evento").modal("show");
  });
  $("#finestra-evento").on("hidden.bs.modal", function () { $("#evento-corpo video").each(function () { this.pause(); }); });
  $(document).on("click", ".galleria img", function () {
    $("#foto-grande img").attr("src", this.src); $("#foto-grande").css("display", "flex");
  });

  /* Dove praticare: associazioni con filtri e mappa (dati in associazioni.js) */
  (function () {
    var A = (window.ASSOCIAZIONI || []).slice().sort(function (a, b) {
      return (a.comitato + a.nome).localeCompare(b.comitato + b.nome, "it");
    });
    if (!A.length) { $("#dove-praticare, #voce-dove").hide(); return; }
    function unici(f) { var s = {}; A.forEach(function (a) { [].concat(a[f]).forEach(function (v) { if (v) s[v] = 1; }); });
      return Object.keys(s).sort(function (x, y) { return x.localeCompare(y, "it"); }); }
    unici("comitato").forEach(function (v) { $("#filtro-comitato").append($("<option>").val(v).text(v)); });
    unici("discipline").forEach(function (v) { $("#filtro-disciplina").append($("<option>").val(v).text(v)); });

    var mappa = null, segni = [];
    if (window.L) {
      mappa = L.map("mappa-dove", { scrollWheelZoom: false }).setView([45.55, 11.9], 8);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(mappa);
    } else { $("#mappa-dove").hide(); }

    function scheda(a, i) {
      var righe = "";
      if (a.indirizzo) righe += '<p><i class="fa-solid fa-location-dot"></i> ' + esc(a.indirizzo) + "</p>";
      else righe += '<p><i class="fa-solid fa-location-dot"></i> ' + esc(a.comune || "sede da confermare") + "</p>";
      if (a.orari) righe += '<p><i class="fa-regular fa-clock"></i> ' + esc(a.orari) + "</p>";
      if (a.eta) righe += '<p><i class="fa-solid fa-users"></i> ' + esc(a.eta) + "</p>";
      var contatti = [];
      if (a.telefono) contatti.push('<a href="https://wa.me/' + a.telefono.replace(/[^0-9]/g, "") + '" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> ' + esc(a.telefono) + "</a>");
      if (a.email) contatti.push('<a href="mailto:' + esc(a.email) + '"><i class="fa-solid fa-envelope"></i> ' + esc(a.email) + "</a>");
      if (a.sito) contatti.push('<a href="' + esc(a.sito) + '" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> sito</a>');
      return '<div class="ass-card' + (a.esempio ? " esempio" : "") + '" data-ass="' + i + '">' +
        (a.esempio ? '<span class="ass-esempio">esempio</span>' : "") +
        '<div class="ass-nome">' + esc(a.nome) + "</div>" +
        '<div class="ass-disc">' + [].concat(a.discipline).map(function (d) { return '<span class="cal-badge">' + esc(d) + "</span>"; }).join(" ") +
        ' <span class="ass-comitato">' + esc(a.comitato) + "</span></div>" + righe +
        (contatti.length ? '<p class="ass-contatti">' + contatti.join(" ") + "</p>" : "") + "</div>";
    }
    function disegna() {
      var fc = $("#filtro-comitato").val(), fd = $("#filtro-disciplina").val();
      var vis = A.map(function (a, i) { return { a: a, i: i }; }).filter(function (x) {
        return (!fc || x.a.comitato === fc) && (!fd || [].concat(x.a.discipline).indexOf(fd) >= 0);
      });
      $("#lista-dove").html(vis.map(function (x) { return scheda(x.a, x.i); }).join("") || "<p>Nessuna associazione per questa scelta.</p>");
      $("#dove-conta").text(vis.length === 1 ? "1 associazione" : vis.length + " associazioni");
      if (!mappa) return;
      segni.forEach(function (m) { mappa.removeLayer(m); }); segni = [];
      var punti = [];
      vis.forEach(function (x) {
        if (x.a.lat == null) return;
        var m = L.marker([x.a.lat, x.a.lon]).addTo(mappa).bindPopup(
          "<b>" + esc(x.a.nome) + "</b><br>" + esc([].concat(x.a.discipline).join(", ")) + "<br>" + esc(x.a.indirizzo || x.a.comune || ""));
        m.idx = x.i; segni.push(m); punti.push([x.a.lat, x.a.lon]);
      });
      if (punti.length > 1) mappa.fitBounds(punti, { padding: [30, 30], maxZoom: 12 });
      else if (punti.length === 1) mappa.setView(punti[0], 13);
    }
    $("#filtro-comitato, #filtro-disciplina").on("change", disegna);
    $(document).on("click", ".ass-card", function () {
      var i = +$(this).data("ass");
      segni.forEach(function (m) { if (m.idx === i) { mappa.setView(m.getLatLng(), 13); m.openPopup(); } });
      if (mappa) document.getElementById("mappa-dove").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    disegna();
  })();

  /* Contatti */
  var s = D.contatti.settore, c = D.contatti.comitato;
  document.getElementById("box-contatti").innerHTML =
    '<div class="col-sm-6"><div class="contatti-box' + verif(s.da_verificare) + '"><h4>' + esc(s.titolo) + "</h4>" +
    "<p>" + esc(D.responsabile.nome) + ", " + esc(D.responsabile.ruolo) + "</p>" +
    (s.email ? '<p><i class="fa-solid fa-envelope"></i> <a href="mailto:' + esc(s.email) + '">' + esc(s.email) + "</a></p>" : '<p><i class="fa-solid fa-envelope"></i> <em>email da inserire</em></p>') +
    (s.whatsapp ? '<p><i class="fa-brands fa-whatsapp"></i> <a href="https://wa.me/' + s.whatsapp.replace(/[^0-9]/g, "") + '" target="_blank" rel="noopener">' + esc(s.whatsapp) + "</a> (scrivi su WhatsApp)</p>" : "") +
    "<p>Per entrare nella rete DO, proporre un evento per il calendario o diventare referente della tua disciplina, scrivici.</p></div></div>" +
    '<div class="col-sm-6"><div class="contatti-box"><h4>' + esc(c.titolo) + "</h4>" +
    '<p><i class="fa-solid fa-location-dot"></i> ' + esc(c.indirizzo) + "</p>" +
    '<p><i class="fa-solid fa-phone"></i> ' + esc(c.telefono) + "</p>" +
    '<p><i class="fa-solid fa-envelope"></i> <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></p>" +
    '<p><i class="fa-solid fa-globe"></i> <a href="' + esc(c.sito) + '">uisp.it/veneto2</a></p></div></div>';

  document.getElementById("firma").textContent = "Pagina a cura del Settore Discipline Orientali UISP Veneto · aggiornata il " + dataLunga(D.aggiornato);
})();
