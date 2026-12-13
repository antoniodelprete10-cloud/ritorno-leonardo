/* Radar – QN · icone piatte in scala di grigi per «Il ritorno di Leonardo»
   Stile: sagome piene in tre grigi (scuro, medio, chiaro) con dettagli a tratto sottile.
   Classi: k = grigio scuro, m = grigio medio, l = grigio chiaro, d = dettaglio a tratto chiaro,
   ks / ms = tratto scuro / medio. I colori seguono il tema chiaro/scuro. */
(function () {
  "use strict";
  var css =
    ":root{--ic-1:#1a1a1a;--ic-2:#9a9a9a;--ic-3:#d9d9d9}" +
    ":root[data-theme='dark']{--ic-1:#e8e8e8;--ic-2:#8a8e91;--ic-3:#4a4d50}" +
    ".ico{display:block;overflow:visible}" +
    ".ico .k{fill:var(--ic-1)}.ico .m{fill:var(--ic-2)}.ico .l{fill:var(--ic-3)}" +
    ".ico .d{fill:none;stroke:var(--ic-3);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}" +
    ".ico .ks{fill:none;stroke:var(--ic-1);stroke-linecap:round;stroke-linejoin:round}" +
    ".ico .ms{fill:none;stroke:var(--ic-2);stroke-linecap:round;stroke-linejoin:round}" +
    ".ico .dk{fill:none;stroke:var(--ic-1);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}" +
    ":root[data-theme='dark'] .ico .face{fill:#d9d9d9}" +
    ":root[data-theme='dark'] .ico .eye,:root[data-theme='dark'] .ico .stache{fill:#1a1a1a}" +
    ":root[data-theme='dark'] .ico .brow,:root[data-theme='dark'] .ico .mouth{stroke:#1a1a1a}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var I = {};

  // torchio da stampa
  I.stampa =
    '<rect class="k" x="8" y="6" width="5" height="34" rx="1"/>' +
    '<rect class="k" x="35" y="6" width="5" height="34" rx="1"/>' +
    '<rect class="k" x="6" y="5" width="36" height="6" rx="1.5"/>' +
    '<rect class="m" x="22" y="11" width="4" height="10"/>' +
    '<path class="ms" stroke-width="2.6" d="M14 15 L34 15"/>' +
    '<circle class="m" cx="14" cy="15" r="2.2"/><circle class="m" cx="34" cy="15" r="2.2"/>' +
    '<rect class="k" x="15" y="21" width="18" height="5" rx="1"/>' +
    '<rect class="l" x="15" y="28" width="18" height="6"/>' +
    '<path class="dk" d="M18 30.2 H30 M18 32.2 H27"/>' +
    '<rect class="k" x="5" y="34" width="38" height="4" rx="1"/>' +
    '<path class="k" d="M6 38 H12 L11 43 H7Z M36 38 H42 L41 43 H37Z"/>';

  // macchina a vapore
  I.vapore =
    '<circle class="l" cx="17" cy="9" r="3.4"/><circle class="m" cx="22" cy="6" r="2.6"/><circle class="l" cx="12" cy="5" r="2"/>' +
    '<rect class="k" x="14" y="11" width="6" height="11"/>' +
    '<rect class="k" x="4" y="20" width="28" height="16" rx="8"/>' +
    '<path class="d" d="M10 23 V33 M16 23 V33 M22 23 V33"/>' +
    '<rect class="m" x="3" y="36" width="30" height="5" rx="1"/>' +
    '<circle class="ks" stroke-width="3" cx="37" cy="29" r="8"/>' +
    '<path class="ms" stroke-width="1.4" d="M37 21 V37 M29 29 H45 M31.3 23.3 L42.7 34.7 M42.7 23.3 L31.3 34.7"/>' +
    '<circle class="k" cx="37" cy="29" r="2.4"/>' +
    '<path class="ms" stroke-width="2" d="M30 26 L37 29"/>';

  // sgranatrice di cotone: ingranaggio e batuffolo
  (function () {
    var cx = 30, cy = 28, r1 = 10, r2 = 13, n = 10, d = "";
    for (var i = 0; i < n * 2; i++) {
      var a0 = (i / (n * 2)) * Math.PI * 2, a1 = ((i + 1) / (n * 2)) * Math.PI * 2;
      var r = i % 2 ? r1 : r2;
      d += (i ? "L" : "M") + (cx + r * Math.cos(a0)).toFixed(1) + " " + (cy + r * Math.sin(a0)).toFixed(1) +
        "L" + (cx + r * Math.cos(a1)).toFixed(1) + " " + (cy + r * Math.sin(a1)).toFixed(1);
    }
    I.cotone =
      '<path class="k" d="' + d + 'Z"/>' +
      '<circle class="l" cx="30" cy="28" r="5"/><circle class="k" cx="30" cy="28" r="2"/>' +
      '<path class="m" d="M10 30 Q14 36 18 30 L16 40 H12Z"/>' +
      '<circle class="l" cx="9" cy="22" r="5"/><circle class="l" cx="17" cy="21" r="5.5"/><circle class="l" cx="13" cy="15" r="5"/>' +
      '<path class="dk" d="M10 21 Q13 19 15 22"/>';
  })();

  // mietitrice: grande ruota, barra falciante e aspo
  I.mietitrice =
    '<circle class="ks" stroke-width="3" cx="16" cy="30" r="10"/>' +
    '<path class="ms" stroke-width="1.3" d="M16 20 V40 M6 30 H26 M9 23 L23 37 M23 23 L9 37"/>' +
    '<circle class="k" cx="16" cy="30" r="2.5"/>' +
    '<path class="m" d="M24 36 L45 36 L45 40 L24 40Z"/>' +
    '<path class="dk" d="M27 38 L29 40 M31 38 L33 40 M35 38 L37 40 M39 38 L41 40"/>' +
    '<circle class="l" cx="35" cy="22" r="8"/>' +
    '<path class="ks" stroke-width="1.6" d="M35 14 V30 M27 22 H43"/>' +
    '<path class="k" d="M18 28 L34 21 L35 23 L19 31Z"/>' +
    '<path class="k" d="M2 18 L14 26 L13 28 L1 20Z"/>';

  // automobile da catena di montaggio
  I.auto =
    '<path class="k" d="M6 30 V24 Q6 21 9 21 H15 L18 12 H32 Q35 12 35 15 V21 H41 Q44 21 44 24 V30Z"/>' +
    '<rect class="l" x="20" y="15" width="11" height="6"/>' +
    '<path class="d" d="M8 25 H42"/>' +
    '<circle class="k" cx="13" cy="32" r="6"/><circle class="l" cx="13" cy="32" r="2.4"/>' +
    '<circle class="k" cx="37" cy="32" r="6"/><circle class="l" cx="37" cy="32" r="2.4"/>' +
    '<rect class="m" x="2" y="40" width="44" height="3" rx="1"/>' +
    '<path class="dk" d="M8 41.5 H10 M16 41.5 H18 M24 41.5 H26 M32 41.5 H34 M40 41.5 H42"/>';

  // lavatrice
  I.lavatrice =
    '<rect class="k" x="9" y="5" width="30" height="38" rx="3"/>' +
    '<rect class="m" x="9" y="5" width="30" height="8" rx="3"/>' +
    '<circle class="l" cx="16" cy="9" r="1.8"/><circle class="l" cx="21" cy="9" r="1.8"/>' +
    '<rect class="l" x="27" y="7.5" width="9" height="3" rx="1"/>' +
    '<circle class="l" cx="24" cy="28" r="10.5"/>' +
    '<circle class="m" cx="24" cy="28" r="7.5"/>' +
    '<path class="d" d="M18 26 Q21 23 24 26 Q27 29 30 26"/>' +
    '<path class="dk" d="M19 31 Q22 33 25 31"/>';

  // pillola: blister
  I.pillola =
    '<rect class="m" x="7" y="9" width="28" height="30" rx="4"/>' +
    '<circle class="l" cx="15" cy="17" r="3.6"/><circle class="l" cx="27" cy="17" r="3.6"/>' +
    '<circle class="l" cx="15" cy="27" r="3.6"/><circle class="k" cx="27" cy="27" r="3.6"/>' +
    '<circle class="l" cx="15" cy="34.5" r="0" />' +
    '<path class="d" d="M11 37 H31"/>' +
    '<circle class="k" cx="39" cy="38" r="4.2"/><path class="d" d="M36.5 39.5 L41.5 36.5"/>';

  // web: schermo con globo
  I.web =
    '<rect class="k" x="5" y="7" width="38" height="27" rx="2"/>' +
    '<rect class="l" x="8" y="10" width="32" height="21"/>' +
    '<circle class="m" cx="24" cy="20.5" r="8"/>' +
    '<path class="dk" d="M16 20.5 H32 M24 12.5 V28.5 M24 12.5 Q19 20.5 24 28.5 M24 12.5 Q29 20.5 24 28.5 M17.5 16 H30.5 M17.5 25 H30.5"/>' +
    '<path class="k" d="M20 34 H28 L30 40 H18Z"/>' +
    '<rect class="m" x="13" y="40" width="22" height="3" rx="1"/>';

  // falce
  I.falce =
    '<path class="m" d="M8 14 Q20 3 36 10 Q43 14 42 22 Q37 14 28 13 Q17 12 10 18Z"/>' +
    '<path class="d" d="M12 14 Q22 8 34 12"/>' +
    '<path class="ks" stroke-width="4" d="M11 17 L31 41"/>' +
    '<path class="ms" stroke-width="1.2" d="M14 21 L28 37"/>';

  // ferro di cavallo (traino animale)
  I.ferro =
    '<path class="k" d="M10 42 V22 Q10 6 24 6 Q38 6 38 22 V42 H30 V22 Q30 14 24 14 Q18 14 18 22 V42Z"/>' +
    '<circle class="l" cx="14" cy="34" r="1.5"/><circle class="l" cx="14" cy="26" r="1.5"/><circle class="l" cx="17" cy="16" r="1.5"/>' +
    '<circle class="l" cx="34" cy="34" r="1.5"/><circle class="l" cx="34" cy="26" r="1.5"/><circle class="l" cx="31" cy="16" r="1.5"/>' +
    '<rect class="m" x="8" y="40" width="12" height="4" rx="1"/><rect class="m" x="28" y="40" width="12" height="4" rx="1"/>';

  // trattore
  I.trattore =
    '<rect class="k" x="27" y="8" width="3" height="10"/>' +
    '<path class="m" d="M14 26 V18 Q14 16 16 16 H40 Q43 16 43 19 V30 H14Z"/>' +
    '<path class="k" d="M8 28 V10 H22 V28Z"/><rect class="l" x="11" y="13" width="8" height="8"/>' +
    '<circle class="k" cx="14" cy="33" r="11"/><circle class="l" cx="14" cy="33" r="4.5"/>' +
    '<path class="d" d="M14 22 V25 M14 41 V44 M3 33 H6 M22 33 H25"/>' +
    '<circle class="k" cx="38" cy="37" r="6.5"/><circle class="l" cx="38" cy="37" r="2.4"/>';

  // mietitrebbia
  I.mietitrebbia =
    '<rect class="m" x="16" y="16" width="28" height="18" rx="2"/>' +
    '<path class="k" d="M30 16 V7 H40 V16Z"/><rect class="l" x="32" y="9" width="6" height="5"/>' +
    '<path class="m" d="M42 18 H47 V21 H44 V28 H42Z"/>' +
    '<path class="k" d="M3 28 H18 V36 H3Z"/>' +
    '<circle class="l" cx="9" cy="24" r="7"/>' +
    '<path class="ks" stroke-width="1.6" d="M9 17 V31 M2 24 H16 M4 19 L14 29 M14 19 L4 29"/>' +
    '<path class="dk" d="M4 34 H17"/>' +
    '<circle class="k" cx="26" cy="36" r="7"/><circle class="l" cx="26" cy="36" r="2.6"/>' +
    '<circle class="k" cx="40" cy="38" r="5"/><circle class="l" cx="40" cy="38" r="1.8"/>';

  // il genio: capelli arruffati, baffi
  I.einstein =
    '<path class="m hair" stroke-width="1.6" stroke-linejoin="round" style="stroke:var(--ic-2)" d="M7 31 L3 26 L7 23.5 L1.5 18.5 L8 16.5 L5 10 L12 11 L12 4.5 L18 8 L21 2 L25 7 L30 2 L31.5 8 L38 4.5 L37 11 L44 10 L40.5 16.5 L46.5 18.5 L41 23.5 L45 26 L41 31 Q38 18 24 17 Q10 18 7 31Z"/>' +
    '<path class="l face" d="M12 25 Q12 15 24 15 Q36 15 36 25 Q36 37 24 41 Q12 37 12 25Z"/>' +
    '<path class="m hair" d="M11.5 29 Q9 22 14 18.5 Q12.5 24 13.5 30Z M36.5 29 Q39 22 34 18.5 Q35.5 24 34.5 30Z"/>' +
    '<path class="d" d="M8 14 L13 17 M40 14 L35 17 M24 8 L24 14"/>' +
    '<path class="ks brow" stroke-width="1.4" d="M16 22.5 Q18.5 21 21 22.5 M27 22.5 Q29.5 21 32 22.5"/>' +
    '<circle class="k eye" cx="18.6" cy="25.5" r="1.3"/><circle class="k eye" cx="29.4" cy="25.5" r="1.3"/>' +
    '<path class="m nose" d="M24 26 L22.4 30.5 H25.2Z"/>' +
    '<path class="k stache" d="M17.5 33.2 Q20 30.6 24 31.8 Q28 30.6 30.5 33.2 Q27 34.6 24 33.6 Q21 34.6 17.5 33.2Z"/>' +
    '<path class="ks mouth" stroke-width="1" d="M21.5 36 Q24 37 26.5 36"/>';

  // forno a microonde
  I.microonde =
    '<rect class="k" x="4" y="11" width="40" height="26" rx="2.5"/>' +
    '<rect class="l" x="8" y="15" width="24" height="18" rx="1.5"/>' +
    '<path class="ms" stroke-width="1.4" d="M11 20 Q15 18 19 20 Q23 22 27 20 M11 26 Q15 24 19 26 Q23 28 27 26"/>' +
    '<circle class="l" cx="38" cy="18" r="2"/><circle class="l" cx="38" cy="24" r="2"/>' +
    '<rect class="m" x="35.5" y="28.5" width="5" height="3" rx="1"/>' +
    '<rect class="m" x="7" y="37" width="5" height="3"/><rect class="m" x="36" y="37" width="5" height="3"/>';

  // personal computer
  I.pc =
    '<rect class="m" x="6" y="30" width="36" height="7" rx="1.5"/>' +
    '<path class="d" d="M10 33.5 H38"/>' +
    '<rect class="k" x="10" y="5" width="28" height="22" rx="2"/>' +
    '<rect class="l" x="13" y="8" width="22" height="15"/>' +
    '<path class="dk" d="M16 12 H26 M16 15.5 H31 M16 19 H23"/>' +
    '<rect class="k" x="4" y="38" width="40" height="6" rx="1.5"/>' +
    '<path class="d" d="M8 41 H10 M13 41 H15 M18 41 H30 M33 41 H35 M38 41 H40"/>';

  // bilancia: parità
  I.bilancia =
    '<rect class="k" x="22.5" y="8" width="3" height="30"/>' +
    '<circle class="k" cx="24" cy="7" r="3"/>' +
    '<rect class="k" x="6" y="12" width="36" height="3" rx="1.5"/>' +
    '<path class="ms" stroke-width="1.2" d="M9 15 L4 28 M9 15 L14 28 M39 15 L34 28 M39 15 L44 28"/>' +
    '<path class="m" d="M3 28 H15 Q15 34 9 34 Q3 34 3 28Z M33 28 H45 Q45 34 39 34 Q33 34 33 28Z"/>' +
    '<path class="k" d="M15 38 H33 L35 43 H13Z"/>';

  // tocco di laurea: scuola e università
  I.tocco =
    '<path class="k" d="M24 8 L46 18 L24 28 L2 18Z"/>' +
    '<path class="d" d="M10 18 L24 24 L38 18"/>' +
    '<path class="m" d="M12 23 V33 Q24 41 36 33 V23 L24 29Z"/>' +
    '<path class="ks" stroke-width="1.5" d="M42 20 V33"/>' +
    '<circle class="k" cx="42" cy="35" r="2.4"/>';

  // carrozzina: maternità
  I.carrozzina =
    '<path class="k" d="M8 20 H38 Q38 32 23 32 Q8 32 8 20Z"/>' +
    '<path class="m" d="M8 20 Q8 8 21 7 V20Z"/>' +
    '<path class="ks" stroke-width="2" d="M38 20 L42 13 H46"/>' +
    '<path class="d" d="M12 24 H34"/>' +
    '<circle class="k" cx="14" cy="38" r="4.5"/><circle class="l" cx="14" cy="38" r="1.6"/>' +
    '<circle class="k" cx="32" cy="38" r="4.5"/><circle class="l" cx="32" cy="38" r="1.6"/>';

  // calendario: congedo
  I.calendario =
    '<rect class="k" x="6" y="9" width="36" height="34" rx="2.5"/>' +
    '<rect class="m" x="6" y="9" width="36" height="9" rx="2.5"/>' +
    '<rect class="k" x="13" y="5" width="3" height="8" rx="1"/><rect class="k" x="32" y="5" width="3" height="8" rx="1"/>' +
    '<rect class="l" x="10" y="22" width="6" height="5"/><rect class="l" x="21" y="22" width="6" height="5"/><rect class="l" x="32" y="22" width="6" height="5"/>' +
    '<rect class="l" x="10" y="31" width="6" height="5"/><rect class="m" x="21" y="31" width="6" height="5"/><rect class="l" x="32" y="31" width="6" height="5"/>' +
    '<path class="dk" d="M22 33.5 L24 35.5 L26.5 31.5" style="stroke:var(--ic-3)"/>';

  // vassoio del pasto surgelato
  I.surgelati =
    '<rect class="k" x="3" y="12" width="42" height="26" rx="3"/>' +
    '<rect class="l" x="6" y="15" width="20" height="20" rx="2"/>' +
    '<rect class="m" x="29" y="15" width="13" height="9" rx="2"/>' +
    '<rect class="m" x="29" y="26" width="13" height="9" rx="2"/>' +
    '<path class="dk" d="M10 21 Q16 18 22 21 M10 27 Q16 24 22 27"/>' +
    '<path class="d" d="M35.5 4 V10 M32.5 5.5 L38.5 8.5 M38.5 5.5 L32.5 8.5"/>' +
    '<path class="ks" stroke-width="1.6" d="M35.5 3.5 V10.5 M32 5.5 L39 8.5 M39 5.5 L32 8.5"/>';

  // anelli separati: divorzio
  I.anelli =
    '<circle class="ks" stroke-width="4" cx="16" cy="27" r="10"/>' +
    '<circle class="ms" stroke-width="4" cx="33" cy="22" r="10"/>' +
    '<path class="l" d="M12 13 L16 8 L20 13 L16 15Z"/>' +
    '<path class="ks" stroke-width="2" d="M23 41 L27 36 L25 33 L29 28"/>';

  // carta di credito
  I.carta =
    '<rect class="k" x="3" y="10" width="42" height="28" rx="3"/>' +
    '<rect class="m" x="3" y="15" width="42" height="5"/>' +
    '<rect class="l" x="8" y="24" width="8" height="6" rx="1"/>' +
    '<path class="d" d="M8 34 H14 M17 34 H23 M26 34 H32"/>' +
    '<circle class="m" cx="35" cy="28" r="3.5"/><circle class="l" cx="39" cy="28" r="3.5"/>';

  // martelletto del giudice
  I.martelletto =
    '<g transform="rotate(-40 20 18)"><rect class="k" x="8" y="12" width="24" height="11" rx="2"/>' +
    '<rect class="m" x="6" y="11" width="4" height="13" rx="1"/><rect class="m" x="30" y="11" width="4" height="13" rx="1"/>' +
    '<rect class="k" x="18" y="23" width="4" height="20" rx="1.5"/></g>' +
    '<rect class="m" x="24" y="38" width="20" height="5" rx="1.5"/>';

  // stele con leggi scritte
  I.scrittura =
    '<path class="k" d="M12 44 V12 Q12 4 24 4 Q36 4 36 12 V44Z"/>' +
    '<path class="d" d="M17 13 H31 M17 18 H31 M17 23 H31 M17 28 H31 M17 33 H28"/>' +
    '<rect class="m" x="8" y="41" width="32" height="4" rx="1"/>';

  // trireme
  I.trireme =
    '<path class="ms" stroke-width="1.3" d="M10 30 L6 40 M15 31 L12 41 M20 31 L18 41 M25 31 L24 41 M30 31 L30 41 M35 30 L36 40"/>' +
    '<path class="k" d="M2 24 H40 Q44 24 46 20 L45 26 Q43 31 38 31 H8 Q4 31 2 24Z"/>' +
    '<path class="d" d="M8 27 H38"/>' +
    '<rect class="k" x="22" y="6" width="2" height="18"/>' +
    '<path class="l" d="M12 8 H34 L32 20 H14Z"/>' +
    '<path class="m" d="M1 22 L5 26 L2 27Z"/>';

  // telaio con spola
  I.telaio =
    '<rect class="k" x="6" y="5" width="4" height="38" rx="1"/><rect class="k" x="38" y="5" width="4" height="38" rx="1"/>' +
    '<rect class="k" x="5" y="5" width="38" height="4" rx="1"/><rect class="m" x="10" y="34" width="28" height="4"/>' +
    '<path class="ms" stroke-width="1.1" d="M14 9 V34 M18 9 V34 M22 9 V34 M26 9 V34 M30 9 V34 M34 9 V34"/>' +
    '<rect class="l" x="10" y="22" width="28" height="9"/>' +
    '<path class="dk" d="M10 24.5 H38 M10 28.5 H38"/>' +
    '<path class="k" d="M12 17 Q24 13 36 17 Q24 20 12 17Z"/>' +
    '<path class="k" d="M3 43 H13 V45 H3Z M35 43 H45 V45 H35Z"/>';

  // spiga di grano: agricoltura
  I.spiga =
    '<path class="ks" stroke-width="2" d="M24 44 V10"/>' +
    '<path class="m" d="M24 12 Q18 8 19 2 Q25 5 24 12Z"/>' +
    '<path class="k" d="M24 18 Q16 16 15 9 Q23 10 24 18Z M24 18 Q32 16 33 9 Q25 10 24 18Z"/>' +
    '<path class="k" d="M24 26 Q16 24 15 17 Q23 18 24 26Z M24 26 Q32 24 33 17 Q25 18 24 26Z"/>' +
    '<path class="m" d="M24 34 Q16 32 15 25 Q23 26 24 34Z M24 34 Q32 32 33 25 Q25 26 24 34Z"/>' +
    '<path class="d" d="M19 13 L22 16 M29 13 L26 16 M19 21 L22 24 M29 21 L26 24"/>' +
    '<path class="ms" stroke-width="1.6" d="M24 40 Q14 40 10 33 M24 40 Q34 40 38 33"/>';

  // tavoletta cuneiforme
  I.tavoletta =
    '<path class="m" d="M9 7 Q24 3 39 7 Q42 24 39 41 Q24 45 9 41 Q6 24 9 7Z"/>' +
    '<path class="k" d="M13 12 l3 1.5 -3 1.5Z M19 12 l3 1.5 -3 1.5Z M25 12 l3 1.5 -3 1.5Z M31 12 l3 1.5 -3 1.5Z' +
    ' M13 19 l3 1.5 -3 1.5Z M21 19 l3 1.5 -3 1.5Z M29 19 l3 1.5 -3 1.5Z' +
    ' M13 26 l3 1.5 -3 1.5Z M18 26 l3 1.5 -3 1.5Z M26 26 l3 1.5 -3 1.5Z M32 26 l3 1.5 -3 1.5Z' +
    ' M13 33 l3 1.5 -3 1.5Z M20 33 l3 1.5 -3 1.5Z M27 33 l3 1.5 -3 1.5Z"/>' +
    '<path class="d" d="M11 16.5 H37 M11 23.5 H37 M11 30.5 H37"/>';

  // persona
  function persona(x, cls) {
    return '<circle class="' + cls + '" cx="' + x + '" cy="13" r="6"/>' +
      '<path class="' + cls + '" d="M' + (x - 10) + ' 40 V30 Q' + (x - 10) + ' 21 ' + x + ' 21 Q' + (x + 10) + ' 21 ' + (x + 10) + ' 30 V40Z"/>';
  }
  function chip(x, y) {
    return '<rect class="m" x="' + (x - 7) + '" y="' + (y - 7) + '" width="14" height="14" rx="2"/>' +
      '<rect class="l" x="' + (x - 3.5) + '" y="' + (y - 3.5) + '" width="7" height="7" rx="1"/>' +
      '<path class="ms" stroke-width="1.4" d="M' + (x - 3.5) + ' ' + (y - 10) + ' V' + (y - 7) + ' M' + (x + 3.5) + ' ' + (y - 10) + ' V' + (y - 7) +
      ' M' + (x - 3.5) + ' ' + (y + 7) + ' V' + (y + 10) + ' M' + (x + 3.5) + ' ' + (y + 7) + ' V' + (y + 10) +
      ' M' + (x - 10) + ' ' + (y - 3.5) + ' H' + (x - 7) + ' M' + (x - 10) + ' ' + (y + 3.5) + ' H' + (x - 7) +
      ' M' + (x + 7) + ' ' + (y - 3.5) + ' H' + (x + 10) + ' M' + (x + 7) + ' ' + (y + 3.5) + ' H' + (x + 10) + '"/>';
  }
  I.solo = persona(24, "k");
  I.coppia = persona(16, "m") + persona(32, "k");
  I["solo-ia"] = persona(18, "k") + chip(37, 31);
  I["coppia-ia"] = persona(12, "m") + persona(26, "k") + chip(40, 31);

  function svg(name, size, extraClass) {
    return '<svg class="ico' + (extraClass ? " " + extraClass : "") + '" viewBox="0 0 48 48" width="' + size + '" height="' + size + '" aria-hidden="true">' + (I[name] || "") + "</svg>";
  }
  window.Icone = { svg: svg, inner: function (n) { return I[n] || ""; } };
})();
