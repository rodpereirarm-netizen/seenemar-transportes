/* =========================================================================
   SisControle SEDES — Maquete navegável
   Tudo aqui é FICTÍCIO: nomes, números de processo, prazos e documentos
   servem apenas para validar telas, fluxo e perfis com a ASSCOIN.
   Na versão real, os dados vêm do Supabase (Postgres + RLS).
   ========================================================================= */
'use strict';

/* ---------- Data de referência da maquete ---------- */
const HOJE = new Date(2026, 11, 1, 12, 0, 0); // 01/12/2026 — data de referência da planilha (célula N2)
const DATA_PLANILHA = '2026-12-01';
const DIA = 86400000;
const toDate = (s) => new Date(s + 'T12:00:00');
const iso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
const addDias = (s, n) => (s ? iso(new Date(toDate(s).getTime() + n * DIA)) : null);
const diasAte = (s) => (s ? Math.round((toDate(s) - HOJE) / DIA) : Infinity);
const fmt = (s) => (s ? s.split('-').reverse().join('/') : '—');
const fmtCurta = (s) => (s ? s.split('-').reverse().slice(0, 2).join('/') : '—');
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

/* ---------- Ícones (traço único, 24px) ---------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M11 10v8M15 12v6M19 6v12"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-7z"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  checklist: '<path d="M10 6h11M10 12h11M10 18h11"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 20h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  paperclip: '<path d="m21 11-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l8-8"/>',
  search2: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  landmark: '<path d="M3 21h18M5 21V11M19 21V11M9.5 21V11M14.5 21V11M2 11l10-7 10 7z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  chevl: '<path d="m15 18-6-6 6-6"/>',
  chevr: '<path d="m9 18 6-6-6-6"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  stamp: '<path d="M5 22h14M19 18H5v-3a2 2 0 0 1 2-2h3l-1-5a3 3 0 1 1 6 0l-1 5h3a2 2 0 0 1 2 2z"/>',
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const BRASAO = '<span class="brasao brasao-rj" role="img" aria-label="Brasão do Governo do Estado do Rio de Janeiro"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAqCAYAAAA51uKRAAAG8ElEQVR4nL2Ye7BXVRXHP7/Lj8tV4hEYV5CH0mPMYlQoCynEnr5rmsGsLFMLMUmHSpsxsbEJuzpjk9OQZkXiiJWYojIKTQaR9BQGQ2GMxBHsMsQ1H2koGJ/+WOv0O7/D7z6ypjVz5px9ztl7r73Wd6313bum8j+Q4UAdeAZ41QO2/ZdKDAJGAh8CFgGjgCGvejT1P7na8iranepfbZaTW/SpDWT8gVqmHTgOOJNwRyG7gGNL7W8DD5TaQ4HDgBuAGUCtr0nqfX1MqQHzgFOBHwL7Kt8EbgPWAUcD+0vfJwGP5vNw4HfAK71N1J9lasAs4DpgIrCaBkAPAo4C3gn8MpW8F5hMWBICU4WMAt5MH9bpzTJt2Wk0cDOwBvgs0A0MBk4HrgL2ABuB7cBY4Cbg2Xx3KTAOWEtY5NIc96SSQmUrtgRwTf2Geol6s7pKHZTvD1K71D3qbHVICdRXJIBPUb+svqR+Kvt0qo+oPeqJOUY5EFAPUKamTs9BN6n71blqPQd8QF2pHl7pV1cfzH6n5UTT1cdy4sH5z7JS1A3uT5l29WfqPdlhRd471R+od5asVO43pDTJ7NLChqpb1U+ol5f+eaiVMlUAjwUuKwFwErAUmA4cA8yhAeC2vOrAhNIYQwsEAP8AFgK3Jo4+DfwImAZ8r4rZKoC3Azty4o8BU4G7gQeB9wM9+d9rgfk58Qwi0qrKAHQAn8vnq4F3A3/Psf+WChfpoclNbQm2M9VudZT6EfVa9b70OWqH+nN7l6+kizrUxZVvH8x5zlL3qV9T31u4vazMB3KSrep31ZHqIer6xEwtrxP6UEQD4Keot7T4dqd6kvp06d0JrZT5aWqrAeDV6tuNCCrCsM0GqKvSo96m3tiPsm8xAKyx8IOrytSNUN5S6nS9kTuKnFBTp5a+71S/b0TKUYaLi7G2lf77SY71x2yfb0TZn7P9vqoyY9TzsqPqlQZeVhuJq1DmQvUL6ggbya5wXzlXjUkLDFbfVLHWiuy3xMhDBxd9Q6MI5TbgGqKQLQVeBh7J+2KiFBwCbAN+n5HVAwwD/kJzaq/lNRNYDowofdtJ1LuxwDLgQmAvsKK8mkFG+v9MmnqMfcsS9av5X2GZYpxO9VyjLMxv0ffaSrtLbSsGmGKk6rvTFYuNkOtN1qozU+mZ6usNHByvbjSwd4v6LaOkVOUI9fZ8Xm5ELoUyZ+WHXeqafD67F0UuVycYeeT8fHdxKrK9jwWU5VB1Tj7fY5aGcgbekBl3DLAqsdJKFuZVllriaaD8958EHncBv8g29RzoBeASom78gagl2wcw6PUEIHcSZOsa4K3Auf30m0HULXOuOrC3TkTBQ0St+DGB7HWFtn3IOcAbgJNpROMWgkjtBS7opd92IsrmZ3s38HlgUZVCzFPvTZ8eqv62F59fYZSMQu4wkqDqE+osI9G1kjvUcTbq261GHfx3noHw+Wlp+pXAi8BjQFdlZfsIVw4DppTeryLo6S7gdsJtu1tY5qPA88D9wK+B91Dgs2SVReorqe0mI6VPa7GyjeplpXa3kRLOycjoNmrUeeruFv1HpWU0wr/DSgaGYPWPl1awDvg4wWXW0uAfTxBMfwHwMHAEgbU5FQtcDWwm9lu1tPoa4DX5fXZ6oxi3yTJ19SqjzGuU9llGXtlk1JA2I7lNNhJjl42CV5ansl/dBk/aoL7LZo7TZJkqGZ9mFMEt6ocNTjwiO55tc0F8nfqnFoqoXmdU81oqs9Dg1kMNjlzIRZZ2Cb1tVeYZPOZiw/8z1UfVSTaq9HHqXRUlnjGirMtI8TVj762xWxifzy/nQpuIfatNXEf69WgiGZ5BRNjyjIDjgeeISr2MqOKdxPb1AoJsr8t/JgA3Erno68B9iZGFBDtoPj5pYZljU/sX8/4bYyPXqS41aOgUG3g4Mld9RslqHQZpes6o2u0l691vid2Vr97ctMCozM+n6Scb4diufkl90kgFE0sKFNdUI7FtNgjaZJv3TFrivf0pgwHaBUZO+JVBLwbZ4MHjDeKt+rDBEO9Sd+S77xhkvqa+I99tS2tNbqWIlTxTlSMTD2MTPyuJOlbuMI5gbcOBl4CngPXEcVpR294IfJI4ELiByLbNG/4+MFOsfoQRVZs9UJaoxxg8ZH26dKSBt/XGVqXdwFVxjTLy2AYb5H1AmLmyMvle9VkDQ2V5odLeUWlvNXLWk5X3c23hqoEeow0mSPWw0ru9NG9lAcZX2vsJrjKaCOXi1GourQ6qenHTYQYV6FFvUk81wvlt6hdtbMIuMs5x9hhF9nQjdIu0oI3iq0EzvmnQkwMs0xeADyeS3tMceLbbkVboJk6vJqb1HieOzkYT9HVEWmBfjrOLSIYtpS9l/u/yL9NblirJkvoIAAAAAElFTkSuQmCC" alt=""></span>';
const LOGO_RJ = '<span class="logo-rj" role="img" aria-label="Governo do Estado do Rio de Janeiro"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJ0AAAAwCAYAAAALpHjmAAARsElEQVR4nO2cebRdRZXGf/fmvQzEDCQhgYRJREwIkRkCSIIy2YCACJhuDOOCJsjYiMoQ0XQDgoASoRkakEZCFFCZQYRmWEYTAhimRiWGToAMQiBgQshL8r7+46vi1D3vnHtfwJVezbvfWmedoaZdVbv23rV33VuRRBNNrE1U/68JaKLrocl0Tax1NJmuibWOvxfT9QUGAJW/U31NfIzxUZmuG9AfOAi4CjNej49YZxMfc1TWcPcambQ93IcAzwPrJXn2Ax7IlVG4mmii05KuO7ATcDjQknxfBGybvP8YeCR57w0MA64GdqOpfpugloHKUAFOBvYHfgKszKUJuBWYBmxNJgUBNgFeDM99gRnAqo9GchP/39FI0lWAPYDLgI2BR8nUZC9gS2A08DhmxnuAzbBkBNt8EQOAETSlXZdHmaSrYuYYCNwEPAYcD8wHWoEvAd8DlgOzgHnABsB1wJLw7SxgKPAElnBnhXq/SMZ4qVRsoougiOkqwAXAQmyv/RFvDtqBnsD5wGnAkcDdZOr2nHA/AhgF/BY4ATNZ31DHdsBYYN8kfxNdDZLSqyJpFxnPS2qXdKKkFklDJD0i6UFJm+bKtUj6bSh3gKRqqOdPkr4vqTXkuV0ZWnN1NK8ucuUlXStWm/dgFXof3nn+CrgQeAc4jI5qsRvenYJtvXZgOpZss7BbZRPg0JDn6QZroRKu6G5pp9blUiGzF2OakrRqQmMlSa9QW3d7Ur6Su6DjpqdbUlc3YHWOrmiWVJK66/Ux9qGoj7G9Sp30FFUyGz2fP01Lxysdi0qSlo5dvOfdXrFO5a60f/l6FQum2AD4JtlGYBNgCrALsA1Wl/mOtAAbJXX0Tjr+HlbVt2DmOxqYCmwP/AflNuUOWK2vBJYCX03SegQal4X0ecBXkr6MB97CvsMe2J78fDIQ38fM1Ab8FRiZpJ2dpM3DLqJY72Bs014Z6n0E26kR/UM/VwW6ZmAzowxjQ762UO9FZONewS6qF0Ke94DJ2Lwpw2Uh78rQ/5i3GuhsC2kvAuuGtNakjbZA+6SkzoGBtvuAdXLtXZjQ9hIeq4hWPJZLQ55XgH8gMnFO9FVk1bhQ0jhJl0jaTcZeSb51JU2SdJmk6ZLmK8PXk3y9JD0Zvs+S1EfSIeH9ckndQpt5Ol6V9JykkZLGSxqR5NsklD9P0tayGbBYUr+QPiKkj5O0Q3geEdKqku6Q9IKkPSXtGmiMadfKJsQoSbdJejrQiKRhSR8PlvSupB8nNB8Z0k6QtF1Iv66gb/E6OOQ/QNKE8Lx+SOsWxuu5QMt5IX3/OvXdJekxSWPlOWtRNqeL5PkaJekwSd2TPm8n6dZQ/xclbZzUeUTS5xGqbe82SbMljQ60tsl8QWhHYTxHSnoo5HUwIqmkGibgcJmJBsgMcomk+5NO9JT0sMpxbqi8p6Qbc2n7hnbGSVoZBmJP1TJeNeT9hqTjJD0j6feSPhHStwnpLaHc4eF9s5DeIum/Jd0j259/lrROUvcdIf8qSXMlbZGkXRv6Pkm2Rx8I31Ome05mKEm6UtnEXhu+VcL1Q0lPqZxJItNtLql/eN40pLWG9+NDXYOTMSmr7+6QZ6WkOcoWU0XSDSFtgaT/VMbcMf17oU/9VTsPUyU9KguBU1Q7T3FRViQdGuofHtLGhfdPhfTY16qkGvW6F7blLgj3duzu2BM4BtsvFWDn8K0MuwdRel0ol+KfgX1wnLYFmEhHuymq708AT4ZrNJmaawv3PuHbxuF9RbivBk4FDsC75MnYtZPiT8AhwLHA68n3CjYxzgS2CPTl7aiDyFRNmvZGuPcP9QzF7qNGqGB1BJknoB2rrfVwHweE70sb1PU74GDgOLJxAnsKxmIVfiQwLleuKEzZC9vvfcLz2QmdKe0V7JuFbJz/Fu7DAv2Da1vLOPcXYZUorJpHJe0oq5u42quS7lUx3pTF9DUl6REjZQkgSS/LUiivYqO4vzKssrnK1NwgWQqtUrYbvl+ZyojSOGKQaldvLPNAeP6MMpV2jaSfy5JAkvZRR0nXT9LRCX2x7qjKZyuTpserXDIdFPJMk82Dd5SZCFVJF4b0qbJ6lDJpXnT9Sp6/e2Up1COpa7os+aPEOyo3JudLejtpvyJp95D3WXmeJKvNWG5q+PZYuD+kTBv2D7Qsk8dTkm4K9X5gyLfglT0bGI53rpOxpJiZcPU2OBwG9uPdh6MUf8DG4vJQ1z7AJ0O+20Lez2PDenRYdc8CmwO7UhuvBfg68BTwWWycX48lGMBi4Mt4UzIIS6WfUruy24Cv4RW6OF1j2Nn9aliB72OJApYuP8ebhDfw5iTdnS4Bzghlbgc2xL7IiKexlD8US+mvAXdSjueBK8Lz3cCDwLsJLRcAc/F4/QRv6F6pU9+NIT/USvZ2vDnYF2/yTsJzEqHQ9qLQt/T7oaEPPfGcpCeIbgllVobnO8m01hIcrRqPNdEZgX5BdspkMJk6Ohw7gF8ATgkdviUUOBFP5A1kIlS5ewWrhfWAP2Pm+xesWsGMemCodzR2QMeJJ6kj3vP1x++V5HuRKyFNr1d3vl7l8uXT47ei0zOdoassbxmtZWOwJvU1aqtRX8veG9VZOBaR6brjQbwYc+sUbCO9EO434q3zIGAOtrPeDFcfbBelPqnY4Bi8AvolaQtwPHcDLDEmYMl0b0mHipD3y5VNdLUgvZ6/q167RQyW3hvlL2or71cro6Workb9TuloRGea3ih/I3rSccn7UJ0QmC4OwA1YZdyEjddFdRq+GTPg1VgdRWdjFTPnfliCtgGX58r+gFof18XY2I0DfxH2ERZhCZa8M7D6GxnKVrBKnhy+D8EMfSo27sF+uR+E/r1F7URX8WbqKIoH/A/4NM3CUG4r4NsleQHuD3SW4aJAG1jVjiXbDFUDHXtj9XUN8PukbHcciozHyl4ALsECoy/2Y24Wyp6ONwEbltDxR+AXwLlJXSuwL7UIb2Oh9FSovxLo+Soej+FJ3sl47l8lHetg3I2Sjeq7ZJ/RjbIrowxPSBoTDMcx8ta4t+z3miXpJUk3S/qRHErL45PB2JWkO1W7VadOuynuDW1OSL4tl32BEwpL1OKwXJtV2a/WCJNkd8SZDfI9o3KjH9m4T9EvSRuVS3tetRuldSW9n8tzWujD8Nz3nRvQKWV+wIhlnShzu7xZ2aMTea+Q5wolLpOR2GgcHTj2GKz+inAuDuo/iVfj43hzsTXws3Afjo3I0yiWBMuBh8NzFUcX1hT7Y/dFt9z3vYF/70T52/DGKEVnDrVOxEZ1oyNa9VRrPbRiezfFVniO6qn0H5G5j1J05ijZh6H1ULwR/HUn8p6KN38VqA1DPYNjpYNDRSs6FDUuCFeKClapnf19xGosxhcB/0W2My3Cy1jtrcZMnKrlzbC4T+k4tqCOh3Bfv5D7fjI+slU26HF3249a5v4OPiWdYgoO9UVML6mzEXahWLXdjENjyymn92qsWlPk884A7kje5+K5K8MCrMYreJN5RZJ2FFnoLmImNmP2IAuJgsd6CngiKtjpeBqOi87Etsi8OoREXBGIWoB3tRfjVZl3CuexG55MhbZaqHV5pGjF9mULHSXTPGzDRPTA0jrFlthuqeJJ+12SNibU30axRNghtNEbM9qE8L0PHSfqCLIY8SryDtGOyLcXjfAzS/JvhaX7HSW0go+RLWjQzs5kTL0KL9IyAQMen4HYbZJfDPvk3o/Bi6Mdey+eBDZN2q0AiictngoZfoaDt9OA/6lDCJjL38XRh9OxL2ZUqOfaOuXm4cn+NbA+3oScQPlAboqN+JlYdUb8Be9+8yt5QPL8Oo4+CEvKmbm8A8mkc5H0+Fu4FuFNRIr8CgcvjBY8Qb0L0lMUtbc5didF/DSX/g28uOupw/yCL8qb0vmZ+mQyCB8SeBpHMyJmYn9kihlJe4vp6H8FMhtmIV7tc7FDthKImlFCyEQsrSbiXdd8vNs8GvgWZt7JJWVnApcmBE3BE7qmdsVeWP3lmTX9DcdQak2IPCO0UV+1pzbU+rm0Rqee8+G9fsCnyCRa/oRNd+wkTnEltYs/Sql8nx+vQ0cjm+79BullOAvPe4o+yXOV2l8JfoC044Owmh2D1eYyfI5u51yZlVi6pQ18BUuuK7BUmIlttlPpiNswY++JVd1x1Bfv4A6OwZGSiFuw3ZAyq7DXPq7eCrYlpobnPD0v0zEum2IjPHhDsFRNkY+DfgtrCDAjxwUR6dsTuya+gN01eVW1F7XuBihe9GfhMUvxGJbq/1SQP7+Yp2DbL/rR5uL5rIdTsAsszTcJz9/uybcJgY7VWEOlUjsLACjbhl8lxzMlb9HnSNq+YPs7S9I3k/f5sqvlKDlmO1+OnR4r6Y2C8gMkDQ3PN8tx0rw7IcUrsjthmLLYcMQhkk5O3pdLurSgzTKckrTZTdL1nSw3TdLE3LeVkl5Lrt9I2jCpf+sGdc7sZNuSjzitSN7PV3akK4/RBd9SOl+WXVspUpfJcpn+PspO10Qcos7jOuVir+BDgCeF563wqn0DO/aewKszSpJoNz2Lw1wLscM14h9DvtOx8V7BYbbHsKMz4gwaS7mI+Vgtfzv5di61cURCnjJjPMUreMVHrIl6H49dACla8KmKiGH4sORr4X0u5ZhBrUZ5Jpd/c2oPhF5K7W5aOOS4N/CbXN1F/RqWex+aey9yHS3FtvfU5NutWHIeUZA/j0szirKV2CKfq/pl4MyxsuPvHFnyrSM7H3vLpx1ulH//MLtkJZ0T6ozn9J6R9DnVnrHrjKR7KrRZkc/UrcqlX5A8zw10ri+fuijDLao9fRKdw5fUKSPZKT4q5D2+Qd52ZefLkMdgfkG+F5WdhZN84mSj0Ea8BqijlE9xurIDuDfk0j7bgE7JztuIpZLmJe9zlPVhQ/k0UYqD5bODZZgmBw0+OEmU/q1EBfvpZmMf09k4lNMLh57Gk5wUwEbiNODTBVx9OV6tt4Z6/xXYEUuH/cik08lY2uSN8mFkx63fxTHe2O4Qsl2TsJ9uXbw6l2KbUtgwH4hXcVzZr2GXwht0NPQr2P0ykGLje0UoFyVzL+xALzqcALbpFiXtVELdO+ETN93xOD+Ad9B9Qvml2M+Vj/MOwef4oi0G2aGDRWQuqF540xPT4s9De1As9drxGA4K6e9jmyxuupZhTRbpGEzt+C8IYzIotLNB6Nvi0PZfyWmzov8yqWCP+5eBu7Df6xrMHPuR+e92xIx5cFJ2CWaot/FvEd7BvqP78RGmV8PVhgd5ZclAQO2Pa4pozJ8SKcsfB7/oVEkZ0vrTSS6jM60/ot6hgnjP098Z+srKF9GVjy3nGfnDtF9Wf0pbfC4ct6IfxvTEnLw1XnUH4l3pnXhV7oqZ6XW8o5uDV2FffHxpeywB38G7v2vwruffMPO9hSMaqxp0sN5EFw1OWf74fU1strT+RuXWtP6yejv7w/M1pavs/cO2Xy9/ZxZdoaTbFqvG97A4n45V3JFYbQ7H/riXQsNbYPW2Hj7mDhbln8Mugu/i4+lRxD6IXSz1wjlNfIxRpl7PwzuhbbB+3x7r+jexr+sUfP7tYqwuU2yLjxptGeqZhc/kp/HaPfCOuMl0XRBl/0/XDzPXVdiuW4gZZzXW5UPxEfJ9gedwbLM7jlVuiO2/72BjcicsLV/BW+454bnJcF0U9f4UcThmkA2wffcgHU/dDsVSqy+WhK/hGN3bZOGlT+Od7xLMjCto/nFOl0YZ01Xx7nI8dhiPyKXfDPwQB4Kn4231gdhRfD2OyT5MLXP1xSdZvoTjtvXCT018jFFm003E/2kSEf8+IDJjxDJqg+ivUXssejbepa5D7QHDCfgkSlPFdkF09u9fW7GdlzJcGx1PbeTP4bdjt8xAzHzRUXriGrTdxMcMZep1GP6BTh/gl3gzMQ+7Qsbi2Or2OKLQgh3BrdihfBI+ERJ/Bb+aLE64EMfuLiGLHDTRxVBvI7Epdg4vpiNz9MRSbT62zTbGTPcXzGADcbikH5ZoK0M9i7DTuIkujDX9S/8mmvjIaNpVTax1NJmuibWO/wV+XoC4wV3S7wAAAABJRU5ErkJggg==" alt=""></span>';

/* =========================================================================
   DADOS FICTÍCIOS
   ========================================================================= */
// Organograma (Art. 2º do Regimento) — siglas das coordenadorias da DGAF a confirmar
const AREAS = [
  ['SEDES', 'Secretaria de Estado de Desenvolvimento Econômico', 'secretaria', null],
  ['GABSEC', 'Gabinete do Secretário', 'gabinete', 'SEDES'],
  ['CORREG', 'Corregedoria', 'assessoria', 'GABSEC'],
  ['OUVID', 'Ouvidoria', 'assessoria', 'GABSEC'],
  ['ASSCOIN', 'Assessoria de Controle Interno', 'assessoria', 'GABSEC'],
  ['AUDIN', 'Assessoria de Auditoria Interna', 'assessoria', 'GABSEC'],
  ['ASSJUR', 'Assessoria Jurídica', 'assessoria', 'GABSEC'],
  ['CHEGAB', 'Chefia de Gabinete', 'chefia', 'SEDES'],
  ['SUBEXE', 'Subsecretaria Executiva', 'subsecretaria', 'SEDES'],
  ['AGE', 'Assessoria de Gestão Estratégica', 'assessoria', 'SUBEXE'],
  ['ASPO', 'Assessoria de Planejamento e Orçamento', 'assessoria', 'SUBEXE'],
  ['SGP', 'Superintendência de Gestão de Pessoas', 'superintendencia', 'SUBEXE'],
  ['DGAF', 'Diretoria de Administração e Finanças (sigla a confirmar)', 'diretoria', 'SUBEXE'],
  ['COFIN', 'Coordenadoria de Finanças', 'coordenadoria', 'DGAF'],
  ['COCON', 'Coordenadoria de Convênios', 'coordenadoria', 'DGAF'],
  ['COLIC', 'Coordenadoria de Licitações e Contratos', 'coordenadoria', 'DGAF'],
  ['ATI', 'Assessoria de Tecnologia da Informação', 'assessoria', 'SUBEXE'],
  ['SUBICS', 'Subsecretaria de Indústria, Comércio e Serviços', 'subsecretaria', 'SEDES'],
  ['SUBINOV', 'Subsecretaria de Inovação', 'subsecretaria', 'SEDES'],
  ['SUBEEM', 'Subsecretaria de Energia e Economia do Mar', 'subsecretaria', 'SEDES'],
  ['CODIN', 'Companhia de Desenvolvimento Industrial', 'vinculada', 'SEDES'],
  ['AGERIO', 'Agência Estadual de Fomento', 'vinculada', 'SEDES'],
  ['AGENERSA', 'Agência Reguladora de Energia e Saneamento', 'vinculada', 'SEDES'],
  ['FUNDOS', 'Fundos e colegiados (lista a confirmar)', 'colegiado', 'SEDES'],
  ['SUBGAP', 'SUBGAP (nome a confirmar com a ASSCOIN)', 'subsecretaria', 'SEDES'],
  ['AREASTEC', 'Áreas técnicas (a especificar)', 'grupo genérico', 'SEDES'],
  ['GESTCONT', 'Áreas gestoras de contratos (a especificar)', 'grupo genérico', 'SEDES'],
  ['EXT', 'Órgãos externos (interlocução)', 'externo', 'SEDES'],
  ['SECTI', 'Secretaria de Estado de Ciência, Tecnologia e Inovação', 'órgão externo', 'EXT'],
  ['RIOPREV', 'RIOPREVIDÊNCIA', 'órgão externo', 'EXT'],
  ['CGE', 'Controladoria Geral do Estado', 'órgão externo', 'EXT'],
  ['SEPLAG', 'Secretaria de Estado de Planejamento e Gestão', 'órgão externo', 'EXT'],
].map(([sigla, nome, tipo, pai]) => ({ sigla, nome, tipo, pai }));
const AREA = Object.fromEntries(AREAS.map((a) => [a.sigla, a]));
function descendentes(sigla) {
  const out = new Set([sigla]);
  let mudou = true;
  while (mudou) {
    mudou = false;
    for (const a of AREAS) if (a.pai && out.has(a.pai) && !out.has(a.sigla)) { out.add(a.sigla); mudou = true; }
  }
  return out;
}

const PAPEIS = {
  admin: 'Administrador', ascoin: 'Controle Interno (ASSCOIN)', auditoria: 'Auditoria Interna',
  ponto_focal: 'Ponto focal', gestor: 'Gestor',
};
const USERS = [
  { id: 'u2', nome: 'Juliana Prado', papel: 'ascoin', area: 'ASSCOIN', cargo: 'Assessora de Controle Interno', email: 'jprado@sedes.rj.gov.br', ativo: true, troca: false },
  { id: 'u3', nome: 'Renata Duarte', papel: 'ascoin', area: 'ASSCOIN', cargo: 'Analista de Controle Interno', email: 'rduarte@sedes.rj.gov.br', ativo: true, troca: false },
  { id: 'u1', nome: 'Marcelo Teixeira', papel: 'admin', area: 'AGE', cargo: 'Administrador do sistema (ASSGEST)', email: 'mteixeira@sedes.rj.gov.br', ativo: true, troca: false },
  { id: 'u4', nome: 'Roberto Alves', papel: 'auditoria', area: 'AUDIN', cargo: 'Auditor interno', email: 'ralves@sedes.rj.gov.br', ativo: true, troca: false },
  { id: 'u5', nome: 'Fernanda Lopes', papel: 'ponto_focal', area: 'DGAF', cargo: 'Ponto focal da DGAF', email: 'flopes@sedes.rj.gov.br', ativo: true, troca: false },
  { id: 'u6', nome: 'André Siqueira', papel: 'ponto_focal', area: 'CORREG', cargo: 'Ponto focal da Corregedoria', email: 'asiqueira@sedes.rj.gov.br', ativo: true, troca: true },
  { id: 'u9', nome: 'Carla Mendes', papel: 'ponto_focal', area: 'ASPO', cargo: 'Ponto focal da ASPO', email: 'cmendes@sedes.rj.gov.br', ativo: true, troca: false },
  { id: 'u10', nome: 'Tiago Nunes', papel: 'ponto_focal', area: 'SUBINOV', cargo: 'Ponto focal da SUBINOV', email: 'tnunes@sedes.rj.gov.br', ativo: true, troca: true },
  { id: 'u11', nome: 'Aline Torres', papel: 'ponto_focal', perfilNome: 'Colaborador da área', designados: true, area: 'SGP', cargo: 'Analista da Superintendência de Gestão de Pessoas', email: 'atorres@sedes.rj.gov.br', ativo: true, troca: false },
  { id: 'u7', nome: 'Paulo Henrique Costa', papel: 'gestor', area: 'CHEGAB', cargo: 'Chefe de Gabinete', email: 'phcosta@sedes.rj.gov.br', ativo: true, troca: false, restrito: true },
  { id: 'u8', nome: 'Luciana Barros', papel: 'gestor', area: 'SUBEXE', cargo: 'Subsecretária Executiva', email: 'lbarros@sedes.rj.gov.br', ativo: true, troca: false },
];
const USER = Object.fromEntries(USERS.map((u) => [u.id, u]));
const SWITCH = ['u2', 'u3', 'u5', 'u11', 'u6', 'u7', 'u8', 'u4', 'u1'];
const ASSESSORA = 'u2'; // Assessora de Controle Interno: vê e redistribui toda a ASSCOIN
const PONTO_FOCAL = {
  DGAF: 'Fernanda Lopes', COCON: 'Bruno Carvalho', COFIN: 'Patrícia Gomes', COLIC: 'Rafael Moura', ASPO: 'Carla Mendes',
  ATI: 'Luana Brito', CORREG: 'André Siqueira', GABSEC: 'Cláudia Ribeiro', AUDIN: 'Roberto Alves', CHEGAB: 'Marta Souza', SUBGAP: 'Felipe Araújo', SGP: 'Helena Rocha', SUBICS: 'Gustavo Lima', CODIN: 'Marina Castro', OUVID: 'Sérgio Pinto',
  AGE: 'Beatriz Farias', SUBINOV: 'Tiago Nunes', SUBEEM: 'Eduardo Ramos', AGERIO: 'Lívia Moreira',
};

// Status configuráveis (tabela status_acompanhamento)
const STATUS = [
  ['recebida', 'Recebida', 'c-neutral', 1, false],
  ['distribuida', 'Distribuída', 'c-neutral', 2, false],
  ['em_atendimento', 'Em atendimento', 'c-info', 3, false],
  ['respondida_area', 'Respondida pela área', 'c-info', 4, false],
  ['em_analise_ascoin', 'Em análise (ASSCOIN)', 'c-info', 5, false],
  ['devolvida', 'Devolvida', 'c-warn', 6, false],
  ['consolidada', 'Consolidada', 'c-violet', 7, false],
  ['ciencia_chegab', 'Ciência CHEGAB', 'c-violet', 8, false],
  ['enviada_orgao', 'Enviada ao órgão', 'c-violet', 9, false],
  ['em_monitoramento', 'Em monitoramento', 'c-violet', 10, false],
  ['atendida', 'Atendida', 'c-ok', 11, true],
  ['parcialmente_atendida', 'Parcialmente atendida', 'c-serious', 12, true],
  ['nao_atendida', 'Não atendida', 'c-crit', 13, true],
  ['cancelada', 'Cancelada', 'c-neutral', 14, true],
].map(([cod, nome, cls, ordem, final]) => ({ cod, nome, cls, ordem, final }));
const ST = Object.fromEntries(STATUS.map((s) => [s.cod, s]));
// status em que o prazo está com a área (contam para "vencidas" e "a vencer")
const COM_AREA = new Set(['distribuida', 'em_atendimento', 'devolvida', 'em_monitoramento']);
const GRAV = ['Não avaliada', 'Baixa', 'Média', 'Alta', 'Crítica'];
const ORGAOS = ['TCE-RJ', 'CGE-RJ', 'Gabinete do Secretário', 'Interna (SEDES)', 'Não informada'];

// Processos ANONIMIZADOS a partir da planilha MONITORAMENTO DE PROCESSOS — ASSCOIN/SEDES (posição 01/12/2026)
const DEMANDAS = [ { "n": "0001", "nPlan": 1, "org": "Interna (SEDES)", "tipo": "Termo de Ajuste de Contas", "doc": "TAC nº 000/2026 (exemplo)", "sei": "SEI-000000/000901/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Termo de Ajuste de Contas com empresa contratada (exemplo) — manifestação da ASSCOIN", "resumo": "Termo de Ajuste de Contas com empresa contratada (exemplo) — manifestação da ASSCOIN", "obs": "", "restrito": false, "tema": "TACs e ajustes de contas", "analista": "u3", "plan": { "origem": "Interna (SEDES)", "macro": "TACs e ajustes de contas", "areasTxt": null, "entrada": null, "prazo": null, "dias": null, "status": "Em andamento", "situacao": "Sem prazo", "risco": "#VALUE!", "providencia": "Elaborar o despacho da ASSCOIN.", "obs": null, "refExt": "TAC nº 000/2026 (exemplo)" } }, { "n": "0002", "nPlan": 2, "org": "TCE-RJ", "tipo": "Processo TCE-RJ", "doc": "TCE-RJ 900.001-0/2026 (exemplo)", "sei": "SEI-000000/000902/2026", "procOrg": "TCE-RJ 900.001-0/2026 (exemplo)", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Denúncia ao TCE-RJ sobre aquisição de materiais (exemplo)", "resumo": "Denúncia ao TCE-RJ sobre aquisição de materiais (exemplo)", "obs": "Já enviada a resposta", "restrito": true, "tema": "Diligências e decisões do TCE-RJ", "analista": "u2", "plan": { "origem": "TCE-RJ", "macro": "Diligências e decisões do TCE-RJ", "areasTxt": "SEPLAG", "entrada": null, "prazo": null, "dias": null, "status": "Aguardando outra área", "situacao": "Sem prazo", "risco": "#VALUE!", "providencia": "Acompanhar a decisão do TCE-RJ sobre o pedido de prorrogação.", "obs": "Já enviada a resposta", "refExt": "TCE-RJ 900.001-0/2026 (exemplo)" } }, { "n": "0003", "nPlan": 3, "org": "TCE-RJ", "tipo": "Indício SISIND", "doc": "SISIND (exemplo)", "sei": "SEI-000000/000903/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Indício de irregularidade em folha de pagamento (exemplo)", "resumo": "Indício de irregularidade em folha de pagamento (exemplo)", "obs": "Já enviada a resposta", "restrito": false, "tema": "Indícios do TCE-RJ (SISIND)", "analista": "u3", "plan": { "origem": "TCE-RJ", "macro": "Indícios do TCE-RJ (SISIND)", "areasTxt": "Corregedoria, RIOPREVIDÊNCIA, CGE, SEPLAG", "entrada": null, "prazo": null, "dias": null, "status": "Em andamento", "situacao": "Sem prazo", "risco": "#VALUE!", "providencia": "Expedir os ofícios aos órgãos envolvidos.", "obs": "Já enviada a resposta", "refExt": "SISIND (exemplo)" } }, { "n": "0004", "nPlan": 4, "org": "TCE-RJ", "tipo": "Processo TCE-RJ (acórdão)", "doc": "TCE-RJ 900.002-0/2026 (Acórdão 000000/2026, exemplo)", "sei": "SEI-000000/000904/2026", "procOrg": "TCE-RJ 900.002-0/2026 (Acórdão 000000/2026, exemplo)", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Contratação emergencial de serviço continuado (exemplo)", "resumo": "Contratação emergencial de serviço continuado (exemplo)", "obs": "Resposta ainda não enviada pela SEDES", "restrito": false, "tema": "Diligências e decisões do TCE-RJ", "analista": "u2", "plan": { "origem": "TCE-RJ", "macro": "Diligências e decisões do TCE-RJ", "areasTxt": "SUBGAP", "entrada": null, "prazo": null, "dias": null, "status": "A confirmar", "situacao": "Sem prazo", "risco": "#VALUE!", "providencia": "Confirmar se a resposta foi enviada e se houve nova comunicação do TCE-RJ.", "obs": "Resposta ainda não enviada pela SEDES", "refExt": "TCE-RJ 900.002-0/2026 (Acórdão 000000/2026, exemplo)" } }, { "n": "0005", "nPlan": 5, "org": "CGE-RJ", "tipo": "Auditoria CGE-RJ", "doc": "Auditoria CGE-RJ (exemplo)", "sei": "SEI-000000/000905/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": "2026-11-03", "grav": 0, "assunto": "Recomendações sobre contratações e elaboração de normativo (exemplo)", "resumo": "Recomendações sobre contratações e elaboração de normativo (exemplo)", "obs": "Aguardando publicação de resolução", "restrito": false, "tema": "Recomendações e auditorias da CGE-RJ", "analista": "u3", "plan": { "origem": "CGE-RJ", "macro": "Recomendações e auditorias da CGE-RJ", "areasTxt": "Áreas técnicas", "entrada": null, "prazo": "2026-11-03", "dias": -28, "status": "A confirmar", "situacao": "Vencido", "risco": "#VALUE!", "providencia": "Confirmar o envio da resposta e acompanhar a elaboração do normativo.", "obs": "Aguardando publicação de resolução", "refExt": "Auditoria CGE-RJ (exemplo)" } }, { "n": "0006", "nPlan": 6, "org": "TCE-RJ", "tipo": "Rotina SIGFIS/e-TCE", "doc": "SIGFIS/e-TCE", "sei": "SEI-000000/000906/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Cadastro de usuários e monitoramento da atualização dos contratos (rotina contínua)", "resumo": "Cadastro de usuários e monitoramento da atualização dos contratos (rotina contínua)", "obs": "", "restrito": false, "tema": "SIGFIS/e-TCE", "analista": "u2", "plan": { "origem": "TCE-RJ", "macro": "SIGFIS/e-TCE", "areasTxt": "Áreas gestoras de contratos", "entrada": null, "prazo": null, "dias": null, "status": "Em andamento", "situacao": "Sem prazo", "risco": "#VALUE!", "providencia": "Conferir contratos vigentes × SIGFIS e cobrar as áreas.", "obs": null, "refExt": "SIGFIS/e-TCE" } }, { "n": "0007", "nPlan": 7, "org": "Gabinete do Secretário", "tipo": "Resolução", "doc": "Resolução de governança (exemplo)", "sei": "SEI-000000/000907/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": "2026-11-15", "grav": 0, "assunto": "Modelo de governança e gestão por resultados (exemplo)", "resumo": "Modelo de governança e gestão por resultados (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Demandas internas", "analista": "u3", "plan": { "origem": "Gabinete do Secretário", "macro": "Demandas internas", "areasTxt": "Corregedoria, Controle Interno, Auditoria Interna, Ouvidoria", "entrada": null, "prazo": "2026-11-15", "dias": -16, "status": "Em andamento", "situacao": "Vencido", "risco": "#VALUE!", "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Resolução de governança (exemplo)" } }, { "n": "0008", "nPlan": 8, "org": "TCE-RJ", "tipo": "Rotina SIGFIS/e-TCE", "doc": "SIGFIS/e-TCE", "sei": "SEI-000000/000908/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": "2027-02-15", "grav": 0, "assunto": "Módulo de término de mandato (exemplo)", "resumo": "Módulo de término de mandato (exemplo)", "obs": "", "restrito": false, "tema": "SIGFIS/e-TCE", "analista": "u2", "plan": { "origem": "TCE-RJ", "macro": "SIGFIS/e-TCE", "areasTxt": "Diretoria de Administração e Finanças, Controle Interno", "entrada": null, "prazo": "2027-02-15", "dias": 76, "status": "Em andamento", "situacao": "No prazo", "risco": "#VALUE!", "providencia": null, "obs": null, "refExt": "SIGFIS/e-TCE" } }, { "n": "0009", "nPlan": 9, "org": "Interna (SEDES)", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000909/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": "2026-11-03", "grav": 0, "assunto": "Norma orientativa sobre adiantamento (exemplo)", "resumo": "Norma orientativa sobre adiantamento (exemplo)", "obs": "", "restrito": false, "tema": "Fluxos de Adiantamento", "analista": "u3", "plan": { "origem": "Interna (SEDES)", "macro": "Fluxos de Adiantamento", "areasTxt": "Diretoria de Administração e Finanças, Controle Interno", "entrada": null, "prazo": "2026-11-03", "dias": -28, "status": "Em andamento", "situacao": "Vencido", "risco": "#VALUE!", "providencia": null, "obs": null, "refExt": "Demanda interna (exemplo)" } }, { "n": "0010", "nPlan": 10, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000910/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — sistema de governança e integridade (exemplo)", "resumo": "Minuta de resolução — sistema de governança e integridade (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u2", "plan": { "origem": null, "macro": null, "areasTxt": "Gabinete do Secretário, Assessoria de Auditoria Interna, Corregedoria e Ouvidoria", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0011", "nPlan": 11, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000911/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — tratamento de denúncias e acesso à informação (exemplo)", "resumo": "Minuta de resolução — tratamento de denúncias e acesso à informação (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u3", "plan": { "origem": null, "macro": null, "areasTxt": "Controle Interno, Gabinete do Secretário, Diretoria de Administração e Finanças, Corregedoria e Ouvidoria", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0012", "nPlan": 12, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000912/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — código de ética e conduta (exemplo)", "resumo": "Minuta de resolução — código de ética e conduta (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u2", "plan": { "origem": null, "macro": null, "areasTxt": "Controle Interno, Gabinete do Secretário, Ouvidoria, Corregedoria e Superintendência de Gestão de Pessoas", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0013", "nPlan": 13, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000913/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — atividade correicional (exemplo)", "resumo": "Minuta de resolução — atividade correicional (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u3", "plan": { "origem": null, "macro": null, "areasTxt": "Gabinete do Secretário, Corregedoria, Ouvidoria, Assessoria de Auditoria Interna e à Superintendência de Gestão de Pessoas", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0014", "nPlan": 14, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000914/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — regimento da comissão de ética (exemplo)", "resumo": "Minuta de resolução — regimento da comissão de ética (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u2", "plan": { "origem": null, "macro": null, "areasTxt": "Controle Interno, Gabinete do Secretário, Chefe de Gabinete, e à Corregedoria Setorial", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0015", "nPlan": 15, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000915/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — prevenção ao assédio (exemplo)", "resumo": "Minuta de resolução — prevenção ao assédio (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u3", "plan": { "origem": null, "macro": null, "areasTxt": "Gabinete do Secretário, Superintendência de Gestão de Pessoas, Ouvidoria e à Corregedoria Setorial", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0016", "nPlan": 16, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000916/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — gestão de riscos e controles internos (exemplo)", "resumo": "Minuta de resolução — gestão de riscos e controles internos (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u2", "plan": { "origem": null, "macro": null, "areasTxt": "Controle Interno, Gabinete do Secretário, Assessoria de Gestão Estratégica, Assessoria de Auditoria Interna e à Corregedoria Setorial", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0017", "nPlan": 17, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000917/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — estatuto da auditoria interna (exemplo)", "resumo": "Minuta de resolução — estatuto da auditoria interna (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u3", "plan": { "origem": null, "macro": null, "areasTxt": "Gabinete do Secretário, e à Assessoria de Auditoria Interna", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } }, { "n": "0018", "nPlan": 18, "org": "Não informada", "tipo": "Demanda interna", "doc": "Demanda interna (exemplo)", "sei": "SEI-000000/000918/2026", "procOrg": "—", "canal": "—", "receb": null, "prazo": null, "grav": 0, "assunto": "Minuta de resolução — declaração de bens e valores (exemplo)", "resumo": "Minuta de resolução — declaração de bens e valores (exemplo)", "obs": "Aguardando publicação da resolução", "restrito": false, "tema": "Não classificado", "analista": "u2", "plan": { "origem": null, "macro": null, "areasTxt": "Gabinete do Secretário, Superintendência de Gestão de Pessoas e à Corregedoria Setorial", "entrada": null, "prazo": null, "dias": null, "status": null, "situacao": "Sem prazo", "risco": null, "providencia": null, "obs": "Aguardando publicação da resolução", "refExt": "Demanda interna (exemplo)" } } ];
const DEM = Object.fromEntries(DEMANDAS.map((d) => [d.n, d]));
// 1. Analista da ASSCOIN responsável por cada demanda
// A planilha não tem coluna de analista: divisão entre as duas analistas fictícias só para demonstrar a fila
const analistasAscoin = () => USERS.filter((x) => x.papel === 'ascoin');
// 4. Pessoas de cada área (o ponto focal e colegas que podem cuidar do item)
const COLEGAS = { DGAF: ['Ricardo Pires'], COCON: ['Vitor Assis'], CORREG: ['Lúcia Prates'], SGP: ['Aline Torres'], COFIN: ['Daniel Fontes'], ASPO: ['Sônia Reis'], ATI: ['André Siqueira'], SUBINOV: ['Paula Neves'], SUBEEM: ['Igor Matos'], AGE: ['Rita Campos'] };
const pessoasArea = (a) => [PONTO_FOCAL[a], ...(COLEGAS[a] || [])].filter(Boolean);
// 5. Lembrete de ciência (dias corridos sem confirmação do recebimento)
const CIENCIA_CFG = { lembrete: 2, chefia: 3 };
// Temas: classificação de cada demanda. A reincidência passa a ser calculada pelo tema (24 meses).
// Tema = macroprocesso da matriz de riscos (coluna F da planilha)
const TEMAS = [...new Set(DEMANDAS.map((d) => d.tema))];
const DEM_HIST = [];
function anteriores(tema, receb, n = '') { const lim = addDias(receb, -730); return [...DEM_HIST.map((h) => ({ id: h.id, receb: h.receb, tema: h.tema })), ...DEMANDAS.filter((d) => d.n !== n).map((d) => ({ id: `DEM-2026-${d.n}`, receb: d.receb, tema: d.tema }))].filter((x) => x.tema === tema && x.receb < receb && x.receb >= lim).sort((a, b) => b.receb.localeCompare(a.receb)); }
function recalcReinc() { DEMANDAS.forEach((d) => { const a = anteriores(d.tema, d.receb, d.n); d.reinc = a.length ? a.map((x) => x.id).join(', ') : undefined; }); }
recalcReinc();

// Itens de acompanhamento: [origem-ref, seq, área, status, prazo original, prazo vigente, gravidade, restrito, título, resumo, observações, devoluções]
const ITENS = [["0001", 1, "ASSCOIN", "em_atendimento", null, null, 0, false, "Termo de Ajuste de Contas com empresa contratada (exemplo) — manifestação da ASSCOIN", "A planilha não indica área envolvida; o item fica com a própria ASSCOIN. Próxima providência: Elaborar o despacho da ASSCOIN.", "Status na planilha: Em andamento.", 0],
   ["0002", 1, "SEPLAG", "em_atendimento", null, null, 0, true, "Denúncia ao TCE-RJ sobre aquisição de materiais (exemplo)", "Área envolvida segundo a planilha: “SEPLAG”. Próxima providência: Acompanhar a decisão do TCE-RJ sobre o pedido de prorrogação.", "Status na planilha: Aguardando outra área. Observações: Já enviada a resposta", 0],
   ["0003", 1, "CORREG", "em_atendimento", null, null, 0, false, "Indício de irregularidade em folha de pagamento (exemplo)", "Área envolvida segundo a planilha: “Corregedoria, RIOPREVIDÊNCIA, CGE, SEPLAG”. Próxima providência: Expedir os ofícios aos órgãos envolvidos.", "Status na planilha: Em andamento. Observações: Já enviada a resposta", 0],
   ["0003", 2, "RIOPREV", "em_atendimento", null, null, 0, false, "Indício de irregularidade em folha de pagamento (exemplo)", "Área envolvida segundo a planilha: “Corregedoria, RIOPREVIDÊNCIA, CGE, SEPLAG”. Próxima providência: Expedir os ofícios aos órgãos envolvidos.", "Status na planilha: Em andamento. Observações: Já enviada a resposta", 0],
   ["0003", 3, "CGE", "em_atendimento", null, null, 0, false, "Indício de irregularidade em folha de pagamento (exemplo)", "Área envolvida segundo a planilha: “Corregedoria, RIOPREVIDÊNCIA, CGE, SEPLAG”. Próxima providência: Expedir os ofícios aos órgãos envolvidos.", "Status na planilha: Em andamento. Observações: Já enviada a resposta", 0],
   ["0003", 4, "SEPLAG", "em_atendimento", null, null, 0, false, "Indício de irregularidade em folha de pagamento (exemplo)", "Área envolvida segundo a planilha: “Corregedoria, RIOPREVIDÊNCIA, CGE, SEPLAG”. Próxima providência: Expedir os ofícios aos órgãos envolvidos.", "Status na planilha: Em andamento. Observações: Já enviada a resposta", 0],
   ["0004", 1, "SUBGAP", "em_atendimento", null, null, 0, false, "Contratação emergencial de serviço continuado (exemplo)", "Área envolvida segundo a planilha: “SUBGAP”. Próxima providência: Confirmar se a resposta foi enviada e se houve nova comunicação do TCE-RJ.", "Status na planilha: A confirmar. Observações: Resposta ainda não enviada pela SEDES", 0],
   ["0005", 1, "AREASTEC", "em_atendimento", "2026-11-03", "2026-11-03", 0, false, "Recomendações sobre contratações e elaboração de normativo (exemplo)", "Área envolvida segundo a planilha: “Áreas técnicas”. Próxima providência: Confirmar o envio da resposta e acompanhar a elaboração do normativo.", "Status na planilha: A confirmar. Observações: Aguardando publicação de resolução", 0],
   ["0006", 1, "GESTCONT", "em_atendimento", null, null, 0, false, "Cadastro de usuários e monitoramento da atualização dos contratos (rotina contínua)", "Área envolvida segundo a planilha: “Áreas gestoras de contratos”. Próxima providência: Conferir contratos vigentes × SIGFIS e cobrar as áreas.", "Status na planilha: Em andamento.", 0],
   ["0007", 1, "CORREG", "em_atendimento", "2026-11-15", "2026-11-15", 0, false, "Modelo de governança e gestão por resultados (exemplo)", "Área envolvida segundo a planilha: “Corregedoria, Controle Interno, Auditoria Interna, Ouvidoria”.", "Status na planilha: Em andamento. Observações: Aguardando publicação da resolução", 0],
   ["0007", 2, "AUDIN", "em_atendimento", "2026-11-15", "2026-11-15", 0, false, "Modelo de governança e gestão por resultados (exemplo)", "Área envolvida segundo a planilha: “Corregedoria, Controle Interno, Auditoria Interna, Ouvidoria”.", "Status na planilha: Em andamento. Observações: Aguardando publicação da resolução", 0],
   ["0007", 3, "OUVID", "em_atendimento", "2026-11-15", "2026-11-15", 0, false, "Modelo de governança e gestão por resultados (exemplo)", "Área envolvida segundo a planilha: “Corregedoria, Controle Interno, Auditoria Interna, Ouvidoria”.", "Status na planilha: Em andamento. Observações: Aguardando publicação da resolução", 0],
   ["0008", 1, "DGAF", "em_atendimento", "2027-02-15", "2027-02-15", 0, false, "Módulo de término de mandato (exemplo)", "Área envolvida segundo a planilha: “Diretoria de Administração e Finanças, Controle Interno”.", "Status na planilha: Em andamento.", 0],
   ["0009", 1, "DGAF", "em_atendimento", "2026-11-03", "2026-11-03", 0, false, "Norma orientativa sobre adiantamento (exemplo)", "Área envolvida segundo a planilha: “Diretoria de Administração e Finanças, Controle Interno”.", "Status na planilha: Em andamento.", 0],
   ["0010", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — sistema de governança e integridade (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Assessoria de Auditoria Interna, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0010", 2, "AUDIN", "em_monitoramento", null, null, 0, false, "Minuta de resolução — sistema de governança e integridade (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Assessoria de Auditoria Interna, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0010", 3, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — sistema de governança e integridade (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Assessoria de Auditoria Interna, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0010", 4, "OUVID", "em_monitoramento", null, null, 0, false, "Minuta de resolução — sistema de governança e integridade (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Assessoria de Auditoria Interna, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0011", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — tratamento de denúncias e acesso à informação (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Diretoria de Administração e Finanças, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0011", 2, "DGAF", "em_monitoramento", null, null, 0, false, "Minuta de resolução — tratamento de denúncias e acesso à informação (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Diretoria de Administração e Finanças, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0011", 3, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — tratamento de denúncias e acesso à informação (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Diretoria de Administração e Finanças, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0011", 4, "OUVID", "em_monitoramento", null, null, 0, false, "Minuta de resolução — tratamento de denúncias e acesso à informação (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Diretoria de Administração e Finanças, Corregedoria e Ouvidoria”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0012", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — código de ética e conduta (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Ouvidoria, Corregedoria e Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0012", 2, "OUVID", "em_monitoramento", null, null, 0, false, "Minuta de resolução — código de ética e conduta (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Ouvidoria, Corregedoria e Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0012", 3, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — código de ética e conduta (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Ouvidoria, Corregedoria e Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0012", 4, "SGP", "em_monitoramento", null, null, 0, false, "Minuta de resolução — código de ética e conduta (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Ouvidoria, Corregedoria e Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0013", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — atividade correicional (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Corregedoria, Ouvidoria, Assessoria de Auditoria Interna e à Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0013", 2, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — atividade correicional (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Corregedoria, Ouvidoria, Assessoria de Auditoria Interna e à Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0013", 3, "OUVID", "em_monitoramento", null, null, 0, false, "Minuta de resolução — atividade correicional (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Corregedoria, Ouvidoria, Assessoria de Auditoria Interna e à Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0013", 4, "AUDIN", "em_monitoramento", null, null, 0, false, "Minuta de resolução — atividade correicional (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Corregedoria, Ouvidoria, Assessoria de Auditoria Interna e à Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0013", 5, "SGP", "em_monitoramento", null, null, 0, false, "Minuta de resolução — atividade correicional (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Corregedoria, Ouvidoria, Assessoria de Auditoria Interna e à Superintendência de Gestão de Pessoas”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0014", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — regimento da comissão de ética (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Chefe de Gabinete, e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0014", 2, "CHEGAB", "em_monitoramento", null, null, 0, false, "Minuta de resolução — regimento da comissão de ética (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Chefe de Gabinete, e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0014", 3, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — regimento da comissão de ética (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Chefe de Gabinete, e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0015", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — prevenção ao assédio (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Superintendência de Gestão de Pessoas, Ouvidoria e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0015", 2, "SGP", "em_monitoramento", null, null, 0, false, "Minuta de resolução — prevenção ao assédio (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Superintendência de Gestão de Pessoas, Ouvidoria e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0015", 3, "OUVID", "em_monitoramento", null, null, 0, false, "Minuta de resolução — prevenção ao assédio (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Superintendência de Gestão de Pessoas, Ouvidoria e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0015", 4, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — prevenção ao assédio (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Superintendência de Gestão de Pessoas, Ouvidoria e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0016", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — gestão de riscos e controles internos (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Assessoria de Gestão Estratégica, Assessoria de Auditoria Interna e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0016", 2, "AGE", "em_monitoramento", null, null, 0, false, "Minuta de resolução — gestão de riscos e controles internos (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Assessoria de Gestão Estratégica, Assessoria de Auditoria Interna e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0016", 3, "AUDIN", "em_monitoramento", null, null, 0, false, "Minuta de resolução — gestão de riscos e controles internos (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Assessoria de Gestão Estratégica, Assessoria de Auditoria Interna e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0016", 4, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — gestão de riscos e controles internos (exemplo)", "Área envolvida segundo a planilha: “Controle Interno, Gabinete do Secretário, Assessoria de Gestão Estratégica, Assessoria de Auditoria Interna e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0017", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — estatuto da auditoria interna (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, e à Assessoria de Auditoria Interna”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0017", 2, "AUDIN", "em_monitoramento", null, null, 0, false, "Minuta de resolução — estatuto da auditoria interna (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, e à Assessoria de Auditoria Interna”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0018", 1, "GABSEC", "em_monitoramento", null, null, 0, false, "Minuta de resolução — declaração de bens e valores (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Superintendência de Gestão de Pessoas e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0018", 2, "SGP", "em_monitoramento", null, null, 0, false, "Minuta de resolução — declaração de bens e valores (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Superintendência de Gestão de Pessoas e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0],
   ["0018", 3, "CORREG", "em_monitoramento", null, null, 0, false, "Minuta de resolução — declaração de bens e valores (exemplo)", "Área envolvida segundo a planilha: “Gabinete do Secretário, Superintendência de Gestão de Pessoas e à Corregedoria Setorial”.", "Status na planilha: não preenchido. Observações: Aguardando publicação da resolução", 0]
].map(([ref, seq, area, status, prazoOrig, prazo, grav, restrito, titulo, resumo, obs, devol]) => {
  const chk = ref.startsWith('CHK');
  const id = `${ref}-${String(seq).padStart(2, '0')}`;
  return {
    id, ref, seq, area, status, prazoOrig, prazo, grav, restrito, titulo, resumo, obs, devol,
    origem: chk ? 'checklist' : 'demanda_externa',
    numero: chk ? `CHK-2026-${ref.slice(3)}/${String(seq).padStart(2, '0')}` : `DEM-2026-${ref}/${String(seq).padStart(2, '0')}`,
    receb: chk ? '2026-11-06' : DEM[ref].receb || DATA_PLANILHA,
    distrib: DATA_PLANILHA, real: !chk,
    extra: [],
  };
});
const ITEM = Object.fromEntries(ITENS.map((i) => [i.id, i]));
ITEM['0012-04'].respNome = 'Aline Torres';

let PRORROGACOES = [];

const NOTIFS_REAIS = [{"id": 100, "para": ["ascoin", "admin"], "tipo": "atraso", "quando": "2026-12-01 07:00", "txt": "DEM-2026-0005/01 está 28 dias em atraso (AREASTEC).", "item": "0005-01", "lida": false}, {"id": 101, "para": ["ascoin", "admin"], "tipo": "atraso", "quando": "2026-12-01 07:00", "txt": "DEM-2026-0007/01 está 16 dias em atraso (CORREG).", "item": "0007-01", "lida": false}, {"id": 102, "para": ["ascoin", "admin"], "tipo": "atraso", "quando": "2026-12-01 07:00", "txt": "DEM-2026-0007/02 está 16 dias em atraso (AUDIN).", "item": "0007-02", "lida": false}, {"id": 103, "para": ["ascoin", "admin"], "tipo": "atraso", "quando": "2026-12-01 07:00", "txt": "DEM-2026-0007/03 está 16 dias em atraso (OUVID).", "item": "0007-03", "lida": false}, {"id": 104, "para": ["ascoin", "admin"], "tipo": "atraso", "quando": "2026-12-01 07:00", "txt": "DEM-2026-0009/01 está 28 dias em atraso (DGAF).", "item": "0009-01", "lida": false}];
let NOTIFS = [
  { id: 20, user: 'u2', para: [], tipo: 'assinatura', quando: '2026-11-12 11:05', txt: 'Você foi indicado para assinar o parecer REL-2026-0010 (Revisou).', rel: 'REL-2026-0010', lida: false },
  { id: 21, user: 'u5', para: [], tipo: 'assinatura', quando: '2026-11-12 11:05', txt: 'Você foi indicado para assinar o parecer REL-2026-0010 (Ciência da área).', rel: 'REL-2026-0010', lida: false },
  { id: 9, para: ['ascoin', 'admin'], tipo: 'sistema', quando: '2026-12-01 08:30', txt: 'Planilha de monitoramento importada: 18 processos e 47 itens por área. Há campos vazios a completar (ver Visão da planilha).', lida: false },
];
NOTIFS.push(...NOTIFS_REAIS);

let LIXEIRA = [];

let TRILHA = [
  { em: '2026-12-01 08:30:12', user: 'jprado', tabela: 'demandas', reg: 'planilha_monitoramento.xlsx', acao: 'INSERT', resumo: 'Importou 18 processos da planilha de monitoramento da ASSCOIN', antes: null, depois: { processos: 18, itens_por_area: 47, campos_vazios: 'ver Visão da planilha' } },
  { em: '2026-11-12 11:05:40', user: 'rduarte', tabela: 'relatorios', reg: 'REL-2026-0010', acao: 'SIGN', resumo: 'Assinou eletronicamente o parecer do checklist', antes: null, depois: { papel_assinatura: 'Elaborou', assinaturas: '1 de 3' } },
  { em: '2026-11-12 11:01:18', user: 'rduarte', tabela: 'relatorios', reg: 'REL-2026-0010', acao: 'INSERT', resumo: 'Gerou o parecer do checklist CHK-2026-0010', antes: null, depois: { responsaveis: 'Renata Duarte, Juliana Prado, Fernanda Lopes', codigo: 'SEDES-H3RT-8KQP-W2ZN' } },
];

// Checklists
const MODELOS = [
  { cod: 'CONV-CEL', nome: 'Convênios — Celebração', area: 'COCON', versao: 3, status: 'publicado', em: '2026-09-15', itens: 12, uso: 9 },
  { cod: 'CONV-CEL', nome: 'Convênios — Celebração', area: 'COCON', versao: 4, status: 'rascunho', em: null, itens: 13, uso: 0 },
  { cod: 'CONV-PC', nome: 'Convênios — Prestação de contas', area: 'COCON', versao: 2, status: 'publicado', em: '2026-08-02', itens: 15, uso: 6 },
  { cod: 'CONT-FISC', nome: 'Contratos — Fiscalização', area: 'COLIC', versao: 1, status: 'rascunho', em: null, itens: 10, uso: 0 },
];
const CK_ITENS = [
  ['Habilitação do convenente', 'O convenente comprovou regularidade fiscal perante a Fazenda Federal, Estadual e Municipal?', 'LC 101/2000, art. 25, §1º, IV, "a"'],
  ['Habilitação do convenente', 'Há comprovação de regularidade com a Seguridade Social (CND previdenciária)?', 'CF, art. 195, §3º'],
  ['Habilitação do convenente', 'Foi verificada a inexistência de pendências em cadastros de inadimplência do Estado?', 'Norma estadual de transferências (a indicar)'],
  ['Plano de trabalho', 'O plano de trabalho descreve objeto, metas, etapas e indicadores mensuráveis?', 'Lei 14.133/2021, art. 184'],
  ['Plano de trabalho', 'O plano de trabalho foi aprovado pela autoridade competente?', 'Regimento Interno SEDES'],
  ['Instrução processual', 'Consta declaração de disponibilidade orçamentária e nota de empenho?', 'Lei 4.320/1964, arts. 58 a 61'],
  ['Habilitação do convenente', 'Há certidão de regularidade do FGTS válida na data da celebração?', 'Lei 8.036/1990, art. 27'],
  ['Instrução processual', 'Consta parecer jurídico sobre a minuta do convênio?', 'Lei 14.133/2021, art. 53 c/c art. 184'],
  ['Instrução processual', 'A contrapartida do convenente está prevista e comprovada?', 'LDO vigente'],
  ['Instrução processual', 'Foi designado gestor/fiscal do convênio?', 'Lei 14.133/2021, art. 117 c/c art. 184'],
  ['Plano de trabalho', 'O cronograma de desembolso está compatível com as metas?', 'Lei 14.133/2021, art. 184'],
  ['Publicidade', 'O extrato do convênio foi publicado no DOERJ?', 'Lei 14.133/2021, art. 184 (publicidade)'],
].map(([secao, q, lei], i) => ({ n: i + 1, secao, q, lei, cond: [4, 5, 9, 11].includes(i + 1) ? 'Prévia' : null }));
let APLICACOES = [
  { n: '0012', modelo: 'CONV-CEL v3', objeto: 'Convênio nº 019/2026 — Município de Serra Alta (fictício)', sei: 'SEI-220006/004377/2026', area: 'COCON', momento: 'Prévia', resp: 'Renata Duarte', inicio: '2026-11-10', lote: 'L-2026-04',
    respostas: { 1: ['conforme', '', 'Doc. 81234567'], 2: ['conforme', '', 'Doc. 81234570'], 3: ['conforme', '', ''], 4: ['com_ressalva', 'Indicadores da meta 2 não têm linha de base.', 'Doc. 81234601'], 5: ['conforme', '', 'Doc. 81234612'], 6: ['conforme', '', 'Doc. 81234650'], 7: ['nao_conforme', 'CRF vencida em 02/11/2026, antes da data prevista de assinatura.', 'Doc. 81234575'], 8: ['nao_se_aplica', 'Minuta padrão aprovada pela ASSJUR (parecer referencial).', ''], 9: ['conforme', '', 'Doc. 81234660'] } },
  { n: '0011', modelo: 'CONV-CEL v3', objeto: 'Convênio nº 017/2026 — Município de Vale do Ipê (fictício)', sei: 'SEI-220006/004190/2026', area: 'COCON', momento: 'Prévia', resp: 'Renata Duarte', inicio: '2026-11-03', lote: 'L-2026-04' },
  { n: '0010', modelo: 'CONV-CEL v3', objeto: 'Convênio nº 016/2026 — Município de Rio Claro do Norte (fictício)', sei: 'SEI-220006/004155/2026', area: 'COCON', momento: 'Prévia', resp: 'Renata Duarte', inicio: '2026-11-05', lote: 'L-2026-04' },
  { n: '0009', modelo: 'CONV-PC v2', objeto: 'Prestação de contas — Convênio nº 004/2025', sei: 'SEI-220006/003120/2026', area: 'COCON', momento: 'Posterior', resp: 'Renata Duarte', inicio: '2026-10-14', lote: '—' },
  { n: '0008', modelo: 'CONV-PC v2', objeto: 'Prestação de contas — Convênio nº 002/2025', sei: 'SEI-220006/002984/2026', area: 'COCON', momento: 'Posterior', resp: 'Juliana Prado', inicio: '2026-10-01', lote: '—' },
  { n: '0007', modelo: 'CONV-CEL v3', objeto: 'Convênio nº 014/2026 — Município de Campo Belo do Sul (fictício)', sei: 'SEI-220006/002877/2026', area: 'COCON', momento: 'Prévia', resp: 'Renata Duarte', inicio: '2026-09-22', lote: 'L-2026-04' },
  { n: '0006', modelo: 'CONV-CEL v2', objeto: 'Convênio nº 011/2026 — Consórcio Intermunicipal Serra Verde (fictício)', sei: 'SEI-220006/002401/2026', area: 'COCON', momento: 'Prévia', resp: 'Juliana Prado', inicio: '2026-08-18', lote: '—' },
  { n: '0005', modelo: 'CONV-PC v1', objeto: 'Prestação de contas — Convênio nº 019/2024', sei: 'SEI-220006/001930/2026', area: 'COCON', momento: 'Posterior', resp: 'Renata Duarte', inicio: '2026-07-07', lote: '—' },
];
// Regras de abertura automática: ao cadastrar um processo deste tipo, o checklist já nasce aberto
let TIPOS_PROC = [
  { id: 'conv-cel', nome: 'Convênio — celebração', modelo: 'CONV-CEL', momento: 'Prévia', area: 'COCON', resp: 'u3', prazo: 10, ativo: true, analisar: 'Todos' },
  { id: 'conv-pc', nome: 'Convênio — prestação de contas', modelo: 'CONV-PC', momento: 'Posterior', area: 'COCON', resp: 'u3', prazo: 20, ativo: true, analisar: 'Todos' },
  { id: 'cont-fisc', nome: 'Contrato — fiscalização', modelo: 'CONT-FISC', momento: 'Posterior', area: 'COLIC', resp: 'u2', prazo: 15, ativo: false, analisar: 'Amostra' },
];
const versaoVigente = (cod) => MODELOS.filter((m) => m.cod === cod && m.status === 'publicado').sort((a, b) => b.versao - a.versao)[0];
// Processos cadastrados sem checklist (tipo sem regra ativa ou sem modelo publicado)
let PROCESSOS_SEM = [
  { sei: 'SEI-220006/004402/2026', tipo: 'Contrato — fiscalização', objeto: 'Contrato nº 027/2025 — Suporte de TI', area: 'COLIC', entrada: '2026-11-11', motivo: 'Regra desativada: modelo CONT-FISC ainda em rascunho' },
];
const LOTES = { 'L-2026-04': { nome: 'Convênios celebrados — 2º semestre/2026', pop: 48, amostra: 12, metodo: 'Aleatória simples, semente 20261103' } };
APLICACOES[0].anexos = { 7: ['CRF_FGTS_vencida_02-11-2026.pdf'], 4: ['Plano_de_trabalho_v2.pdf'] };
APLICACOES.forEach((a) => { a.origem = ['0012', '0011', '0010'].includes(a.n) ? 'auto' : 'manual'; a.tipoProc = a.modelo.startsWith('CONV-PC') ? 'Convênio — prestação de contas' : 'Convênio — celebração'; a.prazoAnalise = addDias(a.inicio, a.modelo.startsWith('CONV-PC') ? 20 : 10); });
const PAPEIS_ASSINATURA = ['Elaborou', 'Revisou', 'Aprovou', 'Ciência da área'];
// Relatórios (pareceres) gerados a partir dos checklists. Cada um pode ter vários responsáveis.
let RELATORIOS = [
  { id: 'REL-2026-0011', apl: '0011', criadoEm: '2026-11-06 15:10', criadoPor: 'u3', codigo: 'SEDES-4F7K-Q29M-XT8D', hash: '9f3c1a7be0d24c55a8e1f06b7d93e2c4417fa9d0b6c38e5512aa47d09c1e6b3f',
    conclusao: 'Foram identificadas duas não conformidades que impedem a celebração nas condições atuais. Recomenda-se à COCON sanear os itens 7 e 11 antes da assinatura do termo.',
    sigs: [{ u: 'u3', papel: 'Elaborou', em: '2026-11-06 15:22' }, { u: 'u2', papel: 'Aprovou', em: '2026-11-06 16:42' }] },
  { id: 'REL-2026-0010', apl: '0010', criadoEm: '2026-11-12 11:01', criadoPor: 'u3', codigo: 'SEDES-H3RT-8KQP-W2ZN', hash: null,
    conclusao: 'O processo atende aos requisitos de celebração, com uma ressalva sobre a contrapartida. Recomenda-se a juntada do comprovante antes da publicação do extrato.',
    sigs: [{ u: 'u3', papel: 'Elaborou', em: '2026-11-12 11:05' }, { u: 'u2', papel: 'Revisou', em: null }, { u: 'u5', papel: 'Ciência da área', em: null }] },
  { id: 'REL-2026-0009', apl: '0009', criadoEm: '2026-10-21 09:40', criadoPor: 'u3', codigo: 'SEDES-9QW2-L7HN-3RCE', hash: '41d0e7c93ab25f6e8c1d47b0a9e36f2c58d1b7a4e09c3f6d2b8a1e5c7f40d93a',
    conclusao: 'Prestação de contas regular, com ressalva quanto à metodologia de aferição das metas.',
    sigs: [{ u: 'u3', papel: 'Elaborou', em: '2026-10-21 10:08' }] },
  { id: 'REL-2026-0008', apl: '0008', criadoEm: '2026-10-09 14:00', criadoPor: 'u2', codigo: 'SEDES-2MXA-7TQE-K9LD', hash: '7b21d0c4e9a3f58e12c6b0d47a93e5f2c18d4b7a0e63f9c2d5b1a8e7c40f9d36',
    conclusao: 'Prestação de contas regular. Não há pendências a tratar.',
    sigs: [{ u: 'u2', papel: 'Elaborou', em: '2026-10-09 14:12' }, { u: 'u4', papel: 'Revisou', em: '2026-10-10 09:31' }] },
  { id: 'REL-2026-0007', apl: '0007', criadoEm: '2026-09-29 10:20', criadoPor: 'u3', codigo: 'SEDES-QF8N-3WRB-6YTC', hash: '0c9e4b7a2d61f835e0a9c4d7b2f16e83a5d0c9b47e2f18a6d3c5b0e9f7a24d81',
    conclusao: 'Uma não conformidade identificada e encaminhada à COCON para saneamento.',
    sigs: [{ u: 'u3', papel: 'Elaborou', em: '2026-09-29 10:34' }, { u: 'u2', papel: 'Revisou', em: '2026-09-29 15:02' }, { u: 'u8', papel: 'Aprovou', em: '2026-09-30 11:47' }] },
  { id: 'REL-2026-0006', apl: '0006', criadoEm: '2026-08-25 16:05', criadoPor: 'u2', codigo: 'SEDES-7LKD-PE4V-N8SG', hash: 'd27a9c0e5b3f1846a2c7e9d0b5f38a1c6e4d2b9f07a3c5e8d1b6f4a29c0e7d53',
    conclusao: 'Processo apto à celebração.',
    sigs: [{ u: 'u2', papel: 'Elaborou', em: '2026-08-25 16:19' }] },
  { id: 'REL-2026-0005', apl: '0005', criadoEm: '2026-07-15 10:00', criadoPor: 'u3', codigo: 'SEDES-C5TY-M2HW-R7QB', hash: 'e81b5d2c9a07f364b1e8d5c2a9f70e36b4d1c8a5e2f97b03d6c4a1e8b5f2d907',
    conclusao: 'Prestação de contas regular com ressalvas.',
    sigs: [{ u: 'u3', papel: 'Elaborou', em: '2026-07-15 10:09' }, { u: 'u2', papel: 'Aprovou', em: '2026-07-15 17:26' }] },
];
let ASSINATURAS = [
  { codigo: 'SEDES-PX7D-41KM-Z8RA', tipo: 'Parecer de checklist REL-2026-0009 (exemplo)', nome: 'Juliana Prado', cargo: 'Assessora de Controle Interno', em: '2026-10-02 11:20', hash: '5ad0e93c7b1f24e8a6c0d95b3e72f1a8c4d6b0e97a35f2c18d4e6b0a9c7f13e52' },
];


/* =========================================================================
   ESTADO E REGRAS DE VISIBILIDADE (espelham as políticas RLS propostas)
   ========================================================================= */
const state = { userId: 'u2', route: 'painel', q: '', ladAberto: new Set(['o:TCE-RJ', 'o:CGE-RJ', 'o:Gabinete do Secretário', 'o:Interna (SEDES)', 'o:Não informada', 'o:Checklist']), filtros: { periodo: 'ano', orgao: '', area: '', origem: '', grav: '' }, pendTab: 'todas', ckTab: 'pool', menuExp: false, ctxAberto: false, extraW: [], ag: { mes: '2026-12', vista: 'mes', tipos: new Set(['item', 'orgao', 'monit', 'checklist', 'assin', 'prorrog', 'escal', 'receb']), org: '', area: '', sit: '', meus: false }, cfgTab: 'usuarios', manTab: 'geral', tema: 'institucional', newsOn: true, newsIdx: 0, modoManut: false, pool: { q: '', st: '', mod: '', mom: '' }, trFiltro: { acao: '', user: '', tab: '' }, admTab: 'usuarios', relTipo: 'pendencias', demFiltro: { org: '', sit: '' }, plFiltro: { macro: '', status: '', sit: '' } };
try { state.menuExp = localStorage.getItem('sisc_menu') === '1'; const u = localStorage.getItem('sisc_user'); if (u && USER[u]) state.userId = u; const t = localStorage.getItem('sisc_tema'); if (['institucional', 'claro', 'escuro'].includes(t)) state.tema = t; } catch (e) { /* armazenamento indisponível */ }
document.documentElement.dataset.tema = state.tema;

const eu = () => USER[state.userId];
const raizVisao = (u) => (u.papel === 'gestor' && u.area === 'CHEGAB' ? 'SEDES' : u.area);
const stIdx = (s) => ST[s].ordem;
const isFinal = (it) => ST[it.status].final;

function podeVerItem(it, u = eu()) {
  if (u.papel === 'admin' || u.papel === 'ascoin') return true;
  if (it.restrito && !(u.papel === 'gestor' && u.restrito)) return false;
  if (u.papel === 'auditoria') return true;
  if (u.designados) return it.respNome === u.nome;
  return descendentes(raizVisao(u)).has(it.area);
}
// Quem age pela área: o ponto focal (da área ou de cima) ou o colaborador designado no item
const ehMinha = (it, u = eu()) => u.papel === 'ponto_focal' && descendentes(u.area).has(it.area) && (!u.designados || it.respNome === u.nome);
// Validação da chefia: ligada por botão, área por área (desligada por padrão)
const VALIDA_CHEFIA = new Set();
const precisaValidar = (area) => [...descendentes('SEDES')].some((a) => VALIDA_CHEFIA.has(a) && descendentes(a).has(area));
const chipItem = (it) => (it.validacao === 'pendente' ? '<span class="chip c-warn">Aguardando validação da chefia</span>' : chipStatus(it.status));
const itensVisiveis = () => ITENS.filter((it) => podeVerItem(it));
const itensDaDemanda = (n) => ITENS.filter((i) => i.ref === n);
function podeVerDemanda(d, u = eu()) {
  if (u.papel === 'admin' || u.papel === 'ascoin') return true;
  if (d.restrito && !(u.papel === 'gestor' && u.restrito)) return false;
  if (u.papel === 'auditoria') return true;
  return itensDaDemanda(d.n).some((i) => podeVerItem(i, u));
}
function statusDemanda(d) {
  const its = itensDaDemanda(d.n).filter((i) => i.status !== 'cancelada');
  if (!its.length) return 'recebida';
  if (its.every(isFinal)) return 'encerrada';
  return its.filter((i) => !isFinal(i)).sort((a, b) => stIdx(a.status) - stIdx(b.status))[0].status;
}
function situacao(it) {
  if (isFinal(it)) return { cls: 'encerrado', txt: 'encerrado', n: null };
  if (!COM_AREA.has(it.status)) return { cls: 'encerrado', txt: it.status === 'respondida_area' || it.status === 'em_analise_ascoin' ? 'com a ASSCOIN' : 'resposta entregue', n: null };
  if (!it.prazo) return { cls: 'semprazo', txt: 'sem prazo definido', n: null };
  const n = diasAte(it.prazo);
  if (n < 0) return { cls: 'vencido', txt: `${plural(-n, 'dia', 'dias')} em atraso`, n };
  if (n === 0) return { cls: 'avencer', txt: 'vence hoje', n };
  if (n <= 5) return { cls: 'avencer', txt: n === 1 ? 'vence amanhã' : `vence em ${n} dias`, n };
  return { cls: 'noprazo', txt: `${n} dias`, n };
}
const dataDistrib = (it) => it.distrib || (it.origem === 'checklist' ? '2026-11-06' : addDias(it.receb, 1));
const diasSemCiencia = (it) => (it.status === 'distribuida' ? Math.max(0, -diasAte(dataDistrib(it))) : 0);
const chefiaDe = (a) => { const pai = AREA[a]?.pai; return pai && pai !== 'SEDES' ? pai : `titular da ${a}`; };
function criarItem(ref, o) {
  const seq = itensDaDemanda(ref).length + 1;
  const it = { id: `${ref}-${String(seq).padStart(2, '0')}`, ref, seq, area: o.area, status: 'distribuida', prazoOrig: o.prazo, prazo: o.prazo, grav: o.grav, restrito: o.restrito, titulo: o.titulo, resumo: o.resumo, obs: '', devol: 0, origem: 'demanda_externa', numero: `DEM-2026-${ref}/${String(seq).padStart(2, '0')}`, receb: DEM[ref].receb, distrib: iso(HOJE), respNome: o.respNome || '', extra: [] };
  ITENS.push(it); ITEM[it.id] = it;
  it.extra.push({ when: iso(HOJE), who: `${eu().nome} · ASSCOIN`, t: 'Distribuição', txt: `Item distribuído para ${it.area}${it.respNome ? ` (responsável: ${it.respNome})` : ''}. Prazo: ${fmt(it.prazo)}.`, c: 'c-info', i: 'send' });
  trilhar('itens_acompanhamento', it.numero, 'INSERT', 'Distribuiu o item para a área', null, { area: it.area, prazo: it.prazo });
  NOTIFS.unshift({ id: Date.now() + Math.random(), para: ['ponto_focal'], tipo: 'distribuicao', quando: agoraTxt(), txt: `Novo item distribuído: ${it.numero} (${it.area}).`, item: it.id, lida: false });
  return it;
}
function loteParse(txt) {
  const linhas = txt.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const [t, a] = l.split('|').map((x) => (x || '').trim()); return { t, a: (a || '').toUpperCase() }; });
  const erros = linhas.map((x, k) => (!x.t || !AREA[x.a] ? k + 1 : 0)).filter(Boolean);
  return { linhas, erros, ok: linhas.filter((x) => x.t && AREA[x.a]) };
}
const diasResposta = (it) => 4 + ((it.seq * 5 + parseInt(it.ref.replace(/\D/g, ''), 10)) % 11);

/* ---------- Componentes de texto ---------- */
const SIMPLES = { distribuida: ['A fazer', 'c-info'], em_atendimento: ['A fazer', 'c-info'], em_monitoramento: ['A fazer', 'c-info'], devolvida: ['Devolvido', 'c-warn'], respondida_area: ['Enviado', 'c-violet'], em_analise_ascoin: ['Enviado', 'c-violet'], consolidada: ['Enviado', 'c-violet'], ciencia_chegab: ['Enviado', 'c-violet'], enviada_orgao: ['Enviado', 'c-violet'], recebida: ['A fazer', 'c-info'] };
const chipStatus = (s) => {
  if (s === 'encerrada') return '<span class="chip c-ok">Encerrada</span>';
  if (eu().papel === 'ponto_focal') { const [n, c] = ST[s].final ? ['Concluído', 'c-ok'] : SIMPLES[s]; return `<span class="chip ${c}" title="Etapa detalhada: ${ST[s].nome}">${n}</span>`; }
  return `<span class="chip ${ST[s].cls}">${ST[s].nome}</span>`;
};
const chipOrigem = (o) => ({ demanda_externa: '<span class="chip plain c-neutral">Processo</span>', checklist: '<span class="chip plain c-neutral">Checklist</span>', auditoria: '<span class="chip plain c-neutral">Auditoria</span>', risco: '<span class="chip plain c-neutral">Risco</span>' }[o]);
const sev = (g) => `<span class="sev g${g}"><i><b></b><b></b><b></b><b></b></i>${GRAV[g]}</span>`;
const prazoCell = (it) => { const s = situacao(it); return `<span class="prazo ${s.cls}"><b>${fmt(it.prazo)}</b><span>${s.txt}</span></span>`; };
function prazoOrgao(it) {
  if (it.origem === 'checklist') return '<span class="small muted">Não se aplica</span>';
  const d = DEM[it.ref]; const n = diasAte(d.prazo); const fim = statusDemanda(d) === 'encerrada';
  if (!d.prazo && !fim) return `<span class="prazo semprazo"><b>Sem prazo</b><span>${esc(d.org)}</span></span>`;
  return `<span class="prazo ${fim ? 'encerrado' : n < 0 ? 'vencido' : n <= 5 ? 'avencer' : 'noprazo'}"><b>${fmt(d.prazo)}</b><span>${fim ? 'encerrada' : n < 0 ? `${-n} dias atrás` : n === 0 ? 'hoje' : `em ${n} dias`} · ${d.org}</span></span>`;
}
const lockTag = (r) => (r ? `<span class="lock" title="Acesso restrito">${ico('lock')}Restrito</span>` : '');
const orgTag = (o) => `<span class="tag-org">${esc(o)}</span>`;
const iniciais = (n) => n.split(' ').filter((p) => p.length > 2).slice(0, 2).map((p) => p[0]).join('');
function linkItem(it) { return `item-${it.id}`; }

/* =========================================================================
   LINHA DO TEMPO (interações geradas a partir do status — na versão real
   vêm da tabela "interacoes", somente inclusão)
   ========================================================================= */
function interacoes(it) {
  const ev = [];
  if (it.real) { const d = DEM[it.ref]; const p = d.plan; ev.push({ t: 'Importado da planilha de monitoramento', who: 'Importação · ASSCOIN', when: DATA_PLANILHA, txt: `Linha ${d.nPlan} da aba Processos. Área: ${it.area}. Status na planilha: ${p.status || 'não preenchido'}. Situação do prazo: ${p.situacao}.`, c: 'c-info', i: 'upload' }); if (p.providencia) ev.push({ t: 'Próxima providência (planilha)', who: 'ASSCOIN', when: DATA_PLANILHA, txt: p.providencia, c: 'c-violet', i: 'clock' }); if (p.obs) ev.push({ t: 'Observação (planilha)', who: 'ASSCOIN', when: DATA_PLANILHA, txt: p.obs, c: 'c-neutral', i: 'msg' }); return ev.concat(it.extra); }
  const base = dataDistrib(it);
  const pf = PONTO_FOCAL[it.area] || 'Ponto focal';
  const cap = (s) => (toDate(s) > HOJE ? iso(HOJE) : s);
  const i = stIdx(it.status);
  const fin = isFinal(it);
  if (!it.distrib) ev.push({ t: 'Distribuição', who: it.origem === 'checklist' ? 'Sistema (checklist)' : 'Juliana Prado · ASSCOIN', when: base, txt: `Item distribuído para ${it.area}. Prazo: ${fmt(it.prazoOrig)}.`, c: 'c-info', i: 'send' });
  if (i > 2 || fin) ev.push({ t: 'Ciência do recebimento', who: `${pf} · ${it.area}`, when: cap(addDias(base, 1)), c: 'c-ok', i: 'checkc' });
  const dr = diasResposta(it);
  if (it.devol > 0) {
    for (let k = 0; k < it.devol; k++) {
      ev.push({ t: 'Resposta da área', who: `${pf} · ${it.area}`, when: cap(addDias(base, dr - 4 + k * 2)), txt: 'Resposta enviada com evidências anexas.', c: 'c-info', i: 'msg' });
      ev.push({ t: 'Devolvida para complementação', who: 'Juliana Prado · ASSCOIN', when: cap(addDias(base, dr - 3 + k * 2)), txt: k === it.devol - 1 && it.status === 'devolvida' ? it.obs.replace('Devolvida: ', '') : 'Faltou documento comprobatório citado na resposta.', c: 'c-warn', i: 'undo' });
    }
  }
  if ((i >= 4 && it.status !== 'devolvida') || fin) ev.push({ t: 'Resposta da área', who: `${pf} · ${it.area}`, when: cap(addDias(base, dr)), txt: 'Resposta enviada com evidências anexas.', c: 'c-info', i: 'msg' });
  if ((i >= 5 && it.status !== 'devolvida') || fin) ev.push({ t: 'Análise iniciada', who: 'Juliana Prado · ASSCOIN', when: cap(addDias(base, dr + 1)), c: 'c-info', i: 'eye' });
  if (i >= 7 || fin) ev.push({ t: 'Resposta aceita e consolidada', who: 'Juliana Prado · ASSCOIN', when: cap(addDias(base, dr + 2)), c: 'c-violet', i: 'check' });
  if (i >= 8 || fin) ev.push({ t: 'Ciência da CHEGAB', who: 'Paulo Henrique Costa · CHEGAB', when: cap(addDias(base, dr + 3)), c: 'c-violet', i: 'stamp' });
  if (i >= 9 || fin) ev.push({ t: 'Enviada ao órgão', who: 'Juliana Prado · ASSCOIN', when: cap(addDias(base, dr + 4)), txt: `Ofício SEDES/ASSCOIN nº ${100 + parseInt(it.ref.replace(/\D/g, ''), 10) % 90}/2026.`, c: 'c-violet', i: 'send' });
  if (i >= 10 || fin) ev.push({ t: 'Monitoramento iniciado', who: 'Juliana Prado · ASSCOIN', when: cap(addDias(base, dr + 5)), txt: 'Acompanhar implementação até o prazo do plano de ação.', c: 'c-violet', i: 'clock' });
  if (fin) ev.push({ t: `Encerrado — ${ST[it.status].nome}`, who: 'Juliana Prado · ASSCOIN', when: cap(addDias(base, dr + 12)), txt: it.obs || 'Cumprimento confirmado por ofício do órgão.', c: it.status === 'atendida' ? 'c-ok' : 'c-warn', i: 'checkc' });
  return ev.concat(it.extra);
}
function hashFake(s, len = 64) {
  let h = 2166136261 >>> 0; let out = '';
  while (out.length < len) { for (const ch of s + out.length) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } out += h.toString(16).padStart(8, '0'); }
  return out.slice(0, len);
}
function evidencias(it) {
  const i = stIdx(it.status);
  const lista = [];
  if (!it.real && (i >= 4 || isFinal(it) || it.devol > 0)) {
    lista.push({ nome: `Oficio_resposta_${it.area}_${it.seq}.pdf`, ext: 'PDF', tam: '412 KB', por: PONTO_FOCAL[it.area], em: fmt(addDias(it.receb, diasResposta(it) + 1)) });
    if (it.seq % 2 === 0 || it.area === 'COFIN') lista.push({ nome: `Planilha_${it.area}_dados.xlsx`, ext: 'XLSX', tam: '88 KB', por: PONTO_FOCAL[it.area], em: fmt(addDias(it.receb, diasResposta(it) + 1)) });
  }
  return lista.concat(it.evExtra || []).map((e) => ({ ...e, hash: hashFake(e.nome) }));
}

/* =========================================================================
   GRÁFICOS — ver widgets do painel
   ========================================================================= */
/* =========================================================================
   SHELL
   ========================================================================= */
const TITULOS = { painel: 'Painel executivo', inicio: 'Minha fila', demandas: 'Processos monitorados', planilha: 'Visão da planilha', demanda: 'Demanda', item: 'Item', pendencias: 'Pendências', prorrogacoes: 'Prorrogações', checklists: 'Checklists', aplicacao: 'Checklist', relatorio: 'Parecer', relatorios: 'Relatórios gerenciais', notificacoes: 'Notificações', lixeira: 'Lixeira', trilha: 'Trilha de auditoria', agenda: 'Agenda', busca: 'Busca', configuracoes: 'Configurações', manutencao: 'Manutenção', assinatura: 'Como funciona a assinatura', auditoria: 'Auditoria interna', riscos: 'Riscos e controles' };
function navLinks() {
  const u = eu();
  const vis = itensVisiveis();
  const abertas = vis.filter((i) => !isFinal(i)).length;
  const venc = vis.filter((i) => situacao(i).cls === 'vencido').length;
  const prPend = PRORROGACOES.filter((p) => p.status === 'pendente').length;
  const naoLidas = minhasNotifs().filter((n) => !n.lida).length;
  const items = [
    ['painel', 'Painel executivo', 'chart'],
    ['inicio', 'Minha fila', 'home'],
    ['agenda', 'Agenda', 'calendar'],
    ['g'],
    ['demandas', 'Processos monitorados', 'inbox'],
    ...(u.papel !== 'ponto_focal' ? [['planilha', 'Visão da planilha', 'file']] : []),
    ['pendencias', 'Pendências', 'list', venc ? `<span class="count alert" title="${venc} vencidas">${venc}</span>` : `<span class="count">${abertas}</span>`],
    ...(['ascoin', 'admin'].includes(u.papel) ? [['prorrogacoes', 'Prorrogações', 'clock', prPend ? `<span class="count">${prPend}</span>` : '']] : []),
    ['checklists', 'Checklists', 'checklist'],
    ['g'],
    ['relatorios', 'Relatórios gerenciais', 'file'],
    ['notificacoes', 'Notificações', 'bell', naoLidas ? `<span class="count">${naoLidas}</span>` : ''],
    ...(['ascoin', 'admin'].includes(u.papel) ? [['lixeira', 'Lixeira', 'trash']] : []),
    ...(['ascoin', 'admin', 'auditoria'].includes(u.papel) ? [['trilha', 'Trilha de auditoria', 'history']] : []),
    ['g'],
    ...(['admin', 'ascoin'].includes(u.papel) ? [['configuracoes', 'Configurações', 'gear', '', CFG_TABS]] : []),
    ...(['admin', 'ascoin'].includes(u.papel) ? [['manutencao', 'Manutenção', 'wrench', '', MAN_TABS]] : []),
    ['g'],
    ['auditoria', 'Auditoria interna (Fase 2)', 'search2'],
    ['riscos', 'Riscos e controles (Fase 2)', 'target'],
  ];
  const ativo = rotaBase();
  const sub = state.route.split('-').slice(1).join('-');
  const link = (x) => `<a href="#${x[0]}" data-label="${x[1]}" aria-label="${x[1]}" class="${ativo === x[0] ? 'active' : ''} ${x[0] === 'auditoria' || x[0] === 'riscos' ? 'disabled' : ''}" ${ativo === x[0] ? 'aria-current="page"' : ''}>${ico(x[2])}<span class="lbl">${x[1]}</span>${x[3] || ''}${x[4] ? '<span class="caret" aria-hidden="true">›</span>' : ''}</a>`;
  return items.map((x) => {
    if (x[0] === 'g') return '<div class="nav-group" role="separator"></div>';
    if (!x[4]) return link(x);
    const atual = ativo === x[0] ? (sub || (x[0] === 'manutencao' ? state.manTab : state.cfgTab)) : '';
    return `<div class="nav-sub-wrap ${ativo === x[0] ? 'open' : ''}">${link(x)}<div class="nav-sub" role="group" aria-label="${x[1]}"><div class="nav-sub-t">${x[1]}</div>${x[4].map(([k, n]) => `<a href="#${x[0]}-${k}" class="${atual === k ? 'on' : ''}">${n}</a>`).join('')}</div></div>`;
  }).join('');
}
const MAN_TABS = [['geral', 'Visão geral e saúde'], ['rotinas', 'Rotinas agendadas'], ['backups', 'Backups'], ['armazenamento', 'Armazenamento'], ['importacao', 'Importação de dados'], ['logs', 'Registros do sistema'], ['versoes', 'Versões e migrations'], ['janela', 'Modo manutenção']];
const CFG_TABS = [['usuarios', 'Usuários e perfis'], ['areas', 'Áreas'], ['orgaos', 'Órgãos de controle'], ['status', 'Status e fluxo'], ['prazos', 'Prazos e alertas'], ['validacao', 'Validação da chefia'], ['checklists', 'Abertura de checklists'], ['assinatura', 'Assinatura eletrônica'], ['notificacoes', 'Notificações'], ['aparencia', 'Aparência'], ['seguranca', 'Segurança']];
function rotaBase() {
  const b = state.route.split('-')[0];
  return { demanda: 'demandas', item: 'pendencias', aplicacao: 'checklists', relatorio: 'checklists', assinatura: 'configuracoes' }[b] || b;
}
function ctxBar() {
  const f = state.filtros;
  const topAreas = AREAS.filter((a) => ['SUBEXE', 'DGAF', 'GABSEC', 'SUBICS', 'SUBINOV', 'SUBEEM', 'CODIN', 'AGERIO'].includes(a.sigla));
  const sel = (id, label, opts) => `<label class="ctx"><span>${label}</span><select data-filtro="${id}" id="f-${id}">${opts.map(([v, t]) => `<option value="${v}" ${f[id] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const ativos = ['orgao', 'area', 'origem', 'grav'].filter((k) => f[k]).length + (f.periodo !== 'ano' ? 1 : 0);
  return `<div class="ctxbar ${state.ctxAberto ? 'open' : ''}"><button class="btn sm ctx-tg" data-act="ctx-tg" aria-expanded="${state.ctxAberto}">${ico('filter')}Filtros${ativos ? ` (${ativos})` : ''}</button>
    ${sel('orgao', 'Órgão', [['', 'Todos os órgãos'], ...ORGAOS.map((o) => [o, o])])}
    ${sel('area', 'Área', [['', 'Todas as áreas'], ...topAreas.map((a) => [a.sigla, `${a.sigla} e subáreas`])])}
    ${sel('periodo', 'Período', [['ano', 'Exercício 2026'], ['90', 'Últimos 90 dias'], ['30', 'Últimos 30 dias']])}
    ${sel('origem', 'Origem', [['', 'Todas'], ['demanda_externa', 'Processo'], ['checklist', 'Checklist']])}
    ${sel('grav', 'Gravidade', [['', 'Todas'], ['4', 'Crítica'], ['3', 'Alta'], ['2', 'Média'], ['1', 'Baixa']])}
    <span class="grow"></span>
    <button class="btn ghost sm" data-act="limpar-filtros">Limpar filtros</button>
    <button class="btn primary sm" data-act="add-widget">${ico('plus')}Adicionar widget</button>
  </div>`;
}
function shell(content) {
  const u = eu();
  const naoLidas = minhasNotifs().filter((n) => !n.lida).length;
  const base = rotaBase();
  const fixas = [['painel', 'Painel executivo'], ['inicio', 'Minha fila']];
  const abas = fixas.map(([k, t]) => `<a class="vtab ${base === k ? 'on' : ''}" href="#${k}">${t}</a>`).join('')
    + (fixas.some(([k]) => k === base) ? '' : `<a class="vtab on" href="#${state.route}">${TITULOS[state.route.split('-')[0]] || 'Visão'}</a>`)
    + `<button class="vtab add btn ghost" style="height:auto;border-radius:0" data-act="nova-visao" aria-label="Nova visão">${ico('plus')}</button>`;
  return `<div class="app ${state.menuExp ? 'exp' : ''}">
    <aside class="sidebar" id="sidebar" aria-label="Menu principal">
      <div class="brand">${BRASAO}<span class="brand-txt">SisControle</span></div>
      <nav class="nav">${navLinks()}</nav>
      <div class="sidebar-foot"><button class="icon-btn menu-exp" data-act="menu-exp" aria-label="${state.menuExp ? 'Recolher menu' : 'Mostrar nomes do menu'}" title="${state.menuExp ? 'Recolher menu' : 'Mostrar nomes do menu'}" aria-expanded="${state.menuExp}">${ico(state.menuExp ? 'chevl' : 'chevr')}</button><span class="env-tag">SEDES · MAQUETE v5</span><a class="icon-btn" href="#login" aria-label="Sair" title="Sair">${ico('logout')}</a></div>
    </aside>
    <div class="main">
      ${faixaNoticias(!['painel', 'inicio'].includes(base))}
      <header class="topbar">
        <button class="icon-btn menu-btn" data-act="menu" aria-label="Abrir menu">${ico('menu')}</button>${LOGO_RJ}
        <div class="search">${ico('search')}<input id="q" type="search" placeholder="Buscar demandas, itens, checklists, pareceres, SEI ou código" aria-label="Buscar" value="${esc(state.q)}"><span class="kbd">/</span></div>
        <div class="topbar-right">
          <div class="theme-seg" role="group" aria-label="Tema">${[['institucional', 'landmark', 'Tema institucional'], ['claro', 'sun', 'Tema claro'], ['escuro', 'moon', 'Tema escuro']].map(([k, i, t]) => `<button class="icon-btn" data-act="tema" data-v="${k}" aria-pressed="${state.tema === k}" aria-label="${t}" title="${t}">${ico(i)}</button>`).join('')}</div>
          <a class="icon-btn" href="#notificacoes" aria-label="Notificações">${ico('bell')}${naoLidas ? `<span class="dot">${naoLidas}</span>` : ''}</a>
          <button class="icon-btn" data-act="ajuda" aria-label="Ajuda">${ico('help')}</button>
          <button class="avatar" id="avatar-btn" data-act="perfil-pop" aria-haspopup="dialog" aria-expanded="false" aria-label="Meu perfil: ${esc(u.nome)}" title="${esc(u.nome)} — ${esc(u.cargo)}">${iniciais(u.nome)}</button>
        </div>
      </header>
      <div class="tabbar">
        <div class="vtabs">${abas}</div>
        <div class="tab-right">
          <span class="upd">Atualizado há <b>3 min</b></span>
          <select class="view-sel" id="perfil" aria-label="Ver o sistema como">${SWITCH.map((id) => `<option value="${id}" ${id === state.userId ? 'selected' : ''}>Visão: ${USER[id].nome} · ${USER[id].perfilNome || PAPEIS[USER[id].papel]}${USER[id].papel === 'ponto_focal' || USER[id].papel === 'gestor' ? ' ' + USER[id].area : ''}</option>`).join('')}</select>
          <span class="refdate"><small>Data de referência</small>Hoje · 01/12/2026</span>
          <button class="icon-btn" data-act="refresh" aria-label="Atualizar">${ico('refresh')}</button>
        </div>
      </div>
      ${base === 'painel' ? ctxBar() : ''}
      ${state.modoManut ? `<div class="maint-banner">${ico('wrench')}Sistema em manutenção programada. Consultas liberadas; gravações bloqueadas até o fim da janela.</div>` : ''}<div class="mock-banner">Maquete v5 com dados anonimizados: mesma estrutura, prazos, status e lacunas da planilha da ASSCOIN (01/12/2026), com SEI, referências, assuntos e pessoas fictícios. As ações não gravam nada. Troque a <b>Visão</b> no alto para ver o que cada perfil enxerga.</div>
      <main class="content" id="content">${content}</main>
    </div>
  </div>`;
}
const pageHead = (title, sub, actions = '', crumbs = '') => `<div class="page-head"><div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div>${actions ? `<div class="actions">${actions}</div>` : ''}</div>`;

/* =========================================================================
   TELAS
   ========================================================================= */
function tabelaItens(lista, { demanda = true, vazio = 'Nenhum item encontrado.' } = {}) {
  if (!lista.length) return `<div class="empty">${vazio}</div>`;
  return `<div class="table-wrap"><table class="t"><thead><tr><th>Item</th>${demanda ? '<th>Origem</th>' : ''}<th>Área</th><th>Status</th><th>Prazo da área</th><th>Prazo do órgão</th><th>Gravidade</th></tr></thead><tbody>
  ${lista.map((it) => { const s = situacao(it); return `<tr class="link ${s.cls === 'vencido' ? 'row-crit' : s.cls === 'avencer' ? 'row-warn' : ''}" data-go="${linkItem(it)}" tabindex="0">
    <td class="title-cell"><b>${esc(it.titulo)}</b><small class="mono">${it.numero}</small> ${lockTag(it.restrito)}</td>
    ${demanda ? `<td>${chipOrigem(it.origem)}${it.origem === 'demanda_externa' ? ` <span class="tag-org">${DEM[it.ref].org}</span>` : ''}</td>` : ''}
    <td><b class="mono">${it.area}</b></td><td>${chipItem(it)}</td><td>${prazoCell(it)}</td><td>${prazoOrgao(it)}</td><td>${sev(it.grav)}</td></tr>`; }).join('')}
  </tbody></table></div>`;
}

function viewInicio() {
  const u = eu();
  const vis = itensVisiveis();
  const abertos = vis.filter((i) => !isFinal(i));
  const venc = abertos.filter((i) => situacao(i).cls === 'vencido');
  const aVencer = abertos.filter((i) => situacao(i).cls === 'avencer');
  const analise = abertos.filter((i) => ['respondida_area', 'em_analise_ascoin'].includes(i.status));
  const pend = PRORROGACOES.filter((p) => p.status === 'pendente');
  const prontasCiencia = DEMANDAS.filter((d) => podeVerDemanda(d) && statusDemanda(d) === 'consolidada' && itensDaDemanda(d.n).filter((i) => !isFinal(i)).every((i) => i.status === 'consolidada'));
  let cards = [];
  let fila = [];
  let filaTitulo = '';
  if (u.papel === 'ascoin') {
    const doAnalista = (i) => (i.origem === 'checklist' ? APLICACOES.find((a) => `CHK${a.n}` === i.ref)?.resp === u.nome : DEM[i.ref]?.analista === u.id);
    const todas = u.id === ASSESSORA && state.filaTodas;
    const so = (l) => (todas ? l : l.filter(doAnalista));
    const semCi = abertos.filter((i) => diasSemCiencia(i) >= CIENCIA_CFG.lembrete);
    analise.splice(0, analise.length, ...so(analise)); venc.splice(0, venc.length, ...so(venc)); aVencer.splice(0, aVencer.length, ...so(aVencer));
    cards = [[analise.length, 'Aguardando sua análise', todas ? 'Toda a ASSCOIN' : 'Das suas demandas', 'pendencias', ''], [venc.length, 'Itens vencidos', 'Prazo com a área', 'pendencias', 'crit'], [so(semCi).length, 'Sem ciência da área', `Há ${CIENCIA_CFG.lembrete} dias ou mais`, 'pendencias', 'warn'], [pend.length, 'Prorrogações a decidir', 'Pedidos das áreas', 'prorrogacoes', '']];
    fila = [...analise, ...venc, ...so(semCi), ...aVencer]; filaTitulo = todas ? 'Fila de trabalho de toda a ASSCOIN' : 'Fila das suas demandas';
  } else if (false) {
    cards = [[analise.length, 'Aguardando sua análise', 'Respostas das áreas', 'pendencias', ''], [venc.length, 'Itens vencidos', 'Prazo com a área', 'pendencias', 'crit'], [aVencer.length, 'Vencem em até 5 dias', 'Alertas D-5 e D-2 enviados', 'pendencias', 'warn'], [pend.length, 'Prorrogações a decidir', 'Pedidos das áreas', 'prorrogacoes', '']];
    fila = [...analise, ...venc, ...aVencer]; filaTitulo = 'Fila de trabalho da ASSCOIN';
  } else if (u.papel === 'ponto_focal') {
    const conf = abertos.filter((i) => i.status === 'distribuida');
    const resp = abertos.filter((i) => ['em_atendimento', 'devolvida'].includes(i.status) && i.validacao !== 'pendente');
    cards = [[conf.length, 'Confirmar recebimento', 'Itens novos da sua área', 'pendencias', ''], [resp.length, 'Para responder', 'Em atendimento ou devolvidos', 'pendencias', ''], [venc.length, 'Vencidos', 'Escalonados ao superior', 'pendencias', 'crit'], [aVencer.length, 'Vencem em até 5 dias', '', 'pendencias', 'warn']];
    fila = [...conf, ...resp.sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999'))]; filaTitulo = `O que a ${u.area} precisa fazer`;
  } else if (u.papel === 'gestor') {
    const validar = abertos.filter((i) => i.validacao === 'pendente');
    if (validar.length) { cards = [[validar.length, 'Respostas para validar', 'Antes de seguir para a ASSCOIN', 'pendencias', 'warn'], [venc.length, 'Vencidos na sua hierarquia', '', 'pendencias', 'crit'], [aVencer.length, 'Vencem em até 5 dias', '', 'pendencias', 'warn'], [abertos.length, 'Pendências abertas', `Visão: ${raizVisao(u)} e unidades abaixo`, 'pendencias', '']]; fila = [...validar, ...venc]; filaTitulo = 'Para validar e pontos de atenção'; } else {
    cards = [[u.area === 'CHEGAB' ? prontasCiencia.length : 0, 'Ciência pendente', u.area === 'CHEGAB' ? 'Respostas consolidadas' : 'Somente CHEGAB', 'demandas', ''], [venc.length, 'Vencidos na sua hierarquia', '', 'pendencias', 'crit'], [aVencer.length, 'Vencem em até 5 dias', '', 'pendencias', 'warn'], [abertos.length, 'Pendências abertas', `Visão: ${raizVisao(u)} e unidades abaixo`, 'pendencias', '']];
    fila = [...venc, ...aVencer]; filaTitulo = 'Pontos de atenção'; }
  } else if (u.papel === 'admin') {
    cards = [[USERS.filter((x) => x.ativo).length, 'Usuários ativos', `${USERS.filter((x) => x.troca).length} com troca de senha pendente`, 'configuracoes', ''], [LIXEIRA.length, 'Registros na lixeira', 'Restauráveis por 30 dias', 'lixeira', ''], [TRILHA.length, 'Eventos na trilha (semana)', 'Somente inclusão', 'trilha', ''], [venc.length, 'Itens vencidos', 'Visão geral', 'pendencias', 'crit']];
    fila = [...venc, ...aVencer]; filaTitulo = 'Prazos críticos';
  } else {
    const mon = abertos.filter((i) => i.status === 'em_monitoramento');
    cards = [[mon.length, 'Em monitoramento', 'Recomendações e determinações', 'pendencias', ''], [venc.length, 'Vencidos', '', 'pendencias', 'crit'], [0, 'Trabalhos de auditoria', 'Módulo da Fase 2', 'auditoria', ''], [0, 'Achados abertos', 'Módulo da Fase 2', 'auditoria', '']];
    fila = [...mon, ...venc]; filaTitulo = 'Acompanhamento (somente leitura)';
  }
  fila = [...new Map(fila.map((i) => [i.id, i])).values()].slice(0, 8);
  const agenda = abertos.filter((i) => COM_AREA.has(i.status) && diasAte(i.prazo) >= -3 && diasAte(i.prazo) <= 10).sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999')).slice(0, 7);
  const hoje = HOJE.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return `${pageHead(`Bom dia, ${esc(u.nome.split(' ')[0])}`, `${hoje.charAt(0).toUpperCase() + hoje.slice(1)} · ${esc(u.cargo)}`, u.papel === 'ascoin' ? `${u.id === ASSESSORA ? `<div class="seg" role="group" aria-label="Alcance da fila"><button data-act="fila-todas" data-v="0" aria-pressed="${!state.filaTodas}">Minhas demandas</button><button data-act="fila-todas" data-v="1" aria-pressed="${!!state.filaTodas}">Toda a ASSCOIN</button></div>` : ''}<button class="btn primary" data-act="nova-demanda">${ico('plus')}Nova demanda</button>` : '')}
  ${pendentesDeAssinatura().length ? `<div class="callout warn">${ico('pen')}<p><b>${plural(pendentesDeAssinatura().length, 'parecer aguarda', 'pareceres aguardam')} a sua assinatura:</b> ${pendentesDeAssinatura().map((r) => `<a href="#relatorio-${r.id}">${r.id}</a>`).join(', ')}.</p></div>` : ''}
  ${prontasCiencia.length && u.area === 'CHEGAB' ? `<div class="callout info">${ico('stamp')}<p><b>${plural(prontasCiencia.length, 'demanda aguarda', 'demandas aguardam')} sua ciência:</b> ${prontasCiencia.map((d) => `<a href="#demanda-${d.n}">DEM-2026-${d.n}</a>`).join(', ')}.</p></div>` : ''}
  <div class="todo">${cards.map(([n, t, s, go, c]) => `<a href="#${go}" class="${c}"><span class="n">${n}</span><span class="t">${t}</span><span class="s">${s}</span></a>`).join('')}</div>
  <div class="grid g-main">
    <section class="card"><div class="card-head"><h2>${filaTitulo}</h2><a class="hint" href="#pendencias">Ver todas as pendências</a></div><div class="card-body flush">${tabelaItens(fila, { vazio: 'Nada pendente para você agora.' })}</div></section>
    <section class="card"><div class="card-head"><h2>Prazos dos próximos dias</h2><span class="hint">Dias corridos</span></div>
      <div class="agenda">${agenda.length ? agenda.map((i) => { const s = situacao(i); const dt = toDate(i.prazo); return `<a class="d" href="#${linkItem(i)}"><div class="day ${s.cls === 'vencido' ? 'crit' : s.cls === 'avencer' ? 'warn' : ''}"><b>${dt.getDate()}</b><small>${dt.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</small></div><div style="min-width:0"><div style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(i.titulo)}</div><div class="small muted"><span class="mono">${i.area}</span> · ${s.txt}</div></div></a>`; }).join('') : '<div class="empty">Sem prazos nos próximos 10 dias.</div>'}</div>
    </section>
  </div>`;
}

function filtrarPainel(lista) {
  const f = state.filtros;
  return lista.filter((it) => {
    const dias = (HOJE - toDate(it.receb)) / DIA;
    if (f.periodo === '90' && dias > 90) return false;
    if (f.periodo === '30' && dias > 30) return false;
    if (f.orgao && (it.origem !== 'demanda_externa' || DEM[it.ref].org !== f.orgao)) return false;
    if (f.area && !descendentes(f.area).has(it.area)) return false;
    if (f.origem && it.origem !== f.origem) return false;
    if (f.grav && String(it.grav) !== f.grav) return false;
    return true;
  });
}
const orgaoDe = (it) => (it.origem === 'checklist' ? 'Checklist' : DEM[it.ref].org);
const pct = (v, t) => (t ? ((v / t) * 100).toFixed(1).replace('.', ',') : '0,0');
function widget(title, body, { cls = '', chips = [], link = '', rem = '', pos = -1, tot = 0 } = {}) {
  return `<section class="card widget ${cls}"><div class="card-head"><h2>${title}</h2><div class="wicons">${link ? `<a href="#${link}" aria-label="Abrir ${esc(title)}" title="Abrir">${ico('link')}</a>` : ''}<button data-act="w-refresh" aria-label="Atualizar widget" title="Atualizar">${ico('refresh')}</button>${rem ? `${pos > 0 ? `<button data-act="w-mov" data-k="${rem}" data-d="-1" aria-label="Mover para antes" title="Mover para antes">${ico('chevl')}</button>` : ''}${pos < tot - 1 ? `<button data-act="w-mov" data-k="${rem}" data-d="1" aria-label="Mover para depois" title="Mover para depois">${ico('chevr')}</button>` : ''}<button data-act="w-rem" data-k="${rem}" aria-label="Remover widget do painel" title="Remover do painel">${ico('x')}</button>` : `<button data-act="w-more" aria-label="Mais opções" title="Mais opções">${ico('more')}</button>`}</div></div><div class="wbody">${chips.length ? `<div class="wchips">${chips.map((c) => `<span class="wchip">${esc(c)}</span>`).join('')}</div>` : ''}${body}</div></section>`;
}
function arco(cx, cy, r0, r1, a0, a1) {
  const p = (r, a) => `${(cx + r * Math.sin(a)).toFixed(2)},${(cy - r * Math.cos(a)).toFixed(2)}`;
  const big = a1 - a0 > Math.PI ? 1 : 0;
  if (a1 - a0 >= Math.PI * 2 - 1e-6) a1 = a0 + Math.PI * 2 - 1e-4;
  return `M${p(r1, a0)}A${r1},${r1} 0 ${big} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0},${r0} 0 ${big} 0 ${p(r0, a0)}Z`;
}
function donut(outer, inner, centro) {
  const cx = 180, cy = 112;
  const tot = outer.reduce((a, s) => a + s.v, 0) || 1;
  const totI = inner.reduce((a, s) => a + s.v, 0) || 1;
  let g = ''; let a = 0;
  outer.forEach((s) => {
    if (!s.v) return;
    const da = (s.v / tot) * Math.PI * 2;
    g += `<path d="${arco(cx, cy, 62, 92, a, a + da)}" fill="${s.color}" stroke="var(--surface)" stroke-width="2" ${s.drill ? dr(s.drill) : ''} data-tip="${esc(`${s.name}|${s.v} pendências · ${pct(s.v, tot)}%`)}"/>`;
    const m = a + da / 2; const lx = cx + 104 * Math.sin(m); const ly = cy - 104 * Math.cos(m);
    g += `<text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="${Math.sin(m) >= 0 ? 'start' : 'end'}">${esc(s.name)}: ${pct(s.v, tot)}%</text>`;
    a += da;
  });
  a = 0;
  inner.forEach((s) => {
    if (!s.v) return;
    const da = (s.v / totI) * Math.PI * 2;
    g += `<path d="${arco(cx, cy, 36, 58, a, a + da)}" fill="${s.color}" stroke="var(--surface)" stroke-width="2" ${s.drill ? dr(s.drill) : ''} data-tip="${esc(`${s.name}|${s.v} pendências`)}"/>`;
    a += da;
  });
  g += `<text x="${cx}" y="${cy + 2}" text-anchor="middle" style="fill:var(--fg);font-size:19px;font-weight:700">${centro}</text><text x="${cx}" y="${cy + 15}" text-anchor="middle" style="font-size:11px">abertas</text>`;
  return `<div class="donut-wrap"><svg viewBox="0 0 360 224" role="img" aria-label="Pendências abertas por órgão (anel externo) e por situação de prazo (anel interno)">${g}</svg></div>`;
}
function treemapLayout(items, x, y, w, h, out = []) {
  if (!items.length) return out;
  if (items.length === 1) { out.push({ ...items[0], x, y, w, h }); return out; }
  const tot = items.reduce((s, i) => s + i.v, 0);
  let acc = 0; let k = 0;
  while (k < items.length - 1 && acc + items[k].v <= tot / 2) { acc += items[k].v; k++; }
  if (k === 0) { acc = items[0].v; k = 1; }
  const r = acc / tot;
  if (w >= h) { treemapLayout(items.slice(0, k), x, y, w * r, h, out); treemapLayout(items.slice(k), x + w * r, y, w * (1 - r), h, out); }
  else { treemapLayout(items.slice(0, k), x, y, w, h * r, out); treemapLayout(items.slice(k), x, y + h * r, w, h * (1 - r), out); }
  return out;
}
function gbars(grupos, series) {
  const W = 340, H = 200, pl = 26, pr = 8, pt = 14, pb = 24;
  const max = Math.max(5, Math.ceil(Math.max(...grupos.flatMap((g) => g.v)) / 5) * 5);
  const ys = (v) => pt + (1 - v / max) * (H - pt - pb);
  const gw = (W - pl - pr) / grupos.length; const bw = 14;
  let s = '';
  for (let v = 0; v <= max; v += max / 5) s += `<line x1="${pl}" x2="${W - pr}" y1="${ys(v)}" y2="${ys(v)}" class="grid-line"/><text x="${pl - 5}" y="${ys(v) + 3.5}" text-anchor="end">${v}</text>`;
  grupos.forEach((g, i) => {
    const cx = pl + gw * i + gw / 2;
    g.v.forEach((v, k) => {
      const x = cx - bw - 1 + k * (bw + 2);
      s += `<path d="M${x},${ys(0)}V${ys(v) + 3}a3,3 0 0 1 3,-3h${bw - 6}a3,3 0 0 1 3,3V${ys(0)}Z" fill="${series[k].color}" ${g.drill ? dr(g.drill) : ''} data-tip="${esc(`${g.label}|${series[k].name}: ${v}`)}"/>`;
    });
    s += `<text x="${cx}" y="${H - 7}" text-anchor="middle">${esc(g.label)}</text>`;
  });
  return `<svg class="chart gbar" viewBox="0 0 ${W} ${H}" role="img" aria-label="Demandas recebidas e encerradas por órgão">${s}</svg>`;
}
const SIT_COR = { vencido: 'var(--crit-mark)', avencer: 'var(--warn-mark)', noprazo: 'var(--ok-mark)', semprazo: '#8a96a8', encerrado: '#5a6b85' };
const ST_COR = { 'c-neutral': '#6a7c96', 'c-info': 'var(--s1)', 'c-warn': 'var(--warn-mark)', 'c-violet': 'var(--violet)', 'c-ok': 'var(--ok-mark)', 'c-serious': 'var(--serious)', 'c-crit': 'var(--crit-mark)' };

function viewPainel() {
  const u = eu();
  const f = state.filtros;
  const base = filtrarPainel(itensVisiveis());
  const abertos = base.filter((i) => !isFinal(i));
  const venc = abertos.filter((i) => situacao(i).cls === 'vencido');
  const av = abertos.filter((i) => situacao(i).cls === 'avencer');
  const finais = base.filter((i) => isFinal(i) && i.status !== 'cancelada');
  const pctAt = finais.length ? Math.round((finais.filter((i) => i.status === 'atendida').length / finais.length) * 100) : 0;
  const resp = base.filter((i) => (stIdx(i.status) >= 4 && i.status !== 'devolvida') || isFinal(i));
  const tmr = resp.length ? (resp.reduce((a, i) => a + diasResposta(i), 0) / resp.length).toFixed(1).replace('.', ',') : '—';
  const demsVis = DEMANDAS.filter((d) => podeVerDemanda(d));
  const reinc = demsVis.filter((d) => d.reinc).length;
  const chipsCtx = [f.orgao || 'Todos os órgãos', { ano: 'Exercício 2026', 90: 'Últimos 90 dias', 30: 'Últimos 30 dias' }[f.periodo]];
  const recorte = u.papel === 'ponto_focal' || (u.papel === 'gestor' && u.area !== 'CHEGAB') ? `Recorte: ${raizVisao(u)} e subáreas` : null;

  // 1. Indicadores-chave
  const tiles = [
    [abertos.length, '', 'Pendências abertas', 'pendencias', '', { t: 'Pendências abertas' }],
    [venc.length, '', 'Vencidas · escalonadas', 'pendencias', 'crit', { t: 'Itens vencidos', sit: 'vencido' }],
    [av.length, '', 'A vencer em até 5 dias', 'pendencias', 'warn', { t: 'Itens a vencer em até 5 dias', sit: 'avencer' }],
    [abertos.filter((i) => situacao(i).cls === 'semprazo').length, '', 'Itens sem prazo definido', 'pendencias', '', { t: 'Itens sem prazo definido', sit: 'semprazo' }],
    [demsVis.length, '', 'Processos monitorados', 'demandas', ''],
    [demsVis.filter((d) => !d.plan.macro || !d.plan.status || !d.plan.origem).length, `de ${demsVis.length}`, 'Processos com dados a completar', 'planilha', 'warn'],
  ];
  const w1 = widget('Indicadores-chave', `<div class="tiles">${tiles.map(([v, sf, c, go, cl, dd]) => `<a class="tile ${cl}" href="#${go}" ${dd ? dr(dd) : ''}><span class="big">${v}${sf ? `<small>${sf}</small>` : ''}</span><span class="cap">${c}</span></a>`).join('')}</div>`, { cls: 'w4' });

  // 2. Pendências por área
  const porArea = [...new Set(abertos.map((i) => i.area))].map((a) => { const its = abertos.filter((i) => i.area === a); return { a, n: its.length, v: its.filter((i) => situacao(i).cls === 'vencido').length }; }).sort((x, y) => y.v - x.v || y.n - x.n);
  const maxA = Math.max(1, ...porArea.map((x) => x.n));
  const w2 = widget('Pendências por área', porArea.length ? `<div class="xbars">${porArea.slice(0, 9).map((x, i) => `<div class="xbar ${i === 0 && x.v ? 'hot' : ''}" ${dr({ t: `Pendências abertas da ${x.a}`, area: x.a })} tabindex="0" role="button"><span class="nm" title="${esc(AREA[x.a]?.nome || x.a)}">${x.a}</span><span class="tr"><span class="b" style="width:${Math.max(6, (x.n / maxA) * 78)}%" data-tip="${esc(`${x.a}|${x.n} abertas · ${x.v} vencidas`)}">${i === 0 && x.v ? `${pct(x.n, abertos.length)} %` : ''}</span>${i === 0 && x.v ? '' : `<span class="v">${pct(x.n, abertos.length)} %</span>`}</span></div>`).join('')}</div>${porArea[0]?.v ? `<p class="small muted">Em vermelho: área com mais itens vencidos (${porArea[0].v}).</p>` : ''}` : '<div class="empty">Sem pendências no recorte.</div>', { chips: recorte ? [recorte] : chipsCtx, link: 'pendencias' });

  // 3. Donut por órgão
  const cores = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', '#8a96a8', 'var(--s5)'];
  const outer = [...ORGAOS, 'Checklist'].map((o, i) => ({ name: o, v: abertos.filter((it) => orgaoDe(it) === o).length, color: cores[i], drill: { t: `Pendências abertas — ${o}`, org: o } }));
  const sits = [['vencido', 'Vencidas'], ['avencer', 'A vencer'], ['noprazo', 'No prazo'], ['semprazo', 'Sem prazo definido'], ['encerrado', 'Com a ASSCOIN / consolidação']];
  const inner = sits.map(([k, n]) => ({ name: n, v: abertos.filter((it) => situacao(it).cls === k).length, color: SIT_COR[k], drill: { t: `Pendências — ${n}`, sit: k } }));
  const w3 = widget('Pendências por órgão', abertos.length ? `${donut(outer, inner, abertos.length)}<div class="legend-dots">${inner.map((s) => `<span><i style="background:${s.color}"></i>${s.name} ${s.v}</span>`).join('')}</div>` : '<div class="empty">Sem pendências no recorte.</div>', { chips: ['Anel externo: órgão', 'Anel interno: prazo'], link: 'demandas' });

  // 4. Conformidade
  const todas = APLICACOES.map((a) => ({ a, r: respostasAplicacao(a) }));
  const ncPrevia = todas.filter((x) => x.a.momento === 'Prévia').reduce((s, x) => s + Object.values(x.r).filter((r) => r[0] === 'nao_conforme').length, 0);
  const emPreench = APLICACOES.filter((a) => situacaoApl(a) === 'em_preenchimento').length;
  const cont = { conforme: 0, nao_conforme: 0, com_ressalva: 0, nao_se_aplica: 0, pendente: 0 };
  todas.forEach((x) => { Object.values(x.r).forEach((r) => { cont[r[0]]++; }); cont.pendente += CK_ITENS.length - Object.keys(x.r).length; });
  const totC = Object.values(cont).reduce((a, b) => a + b, 0);
  const seg = (k, c) => (cont[k] ? `<i style="flex:${cont[k]};background:${c}" ${dr({ ck: k })} data-tip="${esc(`${{ conforme: 'Conforme', nao_conforme: 'Não conforme', com_ressalva: 'Com ressalva', nao_se_aplica: 'Não se aplica', pendente: 'Não avaliado' }[k]}|${cont[k]} de ${totC} itens`)}">${cont[k]}</i>` : '');
  const w4 = widget('Conformidade', `
    <div class="inner"><span class="eyebrow">Análise prévia</span><span>${ncPrevia ? `<span class="xmark">✕</span>${plural(ncPrevia, 'não conformidade', 'não conformidades')}` : '<span class="xmark okmark">✓</span>Sem não conformidades'}</span><span class="small muted">${plural(emPreench, 'aplicação em preenchimento', 'aplicações em preenchimento')}</span></div>
    <div class="inner"><span class="eyebrow">Itens avaliados</span><div class="sbar">${seg('conforme', 'var(--ok-mark)')}${seg('nao_conforme', 'var(--crit-mark)')}${seg('com_ressalva', 'var(--warn-mark)')}${seg('nao_se_aplica', '#5a6b85')}${seg('pendente', 'var(--surface-3);color:var(--fg)')}</div></div>
    <div class="legend-dots"><span><i style="background:var(--ok-mark)"></i>Conforme</span><span><i style="background:var(--crit-mark)"></i>Não conforme</span><span><i style="background:var(--warn-mark)"></i>Com ressalva</span><span><i style="background:#5a6b85"></i>Não se aplica</span><span><i style="background:var(--surface-3);outline:1px solid var(--line-strong)"></i>Não avaliado</span></div>`, { chips: ['Exemplo fictício', 'Lote L-2026-04'], link: 'checklists' });

  // 5. Mapa de calor
  const tmItems = porArea.map((x) => { const its = abertos.filter((i) => i.area === x.a); const pior = its.some((i) => situacao(i).cls === 'vencido') ? 'vencido' : its.some((i) => situacao(i).cls === 'avencer') ? 'avencer' : its.some((i) => situacao(i).cls === 'noprazo') ? 'noprazo' : its.some((i) => situacao(i).cls === 'semprazo') ? 'semprazo' : 'encerrado'; return { a: x.a, v: x.n, pior, nv: x.v }; }).sort((p, q) => q.v - p.v);
  const TM_COR = { vencido: '#b8322a', avencer: '#a8721a', noprazo: '#1f7a3c', semprazo: '#4d5d78', encerrado: '#24563a' };
  const tm = treemapLayout(tmItems, 0, 0, 200, 100);
  const w5 = widget('Mapa de calor das áreas', tmItems.length ? `<div class="treemap" role="img" aria-label="Mapa de calor: tamanho pelo número de pendências, cor pela pior situação de prazo">${tm.map((t) => `<a class="tm" href="#pendencias" ${dr({ t: `Pendências abertas da ${t.a}`, area: t.a })} style="left:${t.x / 2}%;top:${t.y}%;width:${t.w / 2}%;height:${t.h}%;background:${TM_COR[t.pior]}" data-tip="${esc(`${t.a}|${t.v} abertas · ${t.nv} vencidas`)}">${t.w > 20 && t.h > 16 ? `<span>${t.a}${t.w > 28 && t.h > 26 ? `<small>${plural(t.v, 'aberta', 'abertas')}</small>` : ''}</span>` : ''}</a>`).join('')}</div>
    <div class="legend-dots"><span><i style="background:#b8322a"></i>Com vencidos</span><span><i style="background:#a8721a"></i>A vencer</span><span><i style="background:#1f7a3c"></i>No prazo</span><span><i style="background:#4d5d78"></i>Sem prazo</span></div>` : '<div class="empty">Sem pendências no recorte.</div>', { chips: ['Tamanho: nº de pendências'], link: 'pendencias' });

  // 6. Escada de prazos
  const dias = [0, 1, 2, 3, 4, 5, 6].map((k) => addDias(iso(HOJE), k));
  const comArea = abertos.filter((i) => COM_AREA.has(i.status) && i.prazo);
  const balde = (it) => { const n = diasAte(it.prazo); return n < 0 ? 'late' : n > 6 ? 'after' : `d${n}`; };
  const cols = ['late', ...dias.map((_, k) => `d${k}`), 'after'];
  const rot = (c) => (c === 'late' ? 'vencidos' : c === 'after' ? `após ${fmtCurta(dias[6])}` : `prazo em ${fmtCurta(dias[+c.slice(1)])}`);
  const celulas = (its, sp = {}) => cols.map((c) => { const n = its.filter((i) => balde(i) === c).length; return `<td class="${c === 'd0' ? 'today' : ''} ${n === 0 ? 'z' : c === 'late' ? 'late' : 'clic'}" ${n ? dr({ ...sp, b: c, t: `${sp.nome} · ${rot(c)}` }) : ''}>${n}</td>`; }).join('');
  const orgs = [...new Set(comArea.map(orgaoDe))];
  const fechado = { has: (k) => !state.ladAberto.has(k) };
  let linhas = '';
  orgs.forEach((o) => {
    const its = comArea.filter((i) => orgaoDe(i) === o); const k0 = `o:${o}`;
    linhas += `<tr class="l0"><td><button class="tg" data-act="lad" data-key="${esc(k0)}" aria-label="Expandir ou recolher ${esc(o)}">${fechado.has(k0) ? '▸' : '▾'}</button>${esc(o)}</td>${celulas(its, { org: o, nome: o })}</tr>`;
    if (fechado.has(k0)) return;
    [...new Set(its.map((i) => i.ref))].forEach((r) => {
      const ir = its.filter((i) => i.ref === r); const k1 = `d:${r}`;
      const nome = r.startsWith('CHK') ? `CHK-2026-${r.slice(3)}` : `DEM-2026-${r}`;
      linhas += `<tr class="l1"><td><button class="tg" data-act="lad" data-key="${k1}" aria-label="Expandir ou recolher ${nome}">${fechado.has(k1) ? '▸' : '▾'}</button><a href="#${r.startsWith('CHK') ? `aplicacao-${r.slice(3)}` : `demanda-${r}`}" class="mono">${nome}</a></td>${celulas(ir, { org: o, ref: r, nome })}</tr>`;
      if (!fechado.has(k1)) ir.forEach((i) => { linhas += `<tr class="l2"><td><a href="#${linkItem(i)}"><span class="mono">${i.area}</span> · /${String(i.seq).padStart(2, '0')}</a></td>${celulas([i], { ref: i.ref, area: i.area, nome: i.numero })}</tr>`; });
    });
  });
  const w6 = widget('Escada de prazos', `<div class="ladder-tools"><span class="wchip">Itens com a área</span><span class="wchip">Dias corridos</span><span class="small muted" style="margin-left:auto">Clique nos triângulos para expandir</span></div>
    <div class="table-wrap"><table class="lad"><thead><tr><th>Referência</th><th>Vencidos</th>${dias.map((d, k) => `<th class="${k === 0 ? 'today' : ''}">${k === 0 ? 'Hoje ' : ''}${fmtCurta(d)}</th>`).join('')}<th>Após ${fmtCurta(dias[6])}</th></tr></thead><tbody>${linhas || '<tr><td colspan="10"><div class="empty">Nada com prazo correndo nas áreas.</div></td></tr>'}</tbody></table></div>`, { cls: 'w2', link: 'pendencias' });

  // 7. Status das respostas
  const catResp = (i) => (i.status === 'em_monitoramento' ? 'mon' : stIdx(i.status) >= 7 || isFinal(i) ? 'ok' : ['respondida_area', 'em_analise_ascoin'].includes(i.status) ? 'asc' : situacao(i).cls === 'vencido' ? 'venc' : i.status === 'devolvida' ? 'dev' : 'pend');
  const CR = { pend: ['Aguardando área', '#5a6b85'], venc: ['Vencido', 'var(--crit-mark)'], dev: ['Devolvido', 'var(--warn-mark)'], asc: ['Com a ASSCOIN', 'var(--s1)'], mon: ['Em monitoramento', 'var(--violet)'], ok: ['Concluído', 'var(--ok-mark)'] };
  const blocos = [...new Set(base.map(orgaoDe))].map((o) => {
    const its = base.filter((i) => orgaoDe(i) === o);
    const c = Object.fromEntries(Object.keys(CR).map((k) => [k, its.filter((i) => catResp(i) === k).length]));
    return `<div class="inner"><div style="display:flex;justify-content:space-between;gap:8px"><span class="eyebrow">${esc(o)}</span><span class="small muted">${ico('calendar')} hoje 07:00</span></div>${c.venc ? `<span class="small" style="color:var(--crit);font-weight:600">${plural(c.venc, 'item vencido', 'itens vencidos')}</span>` : ''}<div class="sbar">${Object.keys(CR).map((k) => (c[k] ? `<i style="flex:${c[k]};background:${CR[k][1]}" ${dr({ t: `${o} · ${CR[k][0]}`, org: o, cat: k })} data-tip="${esc(`${o} · ${CR[k][0]}|${c[k]} itens`)}">${c[k]}</i>` : '')).join('')}</div></div>`;
  }).join('');
  const w7 = widget('Status das respostas', `${blocos || '<div class="empty">Sem itens no recorte.</div>'}<div class="legend-dots">${Object.values(CR).map(([n, c]) => `<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>`, { chips: chipsCtx.slice(0, 1), link: 'pendencias' });

  // 8. Processos por macroprocesso (coluna F da planilha)
  const porMacro = [...new Set(demsVis.map((d) => d.tema))].map((t) => { const ds = demsVis.filter((d) => d.tema === t); return { t, n: ds.length, v: ds.filter((d) => d.plan.situacao === 'Vencido').length }; }).sort((a, b) => (a.t === 'Não classificado') - (b.t === 'Não classificado') || b.n - a.n);
  const maxM = Math.max(1, ...porMacro.map((x) => x.n));
  const w8 = widget('Processos por macroprocesso', `<div class="xbars">${porMacro.map((x) => `<a class="xbar ${x.t === 'Não classificado' ? 'semclass' : ''}" href="#planilha" style="text-decoration:none;color:inherit"><span class="nm" title="${esc(x.t)}">${esc(x.t)}</span><span class="tr"><span class="b" style="width:${Math.max(6, (x.n / maxM) * 78)}%" data-tip="${esc(`${x.t}|${plural(x.n, 'processo', 'processos')} · ${x.v} vencidos`)}"></span><span class="v">${x.n}${x.v ? ` · <b style="color:var(--crit)">${x.v} venc.</b>` : ''}</span></span></a>`).join('')}</div><p class="small muted">Macroprocessos da matriz de riscos da ASSCOIN. “Não classificado”: coluna vazia na planilha.</p>`, { chips: ['Posição 01/12/2026'], link: 'planilha' });

  // 9. Qualidade dos dados da planilha
  const w9 = widget('Qualidade dos dados da planilha', qualidadePlanilha(demsVis, true), { cls: 'w2', chips: ['Posição 01/12/2026'], link: 'planilha' });

  // 10. Situação do fluxo
  const etapas = STATUS.filter((s) => !s.final);
  const emax = Math.max(1, ...etapas.map((s) => abertos.filter((i) => i.status === s.cod).length));
  const w10 = widget('Situação do fluxo', `<div class="flowlist">${etapas.map((s) => { const n = abertos.filter((i) => i.status === s.cod).length; return `<div class="flowrow" ${n ? `${dr({ t: `Itens em “${s.nome}”`, status: s.cod })} tabindex="0" role="button"` : ''}><span class="nm">${s.nome}</span><span class="tr"><i style="width:${(n / emax) * 100}%;background:${ST_COR[s.cls]}"></i></span><span class="n ${n ? '' : 'muted'}">${n}</span></div>`; }).join('')}</div>`, { cls: 'w2', chips: ['Itens abertos por status'], link: 'pendencias' });

  // 11. Itens vencidos
  const w11 = widget('Itens vencidos', tabelaItens(venc.sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999')), { vazio: 'Nenhum item vencido no recorte.' }), { cls: 'w4', link: 'pendencias' });

  const extras = state.extraW.map((k, n) => widgetExtra(k, n, state.extraW.length)).join('');
  return `<h1 class="sr-only">Painel executivo</h1>
  <div class="callout info">${ico('info')}<p><b>Maquete v5 com dados anonimizados:</b> 18 processos com a mesma estrutura, prazos, status e lacunas da planilha de monitoramento da ASSCOIN (posição de 01/12/2026). Por segurança, números SEI, referências, assuntos e pessoas são fictícios. Confira coluna por coluna em <a href="#planilha">Visão da planilha</a>. Dica: clique nos gráficos para ver os itens.</p></div>
  <div class="wgrid">${w1}${w2}${w3}${w4}${w5}${w6}${w7}${w8}${w9}${w10}</div>
  ${extras ? `<div class="wextra-h"><h2 class="eyebrow">Meus widgets</h2><span class="small muted">Na ordem em que foram adicionados. Use as setas para reordenar.</span></div><div class="wextra">${extras}</div>` : ''}
  <div class="wgrid">${w11}</div>`;
}

function respostasAplicacao(a) {
  if (a.respostas) return a.respostas;
  if (a.n === '0011') return Object.fromEntries(CK_ITENS.map((q) => [q.n, [q.n === 7 || q.n === 11 ? 'nao_conforme' : q.n === 8 ? 'nao_se_aplica' : 'conforme', q.n === 7 ? 'CRF vencida na data da celebração.' : q.n === 11 ? 'Cronograma de desembolso ausente.' : q.n === 8 ? 'Parecer referencial da ASSJUR.' : '', `Doc. 8120${q.n}55`]]));
  const k = parseInt(a.n, 10);
  return Object.fromEntries(CK_ITENS.map((q) => {
    const r = (q.n * 5 + k * 3) % 13;
    let v = q.n === 8 ? 'nao_se_aplica' : r === 0 ? 'nao_conforme' : r === 1 ? 'com_ressalva' : 'conforme';
    if (v === 'nao_conforme' && a.n !== '0007') v = 'conforme';
    return [q.n, [v, v === 'nao_conforme' ? 'Documento obrigatório ausente no processo.' : v === 'com_ressalva' ? 'Informação incompleta, sem prejuízo ao objeto.' : v === 'nao_se_aplica' ? 'Parecer referencial da ASSJUR.' : '', `Doc. 79${k}${q.n}0`]];
  }));
}

function viewDemandas() {
  const u = eu();
  const f = state.demFiltro;
  let lista = DEMANDAS.filter((d) => podeVerDemanda(d));
  if (f.org) lista = lista.filter((d) => d.org === f.org);
  if (f.sit === 'abertas') lista = lista.filter((d) => statusDemanda(d) !== 'encerrada');
  if (f.sit === 'encerradas') lista = lista.filter((d) => statusDemanda(d) === 'encerrada');
  return `${pageHead('Processos monitorados', 'Processos que passam ou vão passar pela ASSCOIN, vindos da planilha de monitoramento (posição de 01/12/2026). Cada processo tem um item por área envolvida.', ['ascoin', 'admin'].includes(u.papel) ? `${u.papel === 'admin' ? `<button class="btn" data-go="manutencao" data-tab="importacao">${ico('upload')}Importar planilha</button>` : ''}<button class="btn primary" data-act="nova-demanda">${ico('plus')}Nova demanda</button>` : '')}
  <div class="card"><div class="card-head">
    <div class="filters">
      <label class="field"><span>Órgão</span><select id="df-org" data-demf="org"><option value="">Todos</option>${ORGAOS.map((o) => `<option ${f.org === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label>
      <label class="field"><span>Situação</span><select id="df-sit" data-demf="sit"><option value="">Todas</option><option value="abertas" ${f.sit === 'abertas' ? 'selected' : ''}>Em andamento</option><option value="encerradas" ${f.sit === 'encerradas' ? 'selected' : ''}>Encerradas</option></select></label>
    </div><span class="hint">${plural(lista.length, 'demanda', 'demandas')}</span></div>
    <div class="table-wrap"><table class="t"><thead><tr><th>Demanda</th><th>Órgão</th><th>Documento · SEI</th><th>Itens</th><th>Prazo do órgão</th><th>Situação</th></tr></thead><tbody>
    ${lista.map((d) => {
      const its = itensDaDemanda(d.n);
      const done = its.filter((i) => stIdx(i.status) >= 7).length;
      const st = statusDemanda(d);
      const n = diasAte(d.prazo);
      const venc = st !== 'encerrada' && its.some((i) => situacao(i).cls === 'vencido');
      return `<tr class="link ${venc ? 'row-crit' : ''}" data-go="demanda-${d.n}" tabindex="0">
        <td class="title-cell"><b>${esc(d.assunto)}</b><small class="mono">DEM-2026-${d.n}</small> ${lockTag(d.restrito)} <span class="wchip">${esc(d.tema)}</span> ${d.reinc ? `<span class="chip plain c-serious" title="Mesmo tema em: ${esc(d.reinc)}">Reincidente</span>` : ''}</td>
        <td>${orgTag(d.org)}<div class="small muted">${esc(d.tipo)}</div><div class="small muted">Analista: ${d.analista ? esc(USER[d.analista].nome.split(' ')[0]) : '—'}</div></td>
        <td><div class="small">${esc(d.doc)}</div><div class="mono small muted">${d.sei}</div></td>
        <td>${its.length ? `<div class="mini-progress"><div class="progress"><i style="width:${(done / its.length) * 100}%;background:var(--brand)"></i></div><span class="small num">${done}/${its.length}</span></div>` : '<span class="small muted">a distribuir</span>'}</td>
        <td>${!d.prazo && st !== 'encerrada' ? '<span class="prazo semprazo"><b>Sem prazo</b><span>não definido</span></span>' : `<span class="prazo ${st === 'encerrada' ? 'encerrado' : n < 0 ? 'vencido' : n <= 5 ? 'avencer' : 'noprazo'}"><b>${fmt(d.prazo)}</b><span>${st === 'encerrada' ? 'encerrada' : n < 0 ? `${-n} dias atrás` : n === 0 ? 'hoje' : `em ${n} dias`}</span></span>`}</td>
        <td>${chipStatus(st)}${d.plan?.status ? `<div class="small muted">Planilha: ${esc(d.plan.status)}</div>` : '<div class="small" style="color:var(--warn);font-weight:600">Status vazio na planilha</div>'}${venc ? '<div class="small" style="color:var(--crit);font-weight:600;margin-top:2px">Item vencido</div>' : ''}</td></tr>`;
    }).join('') || '<tr><td colspan="6"><div class="empty">Nenhuma demanda encontrada.</div></td></tr>'}
    </tbody></table></div></div>`;
}

/* =========================================================================
   VISÃO DA PLANILHA — espelho da aba "Processos" para validação com a ASSCOIN
   ========================================================================= */
const vazio = (txt = 'vazio') => `<span class="vazio">${txt}</span>`;
const plVal = (v, alt) => (v === null || v === undefined || v === '' ? vazio(alt) : esc(v));
function sitPlan(p) { const c = { Vencido: 'c-crit', 'No prazo': 'c-ok', 'Sem prazo': 'c-neutral', 'Vence em até 5 dias': 'c-warn', 'Concluído': 'c-ok' }[p.situacao] || 'c-neutral'; return `<span class="chip ${c}">${esc(p.situacao)}</span>`; }
const riscoPlan = (p) => (p.risco ? `<span class="chip c-crit" title="A fórmula busca o risco em outro arquivo (Matriz de Riscos), que não está vinculado">${esc(p.risco)}</span>` : vazio('sem macroprocesso'));
function qualidadePlanilha(ds, compacto = false) {
  const t = ds.length;
  const c = (f) => ds.filter(f).length;
  const venc = c((d) => d.plan.situacao === 'Vencido');
  const vencSemProv = c((d) => d.plan.situacao === 'Vencido' && !d.plan.providencia);
  const siglas = new Set(ITENS.filter((i) => i.real && ds.includes(DEM[i.ref])).map((i) => i.area)).size;
  const linhas = [
    ['crit', 'Data de entrada vazia', c((d) => !d.plan.entrada), 'Sem ela o sistema não calcula tempo de resposta nem reincidência.'],
    ['crit', 'Risco do macroprocesso com erro ou vazio', c((d) => !d.plan.risco || String(d.plan.risco).startsWith('#')), 'A fórmula lê outro arquivo (Matriz de Riscos) e o vínculo está quebrado (#VALUE!). As listas suspensas da planilha também apontam para esse arquivo.'],
    ['warn', 'Prazo vazio', c((d) => !d.plan.prazo), 'Itens sem prazo não geram alertas nem escalonamento.'],
    ['warn', 'Origem, macroprocesso e status vazios', c((d) => !d.plan.origem && !d.plan.macro && !d.plan.status), 'São as minutas de resolução. A observação diz “Aguardando publicação da resolução”.'],
    ['warn', 'Próxima providência vazia', c((d) => !d.plan.providencia), `${vencSemProv} dos ${venc} processos vencidos estão sem próxima providência.`],
    ['info', 'Áreas em texto livre', c((d) => d.plan.areasTxt), `Convertidas em ${siglas} siglas. Confirmar SUBGAP, “Áreas técnicas” e “Áreas gestoras de contratos”.`],
  ].filter((l) => l[2]);
  if (!linhas.length) return '<div class="empty">Sem alertas de qualidade no recorte.</div>';
  return `<div class="qlist">${linhas.map(([cls, tit, n, nota]) => `<div class="qrow"><span class="chip c-${cls} num">${n} de ${t}</span><div><b>${tit}</b>${compacto && cls === 'info' ? '' : `<div class="small muted">${nota}</div>`}</div></div>`).join('')}</div>`;
}
const PL_MAPA = [
  ['Nº', 'Número do processo no sistema (DEM-2026-0001…)'],
  ['Processo SEI', 'Processo SEI (obrigatório)'],
  ['Referência externa', 'Documento e número do processo no órgão'],
  ['Assunto', 'Assunto do processo'],
  ['Origem da demanda', 'Órgão de origem. Vazio aparece como “Não informada”'],
  ['Macroprocesso', 'Tema: liga o processo à matriz de riscos e conta reincidências'],
  ['Áreas / órgãos envolvidos', 'Um item por área, com ponto focal e prazo próprios'],
  ['Data de entrada', 'Data de recebimento (vazia em todos os processos)'],
  ['Prazo', 'Prazo do processo: alertas D-5, D-2 e escalonamento'],
  ['Dias restantes · Situação do prazo', 'Calculados pelo sistema todos os dias'],
  ['Status', 'Etapa do item. Proposta: Em andamento, A confirmar e Aguardando outra área = “Em atendimento”; vazio = “Em monitoramento”'],
  ['Risco do macroprocesso', 'Módulo Riscos e controles (Fase 2), sem depender de outro arquivo'],
  ['Próxima providência · Observações', 'Linha do tempo do item'],
];
function viewPlanilha() {
  const f = state.plFiltro;
  const todos = DEMANDAS.filter((d) => podeVerDemanda(d)).sort((a, b) => a.nPlan - b.nPlan);
  const ocultos = DEMANDAS.length - todos.length;
  let lista = todos;
  if (f.macro) lista = lista.filter((d) => (d.plan.macro || '(vazio)') === f.macro);
  if (f.status) lista = lista.filter((d) => (d.plan.status || '(vazio)') === f.status);
  if (f.sit) lista = lista.filter((d) => d.plan.situacao === f.sit);
  const opts = (k) => [...new Set(todos.map((d) => d.plan[k] || '(vazio)'))];
  const sel = (lab, k, key) => `<label class="field"><span>${lab}</span><select data-plf="${key}"><option value="">Todos</option>${opts(k).map((o) => `<option ${f[key] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
  const head = ['Nº', 'Processo SEI', 'Referência externa', 'Assunto', 'Origem', 'Macroprocesso', 'Áreas envolvidas', 'Entrada', 'Prazo', 'Dias', 'Status', 'Situação do prazo', 'Risco', 'Próxima providência', 'Observações'];
  return `${pageHead('Visão da planilha', 'Espelho da aba “Processos” da planilha MONITORAMENTO DE PROCESSOS — ASSCOIN/SEDES, posição de 01/12/2026, com dados anonimizados. Campos vazios aparecem em destaque para a ASSCOIN completar ou confirmar.')}
  <div class="grid g-main">
    <section class="card"><div class="card-head"><h2>Qualidade dos dados</h2><span class="hint">${plural(todos.length, 'processo', 'processos')}${ocultos ? ` · ${ocultos} oculto pelo seu perfil` : ''}</span></div><div class="card-body">${qualidadePlanilha(todos)}</div></section>
    <section class="card"><div class="card-head"><h2>Como cada coluna entra no sistema</h2></div><div class="card-body flush"><div class="table-wrap"><table class="t"><thead><tr><th>Coluna da planilha</th><th>No sistema</th></tr></thead><tbody>${PL_MAPA.map(([a, b]) => `<tr><td><b>${a}</b></td><td class="small">${b}</td></tr>`).join('')}</tbody></table></div></div></section>
  </div>
  <div class="card"><div class="card-head"><div class="filters">${sel('Macroprocesso', 'macro', 'macro')}${sel('Status', 'status', 'status')}${sel('Situação do prazo', 'situacao', 'sit')}</div><span class="hint">${plural(lista.length, 'processo', 'processos')}</span></div>
    <div class="table-wrap"><table class="t pl-table"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>
    ${lista.map((d) => { const p = d.plan; return `<tr class="link ${p.situacao === 'Vencido' ? 'row-crit' : ''}" data-go="demanda-${d.n}" tabindex="0"><td class="num">${d.nPlan}</td><td class="mono small nw">${esc(d.sei)}</td><td class="small">${plVal(p.refExt)}</td><td class="title-cell"><b>${esc(d.assunto)}</b> ${lockTag(d.restrito)}</td><td class="small">${plVal(p.origem)}</td><td class="small">${plVal(p.macro)}</td><td class="small">${plVal(p.areasTxt)}<div class="small muted mono">→ ${itensDaDemanda(d.n).map((i) => i.area).join(', ')}</div></td><td>${p.entrada ? fmt(p.entrada) : vazio()}</td><td class="nw">${p.prazo ? fmt(p.prazo) : vazio()}</td><td class="num">${p.dias ?? '—'}</td><td class="small">${plVal(p.status)}</td><td>${sitPlan(p)}</td><td>${riscoPlan(p)}</td><td class="small">${plVal(p.providencia)}</td><td class="small">${p.obs ? esc(p.obs) : '<span class="muted">—</span>'}</td></tr>`; }).join('') || '<tr><td colspan="15"><div class="empty">Nenhum processo no filtro.</div></td></tr>'}
    </tbody></table></div></div>`;
}
function cardPlanilha(d) {
  const p = d.plan; if (!p) return '';
  const lin = [['Nº na planilha', d.nPlan], ['Referência externa', p.refExt], ['Origem da demanda', p.origem], ['Macroprocesso', p.macro], ['Áreas / órgãos envolvidos', p.areasTxt], ['Data de entrada', p.entrada && fmt(p.entrada)], ['Prazo', p.prazo && fmt(p.prazo)], ['Dias restantes', p.dias], ['Status', p.status], ['Situação do prazo', p.situacao], ['Risco do macroprocesso', p.risco], ['Próxima providência', p.providencia], ['Observações', p.obs]];
  return `<section class="card"><div class="card-head"><h2>Como está na planilha</h2><span class="hint">Linha ${d.nPlan + 4} da aba Processos</span></div><div class="card-body"><dl class="dl">${lin.map(([k, v]) => `<div><dt>${k}</dt><dd>${k === 'Risco do macroprocesso' && v ? riscoPlan(p) : k === 'Situação do prazo' ? sitPlan(p) : plVal(v)}</dd></div>`).join('')}</dl></div></section>`;
}

const FLUXO = ['Recebida', 'Distribuída', 'Em atendimento', 'Análise ASSCOIN', 'Consolidada', 'Ciência CHEGAB', 'Enviada ao órgão', 'Monitoramento', 'Encerrada'];
const passoFluxo = (s) => ({ recebida: 0, distribuida: 1, em_atendimento: 2, devolvida: 2, respondida_area: 3, em_analise_ascoin: 3, consolidada: 4, ciencia_chegab: 5, enviada_orgao: 6, em_monitoramento: 7, encerrada: 8 }[s] ?? 8);
const stepper = (idx) => `<div class="flow" role="list" aria-label="Etapas do fluxo">${FLUXO.map((n, i) => `<div class="st ${i < idx ? 'done' : i === idx ? 'cur' : ''}" role="listitem" ${i === idx ? 'aria-current="step"' : ''}><span class="b">${i < idx ? '✓' : i + 1}</span>${n}</div>`).join('')}</div>`;

function viewDemanda(n) {
  const d = DEM[n];
  if (!d || !podeVerDemanda(d)) return semAcesso();
  const u = eu();
  const its = itensDaDemanda(n);
  const visiveis = its.filter((i) => podeVerItem(i));
  const st = statusDemanda(d);
  const ativos = its.filter((i) => !isFinal(i));
  const todosConsol = ativos.length && ativos.every((i) => i.status === 'consolidada');
  const todosCiencia = ativos.length && ativos.every((i) => i.status === 'ciencia_chegab');
  const todosEnviados = ativos.length && ativos.every((i) => i.status === 'enviada_orgao');
  let acoes = '';
  if (u.papel === 'ascoin') {
    if (st !== 'encerrada') acoes += `<button class="btn" data-act="add-item" data-dem="${n}">${ico('plus')}Adicionar item</button>`;
    if (todosConsol) acoes += `<button class="btn" data-act="assinar" data-doc="Resposta consolidada DEM-2026-${n}">${ico('pen')}Assinar resposta consolidada</button>`;
    if (todosCiencia) acoes += `<button class="btn primary" data-act="enviar-orgao" data-dem="${n}">${ico('send')}Registrar envio ao órgão</button>`;
    if (todosEnviados) acoes += `<button class="btn primary" data-act="monitorar" data-dem="${n}">${ico('clock')}Iniciar monitoramento</button>`;
  }
  if (u.papel === 'gestor' && u.area === 'CHEGAB' && todosConsol) acoes += `<button class="btn primary" data-act="ciencia-chegab" data-dem="${n}">${ico('stamp')}Registrar ciência</button>`;
  const ocultos = its.length - visiveis.length;
  return `${pageHead(esc(d.assunto), '', acoes, `<a href="#demandas">Processos monitorados</a> / <span class="mono">DEM-2026-${n}</span>`)}
  <div class="card"><div class="card-body">${stepper(passoFluxo(st))}</div></div>
  ${todosConsol && u.papel === 'gestor' && u.area !== 'CHEGAB' ? `<div class="callout info">${ico('info')}<p>Resposta consolidada. Aguarda ciência da CHEGAB.</p></div>` : ''}
  ${todosConsol && u.papel === 'ascoin' ? `<div class="callout info">${ico('stamp')}<p>Todos os itens foram aceitos. A resposta consolidada aguarda <b>ciência da CHEGAB</b> (decisão: ciência por demanda).</p></div>` : ''}
  ${st === 'recebida' && u.papel === 'ascoin' ? `<div class="callout warn">${ico('alert')}<p>Demanda ainda sem itens. Use <b>Adicionar item</b> para distribuir às áreas responsáveis. Cada distribuição gera alerta e pede ciência do recebimento.</p></div>` : ''}
  <div class="grid g-main">
    <section class="card"><div class="card-head"><h2>Itens e áreas responsáveis</h2><span class="hint">${plural(visiveis.length, 'item visível', 'itens visíveis')}${ocultos ? ` · ${ocultos} de outras áreas ocultos pelo seu perfil` : ''}</span></div>
      <div class="card-body flush">${tabelaItens(visiveis, { demanda: false, vazio: 'Nenhum item distribuído.' })}</div></section>
    <section class="card"><div class="card-head"><h2>Dados do processo</h2>${chipStatus(st)}</div><div class="card-body">
      <dl class="dl">
        <div><dt>Órgão</dt><dd>${orgTag(d.org)} ${esc(d.tipo)}</dd></div>
        <div><dt>Documento</dt><dd>${esc(d.doc)}</dd></div>
        <div><dt>Processo SEI</dt><dd class="mono">${d.sei}</dd></div>
        <div><dt>Processo no órgão</dt><dd class="mono">${esc(d.procOrg)}</dd></div>
        <div><dt>Data de entrada</dt><dd>${d.receb ? `${fmt(d.receb)} · ${esc(d.canal)}` : '<span class="vazio">Não informada na planilha</span>'}</dd></div>
        <div><dt>Prazo</dt><dd>${d.prazo ? `<b>${fmt(d.prazo)}</b>` : '<span class="vazio">Sem prazo definido</span>'}</dd></div>
        <div><dt>Gravidade</dt><dd>${sev(d.grav)}</dd></div>
        <div><dt>Analista da ASSCOIN</dt><dd>${d.analista ? esc(USER[d.analista].nome) : '<span class="chip c-warn">Sem analista</span>'}${u.id === ASSESSORA || u.papel === 'admin' ? ` <button class="btn ghost sm" data-act="trocar-analista" data-dem="${d.n}">${ico('users')}Trocar</button>` : ''}</dd></div>
        <div><dt>Macroprocesso</dt><dd>${d.plan.macro ? esc(d.tema) : '<span class="vazio">Não classificado na planilha</span>'}</dd></div><div><dt>Reincidência</dt><dd>${d.reinc ? `Sim, mesmo tema em <span class="mono">${d.reinc}</span>` : 'Não'}</dd></div>
      </dl>
      <div style="margin-top:16px;display:flex;flex-direction:column;gap:10px">
        <div><div class="eyebrow">Resumo</div><p class="note" style="margin-top:4px">${esc(d.resumo)}</p></div>
        ${d.obs ? `<div><div class="eyebrow">Observações</div><p class="note" style="margin-top:4px">${esc(d.obs)}</p></div>` : ''}
      </div>
    </div></section>
  </div>
  ${cardPlanilha(d)}`;
}

function chefiaValida(area) { const a = [...descendentes('SEDES')].find((x) => VALIDA_CHEFIA.has(x) && descendentes(x).has(area)); const g = USERS.find((x) => x.papel === 'gestor' && x.area === a); return g ? `${g.nome}, ${a}` : `chefia da ${a}`; }
function cardResposta(it) {
  const r = it.rascunho || (it.rascunho = { txt: '', arqs: [], salvo: null });
  const valida = precisaValidar(it.area);
  return `<section class="card resp-card" id="resp-${it.id}"><div class="card-head"><h2>Resposta da área</h2><span class="hint" id="rs-salvo">${r.salvo ? `Rascunho salvo às ${r.salvo.slice(11)}` : 'Rascunho salvo automaticamente'}</span></div><div class="card-body" style="display:flex;flex-direction:column;gap:12px">
    ${it.status === 'devolvida' ? `<div class="callout warn">${ico('undo')}<p>A ASSCOIN devolveu para complementação: ${esc(it.obs.replace('Devolvida: ', '') || 'veja o histórico.')}</p></div>` : ''}
    <label class="field"><span>Texto da resposta</span><textarea id="rs-txt" data-rasc="${it.id}" style="min-height:120px" placeholder="Descreva o que foi feito e cite os documentos anexos.">${esc(r.txt)}</textarea></label>
    <div class="field"><span>Evidências (obrigatórias)</span><div class="ck-anexos">${r.arqs.map((f, k) => `<span class="wchip">${ico('paperclip')}${esc(f)} <button type="button" class="btn ghost sm" data-act="rasc-rm" data-id="${it.id}" data-k="${k}" aria-label="Remover ${esc(f)}" style="height:20px;padding:0 4px">${ico('x')}</button></span>`).join('')}<label class="btn sm" for="rs-arq">${ico('paperclip')}Anexar arquivos<input type="file" id="rs-arq" data-rasc-arq="${it.id}" multiple hidden></label></div></div>
    <label class="field" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="rs-sem" data-rasc-sem="${it.id}" ${r.sem ? 'checked' : ''} style="height:auto"><span>Não há documento a anexar</span></label>
    <label class="field" id="rs-sem-box" ${r.sem ? '' : 'hidden'}><span>Explique por que não há documento</span><input id="rs-sem-j" data-rasc-semj="${it.id}" value="${esc(r.semJ || '')}"></label>
    <p class="small muted">Precisa entregar em partes? Peça à ASSCOIN para dividir o pedido em mais itens. ${valida ? `<b>Esta área exige validação da chefia</b> (${chefiaValida(it.area)}) antes do envio à ASSCOIN.` : ''}</p>
    <div class="actions"><button class="btn primary" data-act="enviar-resp" data-id="${it.id}">${ico('send')}${valida ? 'Enviar para validação da chefia' : 'Enviar à ASSCOIN'}</button></div>
  </div></section>`;
}
function acoesItem(it) {
  const u = eu();
  const minha = ehMinha(it, u);
  const b = [];
  if (minha) {
    if (it.status === 'distribuida' && !u.designados) b.push(`<button class="btn primary" data-act="ciencia-area" data-id="${it.id}">${ico('checkc')}Confirmar recebimento</button>`);
    const subs = [...descendentes(it.area)].filter((a) => a !== it.area && descendentes(u.area).has(a));
    if (!u.designados && subs.length && ['distribuida', 'em_atendimento', 'devolvida'].includes(it.status)) b.push(`<button class="btn" data-act="encaminhar" data-id="${it.id}">${ico('arrow')}Encaminhar para subárea</button>`);
    if (['em_atendimento', 'devolvida'].includes(it.status) && it.validacao !== 'pendente') {
      b.push(`<a class="btn primary" href="#resp-${it.id}" data-act="ir-resposta" data-id="${it.id}">${ico('send')}Responder</a>`);
      b.push(`<button class="btn" data-act="duvida" data-id="${it.id}">${ico('msg')}Enviar dúvida à ASSCOIN</button>`);
      if (u.designados) {} else if (!PRORROGACOES.some((p) => p.item === it.id && p.status === 'pendente')) b.push(`<button class="btn" data-act="prorrogar" data-id="${it.id}">${ico('clock')}Pedir prorrogação</button>`);
    }
    if (it.status === 'em_monitoramento') b.push(`<button class="btn primary" data-act="andamento" data-id="${it.id}">${ico('msg')}Informar andamento</button>`);
  }
  if (u.papel === 'gestor' && it.validacao === 'pendente' && descendentes(raizVisao(u)).has(it.area)) {
    b.push(`<button class="btn primary" data-act="validar-ok" data-id="${it.id}">${ico('check')}Aprovar e enviar à ASSCOIN</button>`);
    b.push(`<button class="btn" data-act="validar-dev" data-id="${it.id}">${ico('undo')}Devolver à equipe</button>`);
  }
  if (u.papel === 'ascoin' && it.duvida) b.push(`<button class="btn primary" data-act="resp-duvida" data-id="${it.id}">${ico('msg')}Responder dúvida da área</button>`);
  if (u.papel === 'ascoin') {
    if (it.status === 'respondida_area') b.push(`<button class="btn primary" data-act="iniciar-analise" data-id="${it.id}">${ico('eye')}Iniciar análise</button>`);
    if (it.status === 'em_analise_ascoin') { b.push(`<button class="btn primary" data-act="aceitar" data-id="${it.id}">${ico('check')}Aceitar resposta</button>`); b.push(`<button class="btn" data-act="devolver" data-id="${it.id}">${ico('undo')}Devolver</button>`); }
    if (it.status === 'em_monitoramento') b.push(`<button class="btn primary" data-act="encerrar" data-id="${it.id}">${ico('checkc')}Encerrar item</button>`);
    if (!isFinal(it)) b.push(`<button class="btn" data-act="comentar" data-id="${it.id}">${ico('msg')}Comentar</button>`);
    b.push(`<button class="btn danger" data-act="excluir" data-id="${it.id}">${ico('trash')}Excluir</button>`);
  }
  return b.join('');
}
function viewItem(id) {
  const it = ITEM[id];
  if (!it || !podeVerItem(it)) return semAcesso();
  const u = eu();
  const s = situacao(it);
  const ev = interacoes(it).sort((a, b) => b.when.localeCompare(a.when) || 0);
  const files = evidencias(it);
  const pr = PRORROGACOES.filter((p) => p.item === it.id);
  const dem = it.origem === 'demanda_externa' ? DEM[it.ref] : null;
  const minha = ehMinha(it, u);
  const crumbs = dem ? `<a href="#demandas">Processos monitorados</a> / <a href="#demanda-${dem.n}" class="mono">DEM-2026-${dem.n}</a> / <span class="mono">${it.numero}</span>` : `<a href="#checklists">Checklists</a> / <a href="#aplicacao-${it.ref.slice(3)}" class="mono">CHK-2026-${it.ref.slice(3)}</a> / <span class="mono">${it.numero}</span>`;
  return `${pageHead(esc(it.titulo), '', acoesItem(it), crumbs)}
  ${s.cls === 'vencido' ? `<div class="callout crit">${ico('alert')}<p><b>${s.txt}.</b> O superior hierárquico da ${it.area} e a CHEGAB foram avisados (escalonamento).</p></div>` : ''}
  ${pr.some((p) => p.status === 'pendente') ? `<div class="callout warn">${ico('clock')}<p>Pedido de prorrogação de ${pr.find((p) => p.status === 'pendente').dias} dias aguardando decisão da ASSCOIN.</p></div>` : ''}
  ${diasSemCiencia(it) >= CIENCIA_CFG.lembrete ? `<div class="callout warn">${ico('bell')}<p><b>Sem ciência da área há ${diasSemCiencia(it)} dias.</b> Lembrete enviado ao ponto focal em ${fmt(addDias(dataDistrib(it), CIENCIA_CFG.lembrete))}${diasSemCiencia(it) >= CIENCIA_CFG.chefia ? ` e aviso à chefia (${chefiaDe(it.area)}) em ${fmt(addDias(dataDistrib(it), CIENCIA_CFG.chefia))}` : ''}.</p></div>` : ''}
  ${it.status === 'distribuida' && minha ? `<div class="callout info">${ico('info')}<p>Confirme o recebimento para registrar a ciência da sua área. O prazo já está correndo desde a distribuição.</p></div>` : ''}
  ${it.validacao === 'pendente' ? `<div class="callout warn">${ico('clock')}<p><b>Resposta aguardando validação da chefia</b> (${chefiaValida(it.area)}). O prazo da área continua correndo.</p></div>` : ''}
  ${it.duvida ? `<div class="callout info">${ico('msg')}<p><b>Dúvida da área aguardando a ASSCOIN:</b> “${esc(it.duvida)}”. O prazo não para.</p></div>` : ''}
  ${u.papel === 'auditoria' || (u.papel === 'gestor' && it.validacao !== 'pendente') ? `<div class="callout info">${ico('eye')}<p>Seu perfil tem acesso de leitura a este item.</p></div>` : ''}
  ${minha && ['em_atendimento', 'devolvida'].includes(it.status) && it.validacao !== 'pendente' ? cardResposta(it) : ''}
  <div class="grid g-main">
    <div class="grid" style="align-content:start">
      <section class="card"><div class="card-head"><h2>Resumo e observações</h2>${lockTag(it.restrito)}</div><div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <div><div class="eyebrow">Resumo</div><p class="note" style="margin-top:4px">${esc(it.resumo || '—')}</p></div>
        <div><div class="eyebrow">Observações</div><p class="note" style="margin-top:4px">${esc(it.obs || 'Sem observações.')}</p></div>
      </div></section>
      <section class="card"><div class="card-head"><h2>Histórico de interações</h2><span class="hint">Registro permanente, sem edição</span></div><div class="card-body"><div class="timeline">
        ${ev.map((e) => `<div class="ev"><div class="dotc ${e.c}">${ico(e.i)}</div><div style="min-width:0"><div class="head"><b>${esc(e.t)}</b><span class="when">${fmt(e.when)} · ${esc(e.who)}</span></div>${e.txt ? `<div class="txt">${esc(e.txt)}</div>` : ''}</div></div>`).join('')}
      </div></div></section>
    </div>
    <div class="grid" style="align-content:start">
      <section class="card"><div class="card-head"><h2>Situação</h2>${chipItem(it)}</div><div class="card-body"><dl class="dl">
        <div><dt>Área responsável</dt><dd><b class="mono">${it.area}</b><div class="small muted">${esc(AREA[it.area]?.nome || '')}</div></dd></div>
        <div><dt>Ponto focal</dt><dd>${esc(PONTO_FOCAL[it.area] || '—')}</dd></div>
        <div><dt>Responsável na área</dt><dd>${it.respNome ? esc(it.respNome) : '<span class="small muted">Não indicado</span>'}</dd></div>
        ${it.areaOrigem ? `<div><dt>Encaminhado por</dt><dd><b class="mono">${it.areaOrigem}</b><div class="small muted">Continua responsável perante a ASSCOIN</div></dd></div>` : ''}
        ${dem ? `<div><dt>Analista da ASSCOIN</dt><dd>${dem.analista ? esc(USER[dem.analista].nome) : '—'}</dd></div>` : ''}
        <div><dt>Prazo vigente</dt><dd>${prazoCell(it)}</dd></div>
        <div><dt>Prazo original</dt><dd>${fmt(it.prazoOrig)}${it.prazo !== it.prazoOrig ? ' <span class="chip plain c-info">prorrogado</span>' : ''}</dd></div>
        <div><dt>Gravidade</dt><dd>${sev(it.grav)}</dd></div>
        <div><dt>Devoluções</dt><dd class="num">${it.devol}</dd></div>
        <div><dt>Origem</dt><dd>${chipOrigem(it.origem)}${dem ? ` ${orgTag(dem.org)}` : ''}</dd></div>
        <div><dt>Processo SEI</dt><dd class="mono small">${dem ? dem.sei : (APLICACOES.find((x) => x.n === it.ref.slice(3))?.sei || '—')}</dd></div>
      </dl></div></section>
      <section class="card"><div class="card-head"><h2>Evidências</h2><span class="hint">Bucket privado · SHA-256</span></div><div class="card-body"><div class="files">
        ${files.length ? files.map((f) => `<div class="file"><span class="ext">${f.ext}</span><div style="min-width:0"><b>${esc(f.nome)}</b><small>${f.tam} · ${esc(f.por || '')} · ${f.em}</small><div class="mono small muted" title="SHA-256: ${f.hash}">SHA-256 ${f.hash.slice(0, 16)}…</div></div><button class="btn ghost sm" data-act="baixar" aria-label="Baixar ${esc(f.nome)}">${ico('download')}</button></div>`).join('') : '<p class="muted small">Nenhuma evidência anexada.</p>'}
        ${minha && ['em_atendimento', 'devolvida', 'em_monitoramento'].includes(it.status) ? `<label class="dropzone" for="up-${it.id}">${ico('paperclip')} Arraste arquivos ou clique para anexar (qualquer formato)<input type="file" id="up-${it.id}" data-act="upload" data-id="${it.id}" multiple hidden></label>` : ''}
      </div></div></section>
      ${pr.length ? `<section class="card"><div class="card-head"><h2>Prorrogações</h2></div><div class="card-body" style="display:flex;flex-direction:column;gap:10px">${pr.map((p) => `<div class="note"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b class="mono">${p.id} · +${p.dias} dias</b>${p.status === 'pendente' ? '<span class="chip c-warn">Pendente</span>' : p.status === 'aprovada' ? '<span class="chip c-ok">Aprovada</span>' : '<span class="chip c-crit">Negada</span>'}</div><p class="small" style="margin-top:4px">${esc(p.just)}</p><p class="small muted" style="margin-top:4px">Pedida por ${esc(p.por)} em ${fmt(p.em)}${p.decisao ? ` · ${esc(p.decisao)}` : ''}</p></div>`).join('')}</div></section>` : ''}
    </div>
  </div>`;
}

function viewPendencias() {
  let lista = itensVisiveis();
  const abertos = lista.filter((i) => !isFinal(i));
  const tabs = [
    ['todas', 'Abertas', abertos],
    ['vencidas', 'Vencidas', abertos.filter((i) => situacao(i).cls === 'vencido')],
    ['avencer', 'A vencer', abertos.filter((i) => situacao(i).cls === 'avencer')],
    ['analise', 'Com a ASSCOIN', abertos.filter((i) => ['respondida_area', 'em_analise_ascoin'].includes(i.status))],
    ['devolvidas', 'Devolvidas', abertos.filter((i) => i.status === 'devolvida')],
    ['semciencia', 'Sem ciência', abertos.filter((i) => diasSemCiencia(i) >= CIENCIA_CFG.lembrete)],
    ['encerradas', 'Encerradas', lista.filter(isFinal)],
  ];
  const atual = tabs.find((t) => t[0] === state.pendTab) || tabs[0];
  const ord = [...atual[2]].sort((a, b) => (situacao(a).n ?? 999) - (situacao(b).n ?? 999));
  const u = eu();
  return `${pageHead('Pendências', `Todos os itens do motor de acompanhamento, de qualquer origem: demandas externas, checklists e, na Fase 2, auditoria e riscos.${u.papel === 'ponto_focal' ? ` <b>Você vê apenas a ${u.area} e as unidades abaixo dela.</b>` : ''}`, `<button class="btn" data-act="exportar" data-fmt="Excel">${ico('download')}Exportar</button>`)}
  <section class="card"><div class="tabs" role="tablist">${tabs.map((t) => `<button role="tab" aria-selected="${t[0] === atual[0]}" data-act="pend-tab" data-tab="${t[0]}">${t[1]}<span class="n">${t[2].length}</span></button>`).join('')}</div>
  ${tabelaItens(ord, { vazio: 'Nenhum item nesta visão.' })}</section>`;
}

function viewProrrogacoes() {
  const u = eu();
  const pend = PRORROGACOES.filter((p) => p.status === 'pendente');
  const hist = PRORROGACOES.filter((p) => p.status !== 'pendente');
  const linha = (p) => { const it = ITEM[p.item]; const novo = addDias(it.prazo, p.dias); return `<tr><td class="title-cell"><b><a href="#${linkItem(it)}">${esc(it.titulo)}</a></b><small class="mono">${p.id} · ${it.numero}</small></td><td><b class="mono">${it.area}</b><div class="small muted">${esc(p.por)} · ${fmt(p.em)}</div></td><td class="num">${fmt(it.prazo)} → <b>${fmt(novo)}</b><div class="small muted">+${p.dias} dias corridos</div></td><td style="max-width:320px" class="small">${esc(p.just)}</td><td>${p.status === 'pendente' ? (u.papel === 'ascoin' ? `<div class="actions"><button class="btn primary sm" data-act="decidir" data-id="${p.id}" data-v="aprovada">Aprovar</button><button class="btn sm" data-act="decidir" data-id="${p.id}" data-v="negada">Negar</button></div>` : '<span class="chip c-warn">Pendente</span>') : `${p.status === 'aprovada' ? '<span class="chip c-ok">Aprovada</span>' : '<span class="chip c-crit">Negada</span>'}<div class="small muted">${esc(p.decisao || '')}</div>`}</td></tr>`; };
  const tab = (l) => `<div class="table-wrap"><table class="t"><thead><tr><th>Item</th><th>Área · pedido</th><th>Prazo</th><th>Justificativa</th><th>Decisão</th></tr></thead><tbody>${l.map(linha).join('') || '<tr><td colspan="5"><div class="empty">Nenhum pedido.</div></td></tr>'}</tbody></table></div>`;
  return `${pageHead('Prorrogações', 'Pedidos das áreas. A regra aplicada depende do prazo original e é ajustável em Administração › Parâmetros.')}
  <div class="callout info">${ico('info')}<p>Regra padrão: até 50% do prazo original, um pedido por item. Pedidos acima do limite exigem justificativa da ASSCOIN na decisão.</p></div>
  <section class="card"><div class="card-head"><h2>Aguardando decisão</h2><span class="hint">${pend.length}</span></div>${tab(pend)}</section>
  <section class="card"><div class="card-head"><h2>Decididas</h2></div>${tab(hist)}</section>`;
}

/* ---------- Checklists: registros, relatórios e assinaturas múltiplas ---------- */
// Regras de assinatura (Configurações › Assinatura eletrônica)
const ASSIN_CFG = { ordem: 'sequencial', prazo: 3, recusa: true };
const relDeApl = (n) => RELATORIOS.find((r) => r.apl === n && !r.substituidoPor);
const sigsFeitas = (r) => r.sigs.filter((s) => s.em).length;
function situacaoRel(r) { return !r ? null : r.sigs.some((s) => s.recusa) ? 'recusado' : sigsFeitas(r) === r.sigs.length ? 'assinado' : 'aguardando'; }
const proximaSig = (r) => r.sigs.find((s) => !s.em);
const prazoSig = (r) => addDias(r.criadoEm.slice(0, 10), ASSIN_CFG.prazo);
function podeAssinar(r, uid = state.userId) {
  if (r.substituidoPor || situacaoRel(r) !== 'aguardando') return false;
  const s = r.sigs.find((x) => x.u === uid && !x.em); if (!s) return false;
  return ASSIN_CFG.ordem === 'livre' || proximaSig(r) === s;
}
function novaVersao(r, motivo) {
  const v = (r.versao || 1) + 1; const id = `${r.id.replace(/-v\d+$/, '')}-v${v}`;
  const nr = { ...r, id, versao: v, criadoEm: agoraTxt(), criadoPor: eu().id, codigo: novoCodigo(), hash: null, substitui: r.id, motivoSubst: motivo, sigs: r.sigs.map((x) => ({ u: x.u, papel: x.papel, em: null })) };
  r.substituidoPor = id; RELATORIOS.unshift(nr);
  trilhar('relatorios', id, 'INSERT', `Emitiu nova versão do parecer, substituindo ${r.id}`, null, { substitui: r.id, motivo });
  return nr;
}
function situacaoApl(a) { const r = relDeApl(a.n); return r ? situacaoRel(r) : 'em_preenchimento'; }
const SIT_APL = { em_preenchimento: ['Em preenchimento', 'c-info'], aguardando: ['Aguardando assinaturas', 'c-warn'], assinado: ['Assinado', 'c-ok'], recusado: ['Recusado: ajustar', 'c-crit'] };
const chipApl = (s) => `<span class="chip ${SIT_APL[s][1]}">${SIT_APL[s][0]}</span>`;
function contagem(a) {
  const c = { conforme: 0, nao_conforme: 0, com_ressalva: 0, nao_se_aplica: 0 };
  Object.values(respostasAplicacao(a)).forEach((r) => { c[r[0]]++; });
  return c;
}
function miniResultado(a) {
  const c = contagem(a); const t = CK_ITENS.length;
  const seg = (k, cor) => (c[k] ? `<i style="width:${(c[k] / t) * 100}%;background:${cor}"></i>` : '');
  return `<div style="display:flex;flex-direction:column;gap:4px;min-width:130px"><div class="progress">${seg('conforme', 'var(--ok-mark)')}${seg('com_ressalva', 'var(--warn-mark)')}${seg('nao_conforme', 'var(--crit-mark)')}${seg('nao_se_aplica', '#5a6b85')}</div><span class="small muted num">${c.conforme} C · <b style="color:${c.nao_conforme ? 'var(--crit)' : 'inherit'}">${c.nao_conforme} NC</b> · ${c.com_ressalva} CR · ${c.nao_se_aplica} NA${Object.keys(respostasAplicacao(a)).length < t ? ` · ${t - Object.keys(respostasAplicacao(a)).length} pendentes` : ''}</span></div>`;
}
function avatares(r) {
  if (!r) return '<span class="small muted">—</span>';
  return `<div class="avs">${r.sigs.map((s) => `<span class="av ${s.em ? 'ok' : 'pend'}" data-tip="${esc(`${USER[s.u].nome}|${s.papel} · ${s.em ? 'assinou em ' + fmt(s.em.split(' ')[0]) : 'assinatura pendente'}`)}">${iniciais(USER[s.u].nome)}</span>`).join('')}</div>`;
}
function pendentesDeAssinatura(uid = state.userId) { return RELATORIOS.filter((r) => podeAssinar(r, uid)); }

function viewChecklists() {
  const u = eu();
  const t = state.ckTab;
  const podeEditar = ['ascoin', 'admin'].includes(u.papel);
  const tabs = `<div class="tabs" role="tablist"><button role="tab" aria-selected="${t === 'pool'}" data-act="ck-tab" data-tab="pool">Registros e pareceres<span class="n">${APLICACOES.length}</span></button><button role="tab" aria-selected="${t === 'processos'}" data-act="ck-tab" data-tab="processos">Processos<span class="n">${APLICACOES.length + PROCESSOS_SEM.length}</span></button><button role="tab" aria-selected="${t === 'modelos'}" data-act="ck-tab" data-tab="modelos">Modelos<span class="n">${MODELOS.length}</span></button><button role="tab" aria-selected="${t === 'lotes'}" data-act="ck-tab" data-tab="lotes">Amostragem<span class="n">1</span></button></div>`;
  let corpo = '';
  if (t === 'pool') {
    const p = state.pool;
    let lista = APLICACOES.filter((a) => (!p.st || situacaoApl(a) === p.st) && (!p.mod || a.modelo.startsWith(p.mod)) && (!p.mom || a.momento === p.mom));
    const tot = { em_preenchimento: 0, aguardando: 0, assinado: 0 };
    APLICACOES.forEach((a) => { tot[situacaoApl(a)]++; });
    const ncTot = APLICACOES.reduce((s, a) => s + contagem(a).nao_conforme, 0);
    const minhas = pendentesDeAssinatura().length;
    corpo = `<div class="card-body" style="display:flex;flex-direction:column;gap:12px">
      <div class="tiles t5">
        <div class="tile"><span class="big">${APLICACOES.length}</span><span class="cap">Checklists registrados</span></div>
        <div class="tile"><span class="big">${tot.em_preenchimento}</span><span class="cap">Em preenchimento</span></div>
        <div class="tile warn"><span class="big">${tot.aguardando}</span><span class="cap">Aguardando assinaturas</span></div>
        <div class="tile"><span class="big" style="color:var(--ok)">${tot.assinado}</span><span class="cap">Pareceres assinados</span></div>
        <div class="tile crit"><span class="big">${ncTot}</span><span class="cap">Não conformidades apontadas</span></div>
      </div>
      <div class="filters">
        <label class="field" style="flex:1 1 220px"><span>Buscar</span><input id="pool-q" data-pool-q type="search" placeholder="Objeto, nº do checklist, parecer, SEI ou código" value="${esc(p.q)}"></label>
        <label class="field"><span>Situação</span><select id="pool-st" data-pool="st"><option value="">Todas</option>${Object.entries(SIT_APL).map(([k, [n]]) => `<option value="${k}" ${p.st === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="field"><span>Modelo</span><select id="pool-mod" data-pool="mod"><option value="">Todos</option><option value="CONV-CEL" ${p.mod === 'CONV-CEL' ? 'selected' : ''}>Convênios — Celebração</option><option value="CONV-PC" ${p.mod === 'CONV-PC' ? 'selected' : ''}>Convênios — Prestação de contas</option></select></label>
        <label class="field"><span>Momento</span><select id="pool-mom" data-pool="mom"><option value="">Todos</option><option ${p.mom === 'Prévia' ? 'selected' : ''}>Prévia</option><option ${p.mom === 'Posterior' ? 'selected' : ''}>Posterior</option></select></label>
      </div></div>
      <div class="table-wrap"><table class="t" id="pool-tab"><thead><tr><th>Checklist</th><th>Modelo · área</th><th>Resultado</th><th>Parecer</th><th>Responsáveis</th><th>Assinaturas</th><th></th></tr></thead><tbody>
      ${lista.map((a) => { const r = relDeApl(a.n); const s = situacaoApl(a); return `<tr class="link" data-go="aplicacao-${a.n}" tabindex="0" data-txt="${esc(`${a.n} chk-2026-${a.n} ${a.objeto} ${a.sei} ${r ? r.id + ' ' + r.codigo : ''}`.toLowerCase())}">
        <td class="title-cell"><b>${esc(a.objeto)}</b>${a.origem === 'auto' ? `<span class="chip c-violet plain" style="margin:2px 0">${ico('refresh')}Aberto automaticamente</span>` : ''}<small class="mono">CHK-2026-${a.n} · ${a.sei}</small><small> · ${a.momento} · início ${fmt(a.inicio)}</small></td>
        <td><span class="mono small">${a.modelo}</span><div class="mono"><b>${a.area}</b></div></td>
        <td>${miniResultado(a)}</td>
        <td>${r ? `<a href="#relatorio-${r.id}" class="mono">${r.id}</a><div class="mono small muted" style="white-space:nowrap">${r.codigo}</div>` : '<span class="small muted">não gerado</span>'}</td>
        <td>${avatares(r)}</td>
        <td>${chipApl(s)}${r ? `<div class="small muted num" style="margin-top:2px">${sigsFeitas(r)} de ${r.sigs.length}</div>` : ''}</td>
        <td>${r ? `<a class="btn sm" href="#relatorio-${r.id}">${ico('file')}Parecer</a>` : `<a class="btn sm" href="#aplicacao-${a.n}">${ico('pen')}Preencher</a>`}</td></tr>`; }).join('') || '<tr><td colspan="7"><div class="empty">Nenhum registro com esses filtros.</div></td></tr>'}
      </tbody></table></div>`;
  } else if (t === 'processos') {
    const linhas = [...APLICACOES.map((a) => ({ sei: a.sei, tipo: a.tipoProc, objeto: a.objeto, area: a.area, entrada: a.inicio, a })), ...PROCESSOS_SEM].sort((x, y) => y.entrada.localeCompare(x.entrada));
    corpo = `<div class="card-body"><div class="callout info">${ico('info')}<p>Ao cadastrar um processo, o sistema abre o checklist sozinho, conforme a regra do tipo de processo (Configurações › Abertura de checklists).</p></div></div>
      <div class="table-wrap"><table class="t"><thead><tr><th>Processo</th><th>Tipo</th><th>Área</th><th>Entrada</th><th>Checklist</th><th>Abertura</th></tr></thead><tbody>${linhas.map((l) => `<tr ${l.a ? `class="link" data-go="aplicacao-${l.a.n}" tabindex="0"` : ''}><td class="title-cell"><b>${esc(l.objeto)}</b><small class="mono">${l.sei}</small></td><td class="small">${esc(l.tipo)}</td><td class="mono"><b>${l.area}</b></td><td class="num">${fmt(l.entrada)}</td><td>${l.a ? `<a class="mono" href="#aplicacao-${l.a.n}">CHK-2026-${l.a.n}</a><div>${chipApl(situacaoApl(l.a))}</div>` : `<span class="small muted">${esc(l.motivo)}</span>`}</td><td>${l.a ? (l.a.origem === 'auto' ? `<span class="chip c-violet plain">${ico('refresh')}Automática</span>` : '<span class="chip c-neutral plain">Manual</span>') : '<span class="chip c-warn plain">Sem checklist</span>'}</td></tr>`).join('')}</tbody></table></div>`;
  } else if (t === 'modelos') {
    corpo = `<div class="card-body"><div class="models">${MODELOS.map((m) => `<article class="card model"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span class="ver">${m.cod} · v${m.versao}</span>${m.status === 'publicado' ? '<span class="chip c-ok">Publicado</span>' : '<span class="chip c-neutral">Rascunho</span>'}</div><h3>${esc(m.nome)}</h3><p class="small sec">Área dona: <b class="mono">${m.area}</b> · ${m.itens} itens</p><p class="small muted">${m.status === 'publicado' ? `Publicado em ${fmt(m.em)}. Versão travada; mudanças geram nova versão. ${m.uso} aplicações.` : 'Em edição. Ao publicar, a versão anterior fica obsoleta e as aplicações antigas mantêm a versão usada.'}</p><div class="actions" style="margin-top:auto">${m.status === 'publicado' ? `<button class="btn sm" data-act="ver-modelo">${ico('eye')}Ver itens</button>${podeEditar ? `<button class="btn sm" data-act="nova-versao">${ico('plus')}Nova versão</button>` : ''}` : podeEditar ? `<button class="btn sm" data-act="editar-modelo">${ico('pen')}Editar</button><button class="btn primary sm" data-act="publicar-modelo">Publicar</button>` : ''}</div></article>`).join('')}</div></div>`;
  } else {
    const l = LOTES['L-2026-04'];
    const an = APLICACOES.filter((a) => a.lote === 'L-2026-04').length;
    corpo = `<div class="card-body" style="display:flex;flex-direction:column;gap:14px"><div class="dl"><div><dt>Lote</dt><dd><b class="mono">L-2026-04</b> · ${l.nome}</dd></div><div><dt>Método</dt><dd>${l.metodo}</dd></div><div><dt>População</dt><dd class="num">${l.pop} convênios</dd></div><div><dt>Amostra</dt><dd class="num">${l.amostra} convênios (25%)</dd></div></div>
    <div><div class="small sec" style="margin-bottom:6px">Analisados: <b>${an}</b> de ${l.amostra}</div><div class="progress" style="height:8px"><i style="width:${(an / l.amostra) * 100}%;background:var(--brand)"></i></div></div>
    <p class="small muted">A semente fica registrada para que a seleção possa ser reproduzida em auditoria.</p></div>`;
  }
  return `${pageHead('Checklists de conformidade', 'Todos os checklists registrados e os pareceres gerados a partir deles. Cada parecer pode ter mais de um responsável, e cada um assina eletronicamente.', podeEditar ? `<button class="btn" data-act="nova-aplicacao">${ico('plus')}Aplicação manual</button><button class="btn primary" data-act="cadastrar-processo">${ico('plus')}Cadastrar processo</button>` : '')}
  <section class="card">${tabs}${corpo}</section>`;
}

function autoSalvo(a) { a.salvoEm = agoraTxt(); const el = document.getElementById('ck-salvo'); if (el) el.textContent = `Salvo automaticamente às ${a.salvoEm.slice(11)}`; }
function viewAplicacao(n) {
  const a = APLICACOES.find((x) => x.n === n);
  if (!a) return semAcesso();
  if (a.respostas && situacaoApl(a) === 'em_preenchimento') CK_ITENS.filter((q) => q.cond && q.cond !== a.momento && !a.respostas[q.n]).forEach((q) => { a.respostas[q.n] = ['nao_se_aplica', `Item condicional: só se aplica à análise ${q.cond.toLowerCase()}.`, '']; });
  const u = eu();
  const r = relDeApl(n);
  const sit = situacaoApl(a);
  const editavel = sit === 'em_preenchimento' && ['ascoin', 'admin'].includes(u.papel);
  const resp = respostasAplicacao(a);
  const cont = contagem(a);
  const total = CK_ITENS.length;
  const feitos = Object.keys(resp).length;
  const secoes = [...new Set(CK_ITENS.map((q) => q.secao))];
  const opts = [['conforme', 'Conforme'], ['nao_conforme', 'Não conforme'], ['com_ressalva', 'Com ressalva'], ['nao_se_aplica', 'Não se aplica']];
  const corpo = secoes.map((s) => { const qs = CK_ITENS.filter((q) => q.secao === s); return `<div class="ck-sec"><span>${s}</span><span class="small muted num">${qs.filter((q) => resp[q.n]).length}/${qs.length}</span></div>${qs.map((q) => { const rr = resp[q.n]; const v = rr ? rr[0] : ''; const idp = `CHK${n}-${String(q.n).padStart(2, '0')}`; return `<div class="ck-item"><span class="q-n">${String(q.n).padStart(2, '0')}</span><div style="min-width:0"><div class="q">${esc(q.q)}</div><div class="law">${esc(q.lei)}${q.cond ? ` · <span class="chip plain c-neutral" title="Só se aplica à análise ${q.cond.toLowerCase()}">Condicional: análise ${q.cond.toLowerCase()}</span>` : ''}</div>
    <div class="ans"><div class="seg answers" role="group" aria-label="Resposta do item ${q.n}">${opts.map(([k, t]) => `<button type="button" data-v="${k}" aria-pressed="${v === k}" ${editavel ? `data-act="responder-ck" data-n="${n}" data-q="${q.n}"` : 'disabled'}>${t}</button>`).join('')}</div></div>
    ${(v && v !== 'conforme') || editavel ? `<div class="just"><label class="field"><span>Justificativa${v && v !== 'conforme' ? ' (obrigatória)' : ''}</span><input id="j-${n}-${q.n}" value="${esc(rr ? rr[1] : '')}" ${editavel ? '' : 'readonly'} placeholder="${v === 'conforme' ? 'Opcional' : 'Descreva a situação encontrada'}"></label><label class="field"><span>Referência SEI</span><input id="s-${n}-${q.n}" class="mono" value="${esc(rr ? rr[2] : '')}" ${editavel ? '' : 'readonly'} placeholder="Doc. nº"></label></div>` : ''}
    ${(a.anexos?.[q.n] || []).length || editavel ? `<div class="ck-anexos">${(a.anexos?.[q.n] || []).map((f) => `<span class="wchip">${ico('paperclip')}${esc(f)}</span>`).join('')}${editavel ? `<label class="btn ghost sm" for="ax-${n}-${q.n}">${ico('paperclip')}Anexar<input type="file" id="ax-${n}-${q.n}" data-anexo="${q.n}" data-n="${n}" multiple hidden></label>` : ''}</div>` : ''}
    ${v === 'nao_conforme' ? `<div class="gen chip plain c-crit">${r ? (ITEM[idp] ? `Gerou a pendência <a href="#item-${idp}" class="mono">CHK-2026-${n}/${String(q.n).padStart(2, '0')}</a> para ${a.area}` : `Gerou a pendência CHK-2026-${n}/${String(q.n).padStart(2, '0')} (encerrada)`) : `Vai gerar pendência para ${a.area} ao gerar o parecer`}</div>` : ''}
  </div></div>`; }).join('')}`; }).join('');
  const segBar = (k, c) => (cont[k] ? `<i style="width:${(cont[k] / total) * 100}%;background:${c}" data-tip="${esc(`${k.replace(/_/g, ' ')}: ${cont[k]}`)}"></i>` : '');
  const acoes = editavel ? `<button class="btn" data-act="salvar-ck">Salvar rascunho</button><button class="btn primary" data-act="finalizar-ck" data-n="${n}">${ico('file')}Gerar parecer para assinatura</button>` : r ? `<a class="btn primary" href="#relatorio-${r.id}">${ico('file')}Abrir parecer ${r.id}</a>` : '';
  return `${pageHead(esc(a.objeto), `Modelo ${a.modelo} · ${a.momento} · responsável: ${esc(a.resp)}`, acoes, `<a href="#checklists">Checklists</a> / <span class="mono">CHK-2026-${n}</span>`)}
  ${a.origem === 'auto' ? `<div class="callout info">${ico('refresh')}<p><b>Aberto automaticamente</b> em ${fmt(a.inicio)}, ao cadastrar o processo ${a.sei} (regra: ${esc(a.tipoProc)}). Prazo da análise: <b>${fmt(a.prazoAnalise)}</b>.</p></div>` : ''}
  ${editavel ? `<div class="callout info">${ico('info')}<p>Ao concluir, gere o parecer. Você escolhe quem assina (um ou mais responsáveis) e cada um assina com a própria senha.</p></div>` : ''}
  <div class="grid g-main">
    <section class="card"><div class="card-head"><h2>Itens do checklist</h2><span class="hint num">${feitos}/${total} respondidos${editavel ? ` · <span id="ck-salvo">${a.salvoEm ? `Salvo automaticamente às ${a.salvoEm.slice(11)}` : 'Salvamento automático ativo'}</span>` : ''}</span></div>${corpo}</section>
    <div class="grid" style="align-content:start">
      <section class="card"><div class="card-head"><h2>Resultado</h2></div><div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <div class="progress" style="height:12px">${segBar('conforme', 'var(--ok-mark)')}${segBar('com_ressalva', 'var(--warn-mark)')}${segBar('nao_conforme', 'var(--crit-mark)')}${segBar('nao_se_aplica', '#5a6b85')}</div>
        <div class="legend"><span><i style="background:var(--ok-mark)"></i>Conforme ${cont.conforme}</span><span><i style="background:var(--warn-mark)"></i>Com ressalva ${cont.com_ressalva}</span><span><i style="background:var(--crit-mark)"></i>Não conforme ${cont.nao_conforme}</span><span><i style="background:#5a6b85"></i>Não se aplica ${cont.nao_se_aplica}</span></div>
      </div></section>
      <section class="card"><div class="card-head"><h2>Dados da aplicação</h2>${chipApl(sit)}</div><div class="card-body"><dl class="dl">
        <div><dt>Processo SEI</dt><dd class="mono small">${a.sei}</dd></div><div><dt>Área analisada</dt><dd class="mono"><b>${a.area}</b></dd></div>
        <div><dt>Início</dt><dd>${fmt(a.inicio)}</dd></div><div><dt>Prazo da análise</dt><dd>${fmt(a.prazoAnalise)}</dd></div><div><dt>Abertura</dt><dd>${a.origem === 'auto' ? 'Automática' : 'Manual'}</dd></div><div><dt>Amostragem</dt><dd>${a.lote !== '—' ? `<span class="mono">${a.lote}</span> · 12 de 48` : 'Não'}</dd></div>
        ${r ? `<div><dt>Parecer</dt><dd><a class="mono" href="#relatorio-${r.id}">${r.id}</a></dd></div><div><dt>Assinaturas</dt><dd>${avatares(r)}</dd></div>` : ''}
      </dl></div></section>
    </div>
  </div>`;
}

function documentoRelatorio(r) {
  const a = APLICACOES.find((x) => x.n === r.apl);
  const c = contagem(a); const resp = respostasAplicacao(a);
  const achados = CK_ITENS.filter((q) => resp[q.n] && ['nao_conforme', 'com_ressalva'].includes(resp[q.n][0]));
  const num = r.id.split('-')[2];
  return `<article class="paper" aria-label="Pré-visualização do parecer">
    <header class="paper-head">${LOGO_RJ}<div><b>GOVERNO DO ESTADO DO RIO DE JANEIRO</b><br>Secretaria de Estado de Desenvolvimento Econômico<br>Assessoria de Controle Interno</div></header>
    <h2 class="paper-title">Parecer de Conformidade nº ${num}/2026</h2>
    <p class="paper-sub">Checklist CHK-2026-${a.n} · ${esc(a.modelo)} · análise ${a.momento.toLowerCase()}${r.versao ? ` · versão ${r.versao}, substitui ${r.substitui}` : ''}</p>
    <table class="ptable"><tbody>
      <tr><th>Objeto</th><td>${esc(a.objeto)}</td></tr>
      <tr><th>Processo SEI</th><td>${a.sei}</td></tr>
      <tr><th>Área analisada</th><td>${a.area} — ${esc(AREA[a.area].nome)}</td></tr>
      <tr><th>Amostragem</th><td>${a.lote !== '—' ? `Lote ${a.lote} (12 de 48 convênios)` : 'Análise integral'}</td></tr>
    </tbody></table>
    <h3>1. Resultado</h3>
    <table class="ptable center"><thead><tr><th>Conforme</th><th>Não conforme</th><th>Com ressalva</th><th>Não se aplica</th><th>Total</th></tr></thead><tbody><tr><td>${c.conforme}</td><td>${c.nao_conforme}</td><td>${c.com_ressalva}</td><td>${c.nao_se_aplica}</td><td>${CK_ITENS.length}</td></tr></tbody></table>
    <h3>2. Não conformidades e ressalvas</h3>
    ${achados.length ? `<ol class="plist">${achados.map((q) => `<li><b>Item ${q.n} — ${resp[q.n][0] === 'nao_conforme' ? 'Não conforme' : 'Com ressalva'}.</b> ${esc(q.q)} <i>${esc(resp[q.n][1] || '')}</i>${resp[q.n][2] ? ` (${esc(resp[q.n][2])})` : ''}</li>`).join('')}</ol>` : '<p>Nenhuma.</p>'}
    <h3>3. Conclusão</h3>
    <p>${esc(r.conclusao)}</p>
    <h3>4. Responsáveis</h3>
    <div class="psigs">${r.sigs.map((s) => `<div class="psig ${s.em ? '' : 'pend'}"><b>${esc(USER[s.u].nome)}</b><span>${esc(USER[s.u].cargo)}</span><span class="pp">${s.papel}</span><span class="pst">${s.em ? `Assinado eletronicamente em ${fmt(s.em.split(' ')[0])} às ${s.em.split(' ')[1]}` : 'Aguardando assinatura'}</span></div>`).join('')}</div>
    <footer class="paper-foot"><canvas class="pqr" width="29" height="29" data-hash="${r.hash || hashFake(r.codigo)}" aria-label="QR code ilustrativo"></canvas><div>Documento assinado eletronicamente conforme a Lei nº 14.063/2020.<br>Código de verificação: <b>${r.codigo}</b><br>Confira em verificar.html?codigo=${r.codigo}${r.hash ? `<br>SHA-256: ${r.hash.slice(0, 32)}…` : '<br>O hash do arquivo final é gerado após a última assinatura.'}</div></footer>
  </article>`;
}
function viewRelatorioCk(id) {
  const r = RELATORIOS.find((x) => x.id === id);
  if (!r) return semAcesso();
  const u = eu();
  const minha = r.sigs.find((s) => s.u === u.id && !s.em);
  const pode = podeAssinar(r);
  const sit = situacaoRel(r);
  const feitas = sigsFeitas(r);
  const completo = sit === 'assinado';
  const gestorDoc = ['ascoin', 'admin'].includes(u.papel) || r.criadoPor === u.id;
  const gere = sit === 'aguardando' && !r.substituidoPor && gestorDoc;
  const prox = proximaSig(r);
  const prazo = prazoSig(r); const atrasada = diasAte(prazo) < 0;
  const acoes = `${pode ? `<button class="btn primary" data-act="assinar-rel" data-id="${r.id}">${ico('pen')}Assinar como ${minha.papel.toLowerCase()}</button>` : ''}${minha && sit === 'aguardando' && ASSIN_CFG.recusa && !r.substituidoPor ? `<button class="btn danger" data-act="recusar-rel" data-id="${r.id}">${ico('undo')}Recusar</button>` : ''}${(sit === 'recusado' || completo) && gestorDoc && !r.substituidoPor ? `<button class="btn" data-act="nova-versao" data-id="${r.id}">${ico('file')}${completo ? 'Emitir parecer substituto' : 'Emitir nova versão'}</button>` : ''}<a class="btn" href="#assinatura">${ico('info')}Como funciona</a><button class="btn" data-act="exportar" data-fmt="PDF">${ico('download')}Baixar PDF</button><a class="btn" href="#verificar" data-act="ir-verificar" data-cod="${r.codigo}">${ico('shield')}Verificar</a>`;
  return `${pageHead(`Parecer ${r.id}`, `Gerado por ${esc(USER[r.criadoPor].nome)} em ${fmt(r.criadoEm.split(' ')[0])} a partir do checklist CHK-2026-${r.apl}.${r.substitui ? ` Substitui o ${r.substitui}.` : ''}`, acoes, `<a href="#checklists">Checklists</a> / <a href="#aplicacao-${r.apl}" class="mono">CHK-2026-${r.apl}</a> / <span class="mono">${r.id}</span>`)}
  ${r.substituidoPor ? `<div class="callout crit">${ico('alert')}<p><b>Este parecer foi substituído</b> pelo <a href="#relatorio-${r.substituidoPor}">${r.substituidoPor}</a>. Ele continua guardado, mas não vale mais.</p></div>` : ''}
  ${sit === 'recusado' ? `<div class="callout crit">${ico('undo')}<p><b>${esc(USER[r.sigs.find((s) => s.recusa).u].nome)} recusou a assinatura:</b> “${esc(r.sigs.find((s) => s.recusa).recusa)}”. Ajuste e emita uma nova versão.</p></div>` : ''}
  ${pode ? `<div class="callout warn">${ico('pen')}<p>É a sua vez de assinar (<b>${minha.papel}</b>), até <b>${fmt(prazo)}</b>.</p></div>` : minha && sit === 'aguardando' ? `<div class="callout info">${ico('clock')}<p>Ordem sequencial: aguarde <b>${esc(USER[prox.u].nome)}</b> (${prox.papel}) assinar antes de você.</p></div>` : ''}
  <div class="grid g-main">
    <div class="paper-wrap">${documentoRelatorio(r)}</div>
    <div class="grid" style="align-content:start">
      <section class="card"><div class="card-head"><h2>Assinaturas</h2>${chipApl(sit)}</div><div class="card-body" style="display:flex;flex-direction:column;gap:12px">
        <div><div class="small sec" style="margin-bottom:6px"><b>${feitas}</b> de ${r.sigs.length} assinaturas · ordem ${ASSIN_CFG.ordem}${sit === 'aguardando' ? ` · prazo ${fmt(prazo)}${atrasada ? ' <b style="color:var(--crit)">(vencido)</b>' : ''}` : ''}</div><div class="progress" style="height:8px"><i style="width:${(feitas / r.sigs.length) * 100}%;background:${completo ? 'var(--ok-mark)' : sit === 'recusado' ? 'var(--crit-mark)' : 'var(--warn-mark)'}"></i></div></div>
        <div class="siglist">${r.sigs.map((s, i) => { const vez = !s.em && !s.recusa && prox === s && sit === 'aguardando'; return `<div class="sigrow"><span class="av ${s.em ? 'ok' : 'pend'}">${iniciais(USER[s.u].nome)}</span><div style="min-width:0"><b>${ASSIN_CFG.ordem === 'sequencial' ? `${i + 1}. ` : ''}${esc(USER[s.u].nome)}</b><div class="small muted">${s.papel} · ${esc(USER[s.u].cargo)}</div><div class="small" style="color:${s.em ? 'var(--ok)' : s.recusa ? 'var(--crit)' : 'var(--warn)'}">${s.em ? `Assinou em ${fmt(s.em.split(' ')[0])} às ${s.em.split(' ')[1]}` : s.recusa ? 'Recusou' : vez ? `Vez de assinar · até ${fmt(prazo)}` : 'Aguardando a vez'}</div></div>${!s.em && gere ? `<div class="actions" style="flex-wrap:nowrap">${s.u !== u.id ? `<button class="btn ghost sm" data-act="trocar-resp" data-id="${r.id}" data-i="${i}" aria-label="Substituir ${esc(USER[s.u].nome)}" title="Substituir (férias, afastamento)">${ico('users')}</button><button class="btn ghost sm" data-act="rm-resp" data-id="${r.id}" data-i="${i}" aria-label="Remover ${esc(USER[s.u].nome)}" title="Remover">${ico('x')}</button>` : ''}</div>` : ''}</div>`; }).join('')}</div>
        ${gere ? `<div class="actions"><button class="btn sm" data-act="add-resp" data-id="${r.id}">${ico('plus')}Adicionar responsável</button><button class="btn sm" data-act="lembrar" data-id="${r.id}">${ico('bell')}Lembrar quem é a vez</button></div>` : ''}
        ${completo ? `<div class="callout ok">${ico('checkc')}<p>Todas as assinaturas foram registradas. O PDF final e o hash estão gerados. Pareceres assinados não podem ser excluídos: uma correção gera um parecer substituto.</p></div>` : sit === 'aguardando' ? '<p class="small muted">Para testar, troque a Visão no alto para o responsável da vez e assine.</p>' : ''}
      </div></section>
      <section class="card"><div class="card-head"><h2>Dados do documento</h2></div><div class="card-body"><dl class="dl">
        <div style="grid-column:1/-1"><dt>Código de verificação</dt><dd class="code-big">${r.codigo}</dd></div>
        <div><dt>Gerado em</dt><dd>${fmt(r.criadoEm.split(' ')[0])} ${r.criadoEm.split(' ')[1]}</dd></div><div><dt>Gerado por</dt><dd>${esc(USER[r.criadoPor].nome)}</dd></div>
        ${r.substitui ? `<div style="grid-column:1/-1"><dt>Substitui</dt><dd><a class="mono" href="#relatorio-${r.substitui}">${r.substitui}</a> · ${esc(r.motivoSubst || '')}</dd></div>` : ''}
        <div style="grid-column:1/-1"><dt>Hash SHA-256</dt><dd class="mono small">${r.hash ? r.hash : 'Gerado após a última assinatura'}</dd></div>
      </dl></div></section>
    </div>
  </div>`;
}
function desenharQRs() { document.querySelectorAll('canvas.pqr').forEach((c) => desenharQR(c, c.dataset.hash)); }

/* ---------- Geração do relatório e assinaturas ---------- */
function linhaResp(uid, papel) {
  return `<div class="resp-row"><select class="rr-user" aria-label="Responsável">${USERS.map((x) => `<option value="${x.id}" ${x.id === uid ? 'selected' : ''}>${esc(x.nome)} — ${esc(x.cargo)}</option>`).join('')}</select><select class="rr-papel" aria-label="Papel na assinatura">${PAPEIS_ASSINATURA.map((p) => `<option ${p === papel ? 'selected' : ''}>${p}</option>`).join('')}</select><button type="button" class="btn ghost sm" data-act="rr-del" aria-label="Remover responsável">${ico('x')}</button></div>`;
}
function novoCodigo() { const alfa = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const b = () => Array.from({ length: 4 }, () => alfa[Math.floor(Math.random() * alfa.length)]).join(''); return `SEDES-${b()}-${b()}-${b()}`; }
const agoraTxt = () => { const d = new Date(); return `${iso(HOJE)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
function trilhar(tabela, reg, acao, resumo, antes, depois) { TRILHA.unshift({ em: `${agoraTxt()}:00`, user: eu().email.split('@')[0], tabela, reg, acao, resumo, antes, depois }); }
function gerarRelatorio(a) {
  const c = contagem(a);
  const sug = c.nao_conforme ? `Resultado: ${plural(c.nao_conforme, 'não conformidade', 'não conformidades')}${c.com_ressalva ? ` e ${plural(c.com_ressalva, 'ressalva', 'ressalvas')}` : ''}. Recomenda-se à ${a.area} sanear os itens apontados antes da celebração.` : 'O processo atende aos requisitos verificados.';
  modal({
    title: 'Gerar parecer do checklist', sub: `CHK-2026-${a.n} · ${esc(a.objeto)}`, ok: 'Gerar parecer', wide: true,
    body: `<div class="note small"><b>Resultado:</b> conforme ${c.conforme} · não conforme ${c.nao_conforme} · com ressalva ${c.com_ressalva} · não se aplica ${c.nao_se_aplica}. ${c.nao_conforme ? `As não conformidades viram pendências para a ${a.area}.` : ''}</div>
      <label class="field"><span>Conclusão do parecer</span><textarea id="gr-conc">${esc(sug)}</textarea></label>
      <div class="field"><span>Responsáveis pela assinatura</span><div id="gr-resps" class="resp-list">${linhaResp(eu().id, 'Elaborou')}${linhaResp('u2' === eu().id ? 'u4' : 'u2', 'Revisou')}</div>
        <button type="button" class="btn sm" data-act="rr-add" style="align-self:flex-start;margin-top:6px">${ico('plus')}Adicionar responsável</button>
        <span class="help">Cada responsável assina com a própria senha. O parecer só fica completo quando todos assinarem.</span></div>
      <label class="field" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="gr-agora" checked style="height:auto"><span>Assinar agora como ${esc(eu().nome)} (se eu estiver na lista)</span></label>`,
    onOk: (f) => {
      const rows = [...f.querySelectorAll('.resp-row')].map((rw) => ({ u: rw.querySelector('.rr-user').value, papel: rw.querySelector('.rr-papel').value, em: null }));
      if (!rows.length) { toast('Inclua pelo menos um responsável.', 'alert'); return false; }
      if (new Set(rows.map((x) => x.u)).size !== rows.length) { toast('A mesma pessoa aparece duas vezes na lista.', 'alert'); return false; }
      const id = `REL-2026-${a.n}`;
      const r = { id, apl: a.n, criadoEm: agoraTxt(), criadoPor: eu().id, codigo: novoCodigo(), hash: null, conclusao: f.querySelector('#gr-conc').value.trim() || sug, sigs: rows };
      RELATORIOS.unshift(r);
      const resp = respostasAplicacao(a);
      CK_ITENS.filter((q) => resp[q.n][0] === 'nao_conforme').forEach((q) => { const iid = `CHK${a.n}-${String(q.n).padStart(2, '0')}`; if (ITEM[iid]) return; const it = { id: iid, ref: `CHK${a.n}`, seq: q.n, area: a.area, status: 'distribuida', prazoOrig: addDias(iso(HOJE), 15), prazo: addDias(iso(HOJE), 15), grav: 3, restrito: false, titulo: `Não conforme — ${q.q.replace(/\?$/, '')}`, resumo: `Checklist CHK-2026-${a.n}, item ${q.n}: ${resp[q.n][1]}`, obs: '', devol: 0, origem: 'checklist', numero: `CHK-2026-${a.n}/${String(q.n).padStart(2, '0')}`, receb: iso(HOJE), extra: [] }; ITENS.push(it); ITEM[iid] = it; });
      rows.filter((s) => s.u !== eu().id).forEach((s) => NOTIFS.unshift({ id: Date.now() + Math.random(), user: s.u, para: [], tipo: 'assinatura', quando: agoraTxt(), txt: `Você foi indicado para assinar o parecer ${id} (${s.papel}).`, rel: id, lida: false }));
      trilhar('relatorios', id, 'INSERT', `Gerou o parecer do checklist CHK-2026-${a.n}`, null, { responsaveis: rows.map((s) => USER[s.u].nome).join(', '), codigo: r.codigo });
      const agora = f.querySelector('#gr-agora').checked && rows.some((s) => s.u === eu().id);
      location.hash = `relatorio-${id}`;
      if (agora) setTimeout(() => assinarRelatorio(r), 60);
      else toast(`Parecer ${id} gerado. Os responsáveis foram avisados.`, 'file');
    },
  });
}
function assinarRelatorio(r) {
  const s = r.sigs.find((x) => x.u === eu().id && !x.em);
  if (!s || !podeAssinar(r)) return;
  modal({
    title: 'Assinar parecer', sub: `${r.id}. Assinatura eletrônica simples (Lei 14.063/2020): digite sua senha novamente para confirmar.`, ok: 'Assinar',
    body: `<div class="note small">Signatário: <b>${esc(eu().nome)}</b> · ${esc(eu().cargo)}<br>Papel: <b>${s.papel}</b> · login <span class="mono">${eu().email}</span><br>Data, hora e IP serão registrados.</div>
      <label class="field"><span>Senha</span><input id="as-senha" type="password" autocomplete="current-password" required></label>`,
    onOk: async (f) => {
      if (!f.querySelector('#as-senha').value) return erroCampo(f, '#as-senha', 'Digite sua senha para assinar.');
      s.em = agoraTxt();
      const fim = sigsFeitas(r) === r.sigs.length;
      if (fim) {
        try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${r.id}|${r.codigo}|${r.sigs.map((x) => x.u + x.em).join(',')}`)); r.hash = [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { r.hash = hashFake(r.codigo + r.id); }
      }
      trilhar('relatorios', r.id, 'SIGN', 'Assinou eletronicamente o parecer do checklist', null, { papel_assinatura: s.papel, assinaturas: `${sigsFeitas(r)} de ${r.sigs.length}` });
      render();
      toast(fim ? 'Assinatura registrada. Parecer completo: PDF final e hash gerados.' : `Assinatura registrada. Faltam ${r.sigs.length - sigsFeitas(r)}.`, 'pen');
    },
  });
}

function viewRelatorios() {
  const tipos = [['pendencias', 'Pendências por área', 'Abertas, vencidas e a vencer'], ['orgao', 'Demandas por órgão', 'Recebidas, em andamento e encerradas'], ['vencidos', 'Prazos vencidos', 'Itens com atraso e escalonamentos'], ['devolucoes', 'Devoluções por área', 'Qualidade das respostas'], ['reincidencia', 'Reincidência', 'Temas repetidos por órgão'], ['historico', 'Histórico de item', 'Linha do tempo completa para anexar ao SEI']];
  const t = state.relTipo;
  const vis = itensVisiveis();
  let prev = '';
  if (t === 'orgao') {
    prev = `<table class="t"><thead><tr><th>Órgão</th><th class="r">Demandas</th><th class="r">Em andamento</th><th class="r">Encerradas</th><th class="r">Itens vencidos</th></tr></thead><tbody>${ORGAOS.map((o) => { const ds = DEMANDAS.filter((d) => d.org === o && podeVerDemanda(d)); return `<tr><td>${orgTag(o)}</td><td class="r num">${ds.length}</td><td class="r num">${ds.filter((d) => statusDemanda(d) !== 'encerrada').length}</td><td class="r num">${ds.filter((d) => statusDemanda(d) === 'encerrada').length}</td><td class="r num">${vis.filter((i) => i.origem === 'demanda_externa' && DEM[i.ref].org === o && situacao(i).cls === 'vencido').length}</td></tr>`; }).join('')}</tbody></table>`;
  } else if (t === 'vencidos') {
    prev = tabelaItens(vis.filter((i) => situacao(i).cls === 'vencido'));
  } else if (t === 'devolucoes') {
    const as = [...new Set(vis.filter((i) => i.devol).map((i) => i.area))];
    prev = `<table class="t"><thead><tr><th>Área</th><th class="r">Itens respondidos</th><th class="r">Devoluções</th><th class="r">Taxa</th></tr></thead><tbody>${as.map((a) => { const its = vis.filter((i) => i.area === a); const r = its.filter((i) => stIdx(i.status) >= 4 || i.devol || isFinal(i)).length; const dv = its.reduce((x, i) => x + i.devol, 0); return `<tr><td class="mono"><b>${a}</b></td><td class="r num">${r}</td><td class="r num">${dv}</td><td class="r num">${r ? Math.round((dv / r) * 100) : 0}%</td></tr>`; }).join('')}</tbody></table>`;
  } else if (t === 'reincidencia') {
    prev = `<table class="t"><thead><tr><th>Demanda</th><th>Órgão</th><th>Tema</th><th>Ocorrências anteriores (24 meses)</th></tr></thead><tbody>${DEMANDAS.filter((d) => d.reinc && podeVerDemanda(d)).map((d) => `<tr><td class="title-cell"><b>${esc(d.assunto)}</b><small class="mono">DEM-2026-${d.n}</small></td><td>${orgTag(d.org)}</td><td>${esc(d.tema)}</td><td class="mono small">${d.reinc}</td></tr>`).join('')}</tbody></table>`;
  } else if (t === 'historico') {
    prev = `<div class="card-body"><p class="sec">Escolha um item na lista de pendências e use <b>Exportar histórico</b>. O PDF sai com cabeçalho institucional, linha do tempo, evidências com hash e código de verificação.</p></div>`;
  } else {
    const as = [...new Set(vis.filter((i) => !isFinal(i)).map((i) => i.area))].sort();
    prev = `<table class="t"><thead><tr><th>Área</th><th class="r">Abertas</th><th class="r">Vencidas</th><th class="r">A vencer (5 dias)</th><th class="r">Com a ASSCOIN</th></tr></thead><tbody>${as.map((a) => { const its = vis.filter((i) => i.area === a && !isFinal(i)); const c = (k) => its.filter((i) => situacao(i).cls === k).length; return `<tr><td class="mono"><b>${a}</b></td><td class="r num">${its.length}</td><td class="r num" ${c('vencido') ? 'style="color:var(--crit);font-weight:700"' : ''}>${c('vencido')}</td><td class="r num">${c('avencer')}</td><td class="r num">${c('encerrado')}</td></tr>`; }).join('')}</tbody></table>`;
  }
  const atual = tipos.find((x) => x[0] === t);
  return `${pageHead('Relatórios gerenciais', 'Relatórios gerenciais com filtros por período, área, origem, órgão, gravidade, status e responsável. Saída em PDF com identidade do Governo do RJ ou em Excel.')}
  <div class="grid" style="grid-template-columns:minmax(0,280px) minmax(0,1fr)" id="rel-grid">
    <section class="card"><div class="card-head"><h2>Modelos</h2></div><div style="display:flex;flex-direction:column;padding:6px">${tipos.map(([k, n, d]) => `<button class="btn ghost" style="height:auto;padding:10px 12px;justify-content:flex-start;text-align:left;white-space:normal;${k === t ? 'background:var(--brand-soft);color:var(--brand)' : ''}" data-act="rel-tipo" data-tab="${k}"><span><b style="display:block">${n}</b><span class="small muted">${d}</span></span></button>`).join('')}</div></section>
    <section class="card" style="min-width:0"><div class="card-head"><div><h2>${atual[1]}</h2><span class="hint">Pré-visualização · referência 01/12/2026</span></div><div class="actions"><button class="btn" data-act="exportar" data-fmt="PDF">${ico('file')}Gerar PDF</button><button class="btn" data-act="exportar" data-fmt="Excel">${ico('download')}Excel</button></div></div>
      <div class="card-body"><div class="filters">
        <label class="field"><span>De</span><input type="date" id="r-de" value="2026-01-01"></label>
        <label class="field"><span>Até</span><input type="date" id="r-ate" value="2026-11-13"></label>
        <label class="field"><span>Órgão</span><select id="r-org"><option>Todos</option>${ORGAOS.map((o) => `<option>${o}</option>`).join('')}</select></label>
        <label class="field"><span>Status</span><select id="r-st"><option>Todos</option>${STATUS.map((s) => `<option>${s.nome}</option>`).join('')}</select></label>
        <label class="field"><span>Responsável</span><select id="r-resp"><option>Todos</option>${Object.entries(PONTO_FOCAL).map(([a, n]) => `<option>${n} (${a})</option>`).join('')}</select></label>
      </div></div>
      <div class="table-wrap">${prev}</div></section>
  </div>`;
}

function minhasNotifs() { const u = eu(); return NOTIFS.filter((n) => (n.user ? n.user === u.id : n.para.includes(u.papel))).filter((n) => !n.item || (ITEM[n.item] && podeVerItem(ITEM[n.item]))); }
function viewNotificacoes() {
  const ns = minhasNotifs();
  const icone = { atraso: ['alert', 'c-crit'], escalonamento: ['up', 'c-crit'], d2: ['clock', 'c-warn'], vencimento: ['calendar', 'c-warn'], resposta: ['msg', 'c-info'], ciencia: ['stamp', 'c-violet'], prorrogacao: ['clock', 'c-info'], distribuicao: ['send', 'c-info'], sistema: ['gear', 'c-neutral'], assinatura: ['pen', 'c-warn'] };
  return `${pageHead('Notificações', 'O sino é pessoal: só o que é com você. Enquanto o e-mail não está ligado, a ASSCOIN despacha um resumo diário por área no SEI.', `${['ascoin', 'admin'].includes(eu().papel) ? `<button class="btn" data-act="resumo-sei">${ico('file')}Resumo do dia para o SEI</button>` : ''}<button class="btn" data-act="ler-todas">${ico('check')}Marcar todas como lidas</button>`)}
  <section class="card">${ns.length ? ns.map((n) => { const [i, c] = icone[n.tipo]; const link = n.item ? `#item-${n.item}` : n.dem ? `#demanda-${n.dem}` : n.rel ? `#relatorio-${n.rel}` : n.apl ? `#aplicacao-${n.apl}` : ''; return `<div class="notif ${n.lida ? '' : 'unread'}"><div class="ev" style="padding:0"><div class="dotc ${c}">${ico(i)}</div></div><div style="min-width:0"><div style="font-weight:${n.lida ? 500 : 650}">${esc(n.txt)}</div><div class="small muted">${n.quando.split(' ')[0].split('-').reverse().join('/')} às ${n.quando.split(' ')[1]}</div></div>${link ? `<a class="btn sm" href="${link}">Abrir</a>` : ''}</div>`; }).join('') : '<div class="empty">Nenhuma notificação.</div>'}</section>
  <div class="callout info">${ico('info')}<p>Regras de alerta: na distribuição (com ciência do recebimento), em D-5, D-2, no vencimento e em atraso. Em atraso, o superior hierárquico da área e a CHEGAB recebem o escalonamento.</p></div>`;
}

function viewLixeira() {
  return `${pageHead('Lixeira', 'Registros excluídos pela interface. Pareceres assinados não podem ser excluídos. Nada é apagado fisicamente: o registro e a trilha ficam para sempre. Após 30 dias corridos, a rotina noturna remove apenas os arquivos do Storage.')}
  <section class="card"><div class="table-wrap"><table class="t"><thead><tr><th>Registro</th><th>Excluído por</th><th>Justificativa</th><th>Restaurável até</th><th></th></tr></thead><tbody>
  ${LIXEIRA.map((l) => { const ate = addDias(l.em.split(' ')[0], 30); const n = diasAte(ate); return `<tr><td class="title-cell"><b>${esc(l.ref)}</b><small>${l.tipo} · <span class="mono">${l.id}</span></small></td><td>${esc(l.por)}<div class="small muted"><span class="mono">${l.login}</span> · ${fmt(l.em.split(' ')[0])} ${l.em.split(' ')[1]}</div></td><td class="small" style="max-width:300px">${esc(l.motivo)}</td><td><span class="prazo ${n <= 5 ? 'avencer' : 'noprazo'}"><b>${fmt(ate)}</b><span>${plural(n, 'dia', 'dias')}</span></span></td><td><button class="btn sm" data-act="restaurar" data-id="${l.id}">${ico('undo')}Restaurar</button></td></tr>`; }).join('') || '<tr><td colspan="5"><div class="empty">A lixeira está vazia.</div></td></tr>'}
  </tbody></table></div></section>`;
}

/* ---------- Trilha de auditoria em linguagem simples ---------- */
const CAMPOS = { status: 'Status', data_resposta: 'Data da resposta', deleted_at: 'Excluído em', delete_reason: 'Motivo', devolucoes: 'Devoluções', novo_prazo: 'Novo prazo', dias: 'Dias pedidos', item: 'Item', orgao: 'Órgão', prazo: 'Prazo', processo_sei: 'Processo SEI', papel: 'Perfil', area: 'Área', deve_trocar_senha: 'Trocar senha no 1º acesso', papel_assinatura: 'Assinou como', assinaturas: 'Assinaturas', responsaveis: 'Responsáveis', codigo: 'Código', comentario: 'Registro', modo_manutencao: 'Modo manutenção', analista: 'Analista', alcance: 'Alcance', motivo: 'Motivo', substitui: 'Substitui', prazo_assinatura: 'Prazo para assinar', ordem_assinatura: 'Ordem das assinaturas', inicio: 'Início', perfil_base: 'Perfil-base', permissoes: 'Permissões', tipo: 'Tipo', objeto: 'Objeto', modelo: 'Modelo', momento: 'Momento', responsavel: 'Responsável', prazo_analise: 'Prazo da análise', ativo: 'Ativa' };
const TABELAS = { itens_acompanhamento: 'Item de acompanhamento', prorrogacoes: 'Prorrogação', demandas: 'Demanda', evidencias: 'Evidência', perfis: 'Usuário', relatorios: 'Parecer de checklist', lixeira: 'Lixeira', parametros: 'Parâmetros', perfis_acesso: 'Perfil de acesso', processos: 'Processo', checklist_aplicacoes: 'Checklist', regras_abertura: 'Regra de abertura' };
const ACOES_TR = { INSERT: ['Inclusão', 'c-ok', 'plus'], UPDATE: ['Alteração', 'c-info', 'pen'], SOFT_DELETE: ['Exclusão', 'c-crit', 'trash'], RESTORE: ['Restauração', 'c-info', 'undo'], SIGN: ['Assinatura', 'c-violet', 'stamp'] };
const STATUS_PR = { pendente: 'Pendente', aprovada: 'Aprovada', negada: 'Negada' };
function valorTr(k, v) {
  if (v === null || v === undefined || v === '') return '<span class="tv-nulo">vazio</span>';
  if (typeof v === 'boolean') return v ? 'Sim' : 'Não';
  if (k === 'status') return esc(ST[v]?.nome || STATUS_PR[v] || v);
  if (k === 'papel') return esc(PAPEIS[v] || v);
  if (k === 'dias') return `${v} dias`;
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) return fmt(v);
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(v)) return `${fmt(v.slice(0, 10))} às ${v.slice(11, 16)}`;
  return esc(v);
}
const LOGIN_NOME = () => Object.fromEntries([...USERS.map((x) => [x.email.split('@')[0], x.nome]), ['pgomes', 'Patrícia Gomes']]);
function alteracaoTr(t) {
  let linhas = '';
  if (t.antes) {
    const chaves = [...new Set([...Object.keys(t.antes), ...Object.keys(t.depois || {})])];
    linhas = chaves.map((k) => `<div class="tv"><span class="tk">${CAMPOS[k] || k}</span><span class="told">${valorTr(k, t.antes[k])}</span><span class="tarrow" aria-label="passou para">→</span><span class="tnew">${valorTr(k, t.depois?.[k])}</span></div>`).join('');
  } else if (t.depois) {
    linhas = Object.entries(t.depois).map(([k, v]) => `<div class="tv"><span class="tk">${CAMPOS[k] || k}</span><span class="tnew">${valorTr(k, v)}</span></div>`).join('');
  }
  return `<div class="tresumo">${esc(t.resumo || 'Registro alterado')}</div><div class="tvs">${linhas}</div>`;
}
function viewTrilha() {
  const u = eu();
  const tf = state.trFiltro;
  const nomes = LOGIN_NOME();
  let linhas = TRILHA.filter((t) => u.papel !== 'auditoria' || t.tabela.startsWith('trabalhos'));
  if (tf.acao) linhas = linhas.filter((t) => t.acao === tf.acao);
  if (tf.user) linhas = linhas.filter((t) => t.user === tf.user);
  if (tf.tab) linhas = linhas.filter((t) => t.tabela === tf.tab);
  const usuarios = [...new Set(TRILHA.map((t) => t.user))];
  return `${pageHead('Trilha de auditoria', 'Quem fez o quê, quando e o que mudou. Os registros são gravados automaticamente pelo banco e não podem ser alterados nem apagados por nenhum perfil.', `<button class="btn" data-act="exportar" data-fmt="Excel">${ico('download')}Exportar</button>`)}
  ${u.papel === 'auditoria' ? `<div class="callout info">${ico('lock')}<p>O perfil Auditoria vê apenas a trilha das tabelas de auditoria (Fase 2). A ASSCOIN não vê a trilha dos trabalhos restritos.</p></div>` : ''}
  <section class="card"><div class="card-body"><div class="filters">
    <label class="field" style="flex:1 1 220px"><span>Buscar</span><input id="tr-q" data-tr-q type="search" placeholder="Registro, pessoa ou descrição"></label>
    <label class="field"><span>Ação</span><select id="tr-acao" data-tr="acao"><option value="">Todas</option>${Object.entries(ACOES_TR).map(([k, [n]]) => `<option value="${k}" ${tf.acao === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="field"><span>Pessoa</span><select id="tr-user" data-tr="user"><option value="">Todas</option>${usuarios.map((l) => `<option value="${l}" ${tf.user === l ? 'selected' : ''}>${esc(nomes[l] || l)}</option>`).join('')}</select></label>
    <label class="field"><span>Tipo de registro</span><select id="tr-tab" data-tr="tab"><option value="">Todos</option>${Object.entries(TABELAS).map(([k, n]) => `<option value="${k}" ${tf.tab === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
  </div></div>
  <div class="table-wrap"><table class="t trilha" id="tr-tab-el"><thead><tr><th>Quando</th><th>Quem</th><th>Registro</th><th>Ação</th><th>Alteração</th></tr></thead><tbody>
  ${linhas.map((t) => { const [n, cls, ic] = ACOES_TR[t.acao]; const nome = nomes[t.user] || t.user; return `<tr data-txt="${esc(`${t.reg} ${nome} ${t.resumo} ${TABELAS[t.tabela] || ''}`.toLowerCase())}">
    <td class="num"><b>${fmt(t.em.slice(0, 10))}</b><div class="small muted">${t.em.slice(11, 16)}</div></td>
    <td><div style="display:flex;gap:8px;align-items:center"><span class="av sm">${iniciais(nome)}</span><div><b>${esc(nome)}</b><div class="small muted mono">${t.user}</div></div></div></td>
    <td><div class="small muted">${TABELAS[t.tabela] || t.tabela}</div><b class="mono small">${esc(t.reg)}</b></td>
    <td><span class="chip plain ${cls}">${ico(ic)}${n}</span></td>
    <td style="min-width:300px">${alteracaoTr(t)}</td></tr>`; }).join('') || '<tr><td colspan="5"><div class="empty">Nenhum evento com esses filtros.</div></td></tr>'}
  </tbody></table></div></section>`;
}

function arvore(pai) {
  const filhos = AREAS.filter((a) => a.pai === pai);
  if (!filhos.length) return '';
  return `<ul>${filhos.map((a) => `<li><span class="node"><span class="sig">${a.sigla}</span>${esc(a.nome)} <span class="tp">${a.tipo}</span></span>${arvore(a.sigla)}</li>`).join('')}</ul>`;
}
/* =========================================================================
   DETALHAMENTO AO CLICAR NOS GRÁFICOS
   ========================================================================= */
const catRespG = (i) => (i.status === 'em_monitoramento' ? 'mon' : stIdx(i.status) >= 7 || isFinal(i) ? 'ok' : ['respondida_area', 'em_analise_ascoin'].includes(i.status) ? 'asc' : situacao(i).cls === 'vencido' ? 'venc' : i.status === 'devolvida' ? 'dev' : 'pend');
const baldeG = (it) => { const n = diasAte(it.prazo); return n < 0 ? 'late' : n > 6 ? 'after' : `d${n}`; };
const dr = (o) => `data-drill="${esc(JSON.stringify(o))}"`;
function resumoItens(l) {
  const c = (k) => l.filter((i) => situacao(i).cls === k).length;
  const areas = [...new Set(l.map((i) => i.area))];
  return `<div class="wchips">${c('vencido') ? `<span class="chip c-crit">${c('vencido')} vencidos</span>` : ''}${c('avencer') ? `<span class="chip c-warn">${c('avencer')} a vencer</span>` : ''}${c('noprazo') ? `<span class="chip c-ok">${c('noprazo')} no prazo</span>` : ''}${areas.length ? `<span class="wchip">Áreas: ${areas.join(', ')}</span>` : ''}</div>`;
}
function abrirDrill(sp) {
  if (sp.ck) return drillCk(sp);
  if (sp.demOrg) {
    const ds = DEMANDAS.filter((d) => d.org === sp.demOrg && podeVerDemanda(d));
    return modal({ title: sp.t, sub: `${plural(ds.length, 'demanda registrada', 'demandas registradas')} no sistema. O gráfico usa a série histórica ilustrativa.`, ok: '', wide: true, body: `<div class="table-wrap"><table class="t"><thead><tr><th>Demanda</th><th>Recebida</th><th>Situação</th></tr></thead><tbody>${ds.map((d) => `<tr class="link" data-go="demanda-${d.n}" tabindex="0"><td class="title-cell"><b>${esc(d.assunto)}</b><small class="mono">DEM-2026-${d.n}</small></td><td class="num">${fmt(d.receb)}</td><td>${chipStatus(statusDemanda(d))}</td></tr>`).join('') || '<tr><td colspan="3"><div class="empty">Nenhuma demanda.</div></td></tr>'}</tbody></table></div>` });
  }
  let l = filtrarPainel(itensVisiveis());
  if (sp.cat !== 'ok') l = l.filter((i) => !isFinal(i));
  if (sp.area) l = l.filter((i) => i.area === sp.area);
  if (sp.org) l = l.filter((i) => orgaoDe(i) === sp.org);
  if (sp.ref) l = l.filter((i) => i.ref === sp.ref);
  if (sp.sit === 'demais') l = l.filter((i) => !['vencido', 'avencer'].includes(situacao(i).cls));
  else if (sp.sit) l = l.filter((i) => situacao(i).cls === sp.sit);
  if (sp.grav) l = l.filter((i) => i.grav === sp.grav);
  if (sp.status) l = l.filter((i) => i.status === sp.status);
  if (sp.cat) l = l.filter((i) => catRespG(i) === sp.cat);
  if (sp.b) l = l.filter((i) => COM_AREA.has(i.status) && baldeG(i) === sp.b);
  l.sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999'));
  modal({ title: sp.t, sub: `${plural(l.length, 'item', 'itens')} · com os filtros do painel aplicados. Clique em uma linha para abrir.`, ok: '', wide: true, body: `${resumoItens(l)}${tabelaItens(l, { vazio: 'Nenhum item neste recorte.' })}<div class="actions"><a class="btn sm" href="#pendencias">${ico('list')}Abrir em Pendências</a></div>` });
}
function drillCk(sp) {
  const NOME = { conforme: 'Conforme', nao_conforme: 'Não conforme', com_ressalva: 'Com ressalva', nao_se_aplica: 'Não se aplica', pendente: 'Não avaliado' };
  let linhas = [];
  APLICACOES.forEach((a) => {
    const r = respostasAplicacao(a);
    if (sp.ck === 'pendente') { const f = CK_ITENS.length - Object.keys(r).length; if (f) linhas.push(`<tr class="link" data-go="aplicacao-${a.n}" tabindex="0"><td class="title-cell"><b>${esc(a.objeto)}</b><small class="mono">CHK-2026-${a.n}</small></td><td colspan="2">${plural(f, 'item sem resposta', 'itens sem resposta')}</td></tr>`); return; }
    CK_ITENS.filter((q) => r[q.n] && r[q.n][0] === sp.ck).forEach((q) => linhas.push(`<tr class="link" data-go="aplicacao-${a.n}" tabindex="0"><td class="title-cell"><b>${esc(a.objeto)}</b><small class="mono">CHK-2026-${a.n} · item ${q.n}</small></td><td class="small">${esc(q.q)}</td><td class="small sec">${esc(r[q.n][1] || '—')}</td></tr>`));
  });
  modal({ title: `Itens “${NOME[sp.ck]}” nos checklists`, sub: `${linhas.length} ${sp.ck === 'pendente' ? 'checklists com itens pendentes' : 'respostas'}. Clique para abrir o checklist.`, ok: '', wide: true, body: `<div class="table-wrap"><table class="t"><thead><tr><th>Checklist</th><th>${sp.ck === 'pendente' ? 'Pendência' : 'Pergunta'}</th>${sp.ck === 'pendente' ? '' : '<th>Justificativa</th>'}</tr></thead><tbody>${linhas.join('') || '<tr><td colspan="3"><div class="empty">Nenhum registro.</div></td></tr>'}</tbody></table></div>` });
}

/* =========================================================================
   CATÁLOGO DE WIDGETS
   ========================================================================= */
const CATALOGO = [
  { k: 'assin', nome: 'Assinaturas pendentes', desc: 'Pareceres aguardando assinatura e quem ainda falta assinar.', vis: 'Lista', fonte: 'Pareceres de checklist', ok: true },
  { k: 'prazos-org', nome: 'Próximos prazos dos órgãos', desc: 'Os prazos finais do TCE-RJ, CGE-RJ e demais órgãos, em contagem regressiva.', vis: 'Blocos de contagem', fonte: 'Processos monitorados', ok: true },
  { k: 'top-atraso', nome: 'Maiores atrasos', desc: 'Os 5 itens com mais dias de atraso, com área e órgão.', vis: 'Ranking', fonte: 'Itens de acompanhamento', ok: true },
  { k: 'carga', nome: 'Carga por ponto focal', desc: 'Quantos itens abertos cada ponto focal tem, separando vencidos.', vis: 'Barras', fonte: 'Itens e perfis', ok: true },
  { k: 'prorrog', nome: 'Prorrogações', desc: 'Pedidos por situação: pendentes, aprovados e negados.', vis: 'Barras', fonte: 'Prorrogações', ok: true },
  { k: 'agenda7', nome: 'Agenda dos próximos 7 dias', desc: 'Prazos, análises de checklist, assinaturas e escalonamentos da semana.', vis: 'Lista por dia', fonte: 'Agenda', ok: true },
  { k: 'tmr-area', nome: 'Tempo de resposta por área', desc: 'Média de dias entre a distribuição e a resposta, mês a mês.', vis: 'Linhas', fonte: 'Interações', ok: false },
  { k: 'sla', nome: 'Tempo de análise da ASSCOIN', desc: 'Dias entre a resposta da área e o aceite ou a devolução.', vis: 'Número + tendência', fonte: 'Interações', ok: false },
  { k: 'reinc-tema', nome: 'Reincidência por tema', desc: 'Temas que voltam nas demandas dos órgãos de controle nos últimos 24 meses.', vis: 'Barras', fonte: 'Demandas e histórico', ok: true },
  { k: 'assin-mes', nome: 'Documentos assinados no mês', desc: 'Pareceres concluídos e tempo médio até a última assinatura.', vis: 'Número + barras', fonte: 'Assinaturas', ok: false },
  { k: 'riscos', nome: 'Mapa de riscos', desc: 'Probabilidade × impacto dos riscos residuais.', vis: 'Mapa de calor', fonte: 'Riscos (Fase 2)', ok: false },
  { k: 'plano', nome: 'Execução do plano anual de auditoria', desc: 'Trabalhos previstos, em andamento e concluídos.', vis: 'Progresso', fonte: 'Auditoria (Fase 2)', ok: false },
];
function widgetExtra(k, pos = 0, tot = 1) {
  const vis = itensVisiveis(); const ab = vis.filter((i) => !isFinal(i));
  const o = { cls: '', rem: k, pos, tot };
  if (k === 'assin') {
    const rs = RELATORIOS.filter((r) => situacaoRel(r) === 'aguardando' && !r.substituidoPor);
    return widget('Assinaturas pendentes', rs.length ? `<div class="flowlist">${rs.map((r) => `<a class="inner" href="#relatorio-${r.id}" style="text-decoration:none;color:inherit"><div style="display:flex;justify-content:space-between;gap:8px"><b class="mono">${r.id}</b><span class="chip c-warn">${sigsFeitas(r)} de ${r.sigs.length}</span></div><div class="small muted">Vez de: ${USER[proximaSig(r).u].nome} (${proximaSig(r).papel}) · até ${fmt(prazoSig(r))}</div></a>`).join('')}</div>` : '<div class="empty">Nenhuma assinatura pendente.</div>', { ...o, link: 'checklists' });
  }
  if (k === 'prazos-org') {
    const ds = DEMANDAS.filter((d) => podeVerDemanda(d) && statusDemanda(d) !== 'encerrada' && diasAte(d.prazo) >= -5).sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999')).slice(0, 4);
    return widget('Próximos prazos dos órgãos', `<div class="tiles" style="grid-template-columns:repeat(2,minmax(0,1fr))">${ds.map((d) => { const n = diasAte(d.prazo); return `<a class="tile ${n < 0 ? 'crit' : n <= 5 ? 'warn' : ''}" href="#demanda-${d.n}"><span class="big">${fmtCurta(d.prazo)}</span><span class="cap">${d.org} · DEM-${d.n}<br>${n < 0 ? `${-n} dias atrás` : n === 0 ? 'hoje' : `em ${n} dias`}</span></a>`; }).join('')}</div>`, { ...o, link: 'demandas' });
  }
  if (k === 'top-atraso') {
    const v = ab.filter((i) => situacao(i).cls === 'vencido').sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999')).slice(0, 5);
    return widget('Maiores atrasos', v.length ? `<div class="flowlist">${v.map((i, n) => `<a class="flowrow" href="#${linkItem(i)}" style="grid-template-columns:22px minmax(0,1fr) auto;text-decoration:none;color:inherit"><span class="n" style="text-align:left">${n + 1}º</span><span class="nm"><b class="mono">${i.area}</b> · ${esc(i.titulo)}</span><span class="chip c-crit">${-diasAte(i.prazo)} d</span></a>`).join('')}</div>` : '<div class="empty">Nenhum item em atraso.</div>', { ...o, link: 'pendencias' });
  }
  if (k === 'carga') {
    const pfs = Object.entries(PONTO_FOCAL).map(([a, n]) => ({ a, n, t: ab.filter((i) => i.area === a && COM_AREA.has(i.status)).length, v: ab.filter((i) => i.area === a && situacao(i).cls === 'vencido').length })).filter((x) => x.t).sort((x, y) => y.t - x.t);
    const mx = Math.max(1, ...pfs.map((x) => x.t));
    return widget('Carga por ponto focal', `<div class="xbars">${pfs.map((x) => `<div class="xbar" style="grid-template-columns:minmax(0,130px) minmax(0,1fr)" ${dr({ t: `Itens com ${x.n} (${x.a})`, area: x.a })} tabindex="0" role="button"><span class="nm" style="font-family:var(--font-text)" title="${x.a}">${esc(x.n)}</span><span class="tr"><span class="sbar" style="height:15px;width:${Math.max(4, (x.t / mx) * 80)}%;background:transparent">${x.v ? `<i style="flex:${x.v};background:var(--crit-mark)"></i>` : ''}${x.t - x.v ? `<i style="flex:${x.t - x.v};background:var(--s1)"></i>` : ''}</span><span class="v">${x.t}</span></span></div>`).join('')}</div><div class="legend-dots"><span><i style="background:var(--crit-mark)"></i>Vencidos</span><span><i style="background:var(--s1)"></i>Demais com a área</span></div>`, o);
  }
  if (k === 'prorrog') {
    const st = [['pendente', 'Pendentes', 'var(--warn-mark)'], ['aprovada', 'Aprovadas', 'var(--ok-mark)'], ['negada', 'Negadas', 'var(--crit-mark)']];
    const mx = Math.max(1, ...st.map(([s]) => PRORROGACOES.filter((p) => p.status === s).length));
    return widget('Prorrogações', `<div class="flowlist">${st.map(([s, n, c]) => { const q = PRORROGACOES.filter((p) => p.status === s).length; return `<div class="flowrow"><span class="nm">${n}</span><span class="tr"><i style="width:${(q / mx) * 100}%;background:${c}"></i></span><span class="n">${q}</span></div>`; }).join('')}</div><p class="small muted">Regra atual: até 50% do prazo original, 1 pedido por item.</p>`, { ...o, link: 'prorrogacoes' });
  }
  if (k === 'reinc-tema') {
    const cont = {}; [...DEM_HIST, ...DEMANDAS.filter((d) => podeVerDemanda(d))].forEach((d) => { cont[d.tema] = (cont[d.tema] || 0) + 1; });
    const lin = Object.entries(cont).sort((a, b) => b[1] - a[1]).slice(0, 7); const mx = Math.max(1, ...lin.map((x) => x[1]));
    return widget('Reincidência por tema', `<div class="xbars">${lin.map(([t, q]) => `<div class="xbar" style="grid-template-columns:minmax(0,150px) minmax(0,1fr)"><span class="nm" style="font-family:var(--font-text)" title="${esc(t)}">${esc(t)}</span><span class="tr"><span class="b" style="width:${Math.max(6, (q / mx) * 80)}%;${q > 1 ? 'background:var(--serious)' : ''}"></span><span class="v">${q}</span></span></div>`).join('')}</div><div class="legend-dots"><span><i style="background:var(--serious)"></i>Reincidente (2 ou mais)</span><span><i style="background:var(--s1)"></i>Ocorrência única</span></div>`, { ...o, link: 'relatorios' });
  }
  if (k === 'agenda7') {
    const evs = eventosAgenda(iso(HOJE), addDias(iso(HOJE), 6)).filter((e) => e.tipo !== 'rotina' && e.tipo !== 'alerta');
    const dias = [...new Set(evs.map((e) => e.d))].sort();
    return widget('Agenda dos próximos 7 dias', dias.length ? `<div class="flowlist">${dias.map((d) => `<div class="inner"><span class="eyebrow">${toDate(d).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}</span>${evs.filter((e) => e.d === d).map((e) => `<a class="ag-mini" href="#${e.link}"><i style="background:${TIPOS_EV[e.tipo][1]}"></i>${esc(e.titulo)}</a>`).join('')}</div>`).join('')}</div>` : '<div class="empty">Nada na agenda da semana.</div>', { ...o, link: 'agenda' });
  }
  return '';
}
function catalogoWidgets() {
  modal({
    title: 'Adicionar widget', sub: 'Escolha um bloco para o seu painel. Os marcados “Exemplo” mostram outros widgets possíveis na versão real.', ok: '', wide: true,
    body: `<div class="wcat">${CATALOGO.map((w) => { const tem = state.extraW.includes(w.k); return `<div class="wcat-i"><div><b>${w.nome}</b><p class="small sec">${w.desc}</p><div class="wchips"><span class="wchip">${w.vis}</span><span class="wchip">Dados: ${w.fonte}</span></div></div>${w.ok ? `<button type="button" class="btn sm ${tem ? '' : 'primary'}" data-act="w-add" data-k="${w.k}" ${tem ? 'disabled' : ''}>${tem ? 'No painel' : `${ico('plus')}Adicionar`}</button>` : '<span class="chip c-neutral plain">Exemplo</span>'}</div>`; }).join('')}</div>`,
  });
}

/* =========================================================================
   AGENDA / CALENDÁRIO
   ========================================================================= */
const TIPOS_EV = {
  item: ['Prazo de item da área', 'var(--s1)'], orgao: ['Prazo do órgão', 'var(--s2)'], monit: ['Monitoramento', 'var(--violet)'], checklist: ['Análise de checklist', 'var(--s3)'],
  assin: ['Assinatura pendente', 'var(--s4)'], prorrog: ['Prorrogação', 'var(--s5)'], escal: ['Escalonamento', 'var(--crit-mark)'], receb: ['Demanda recebida', '#6a7c96'],
  alerta: ['Alertas D-5 e D-2', '#8a96a8'], rotina: ['Rotinas do sistema', '#5a6b85'],
};
function eventosAgenda(ini, fim) {
  const u = eu(); const ev = [];
  const dentro = (d) => d >= ini && d <= fim;
  itensVisiveis().filter((i) => !isFinal(i) && COM_AREA.has(i.status)).forEach((i) => {
    const s = situacao(i);
    const base = { org: orgaoDe(i), area: i.area, link: linkItem(i), resp: PONTO_FOCAL[i.area], sit: s.cls };
    ev.push({ ...base, d: i.prazo, hora: '23:59', tipo: i.status === 'em_monitoramento' ? 'monit' : 'item', titulo: `${i.area} · ${i.titulo}`, sub: `${i.numero} · ${s.txt}` });
    if (s.cls === 'vencido') ev.push({ ...base, d: addDias(i.prazo, 1), hora: '07:05', tipo: 'escal', titulo: `Escalonamento: ${i.area} · ${i.numero}`, sub: 'Aviso ao superior da área e à CHEGAB' });
    [5, 2].forEach((k) => ev.push({ ...base, d: addDias(i.prazo, -k), hora: '07:00', tipo: 'alerta', titulo: `D-${k}: ${i.area} · ${i.numero}`, sub: 'Alerta automático à área', sit: 'ok' }));
  });
  DEMANDAS.filter((d) => podeVerDemanda(d)).forEach((d) => {
    const st = statusDemanda(d); const n = diasAte(d.prazo);
    if (st !== 'encerrada') ev.push({ d: d.prazo, hora: '23:59', tipo: 'orgao', titulo: `${d.org} · prazo final da DEM-2026-${d.n}`, sub: d.assunto, org: d.org, link: `demanda-${d.n}`, sit: n < 0 ? 'vencido' : n <= 5 ? 'avencer' : 'noprazo' });
    ev.push({ d: d.receb, hora: '09:00', tipo: 'receb', titulo: `Recebida: ${d.org} · DEM-2026-${d.n}`, sub: d.assunto, org: d.org, link: `demanda-${d.n}`, sit: 'ok' });
  });
  APLICACOES.filter((a) => situacaoApl(a) === 'em_preenchimento').forEach((a) => { const n = diasAte(a.prazoAnalise); ev.push({ d: a.prazoAnalise, hora: '18:00', tipo: 'checklist', titulo: `Concluir CHK-2026-${a.n}`, sub: `${a.objeto} · responsável: ${a.resp}`, org: 'Checklist', area: a.area, link: `aplicacao-${a.n}`, resp: a.resp, sit: n < 0 ? 'vencido' : n <= 5 ? 'avencer' : 'noprazo' }); });
  RELATORIOS.filter((r) => situacaoRel(r) === 'aguardando' && !r.substituidoPor).forEach((r) => r.sigs.filter((s) => !s.em && (ASSIN_CFG.ordem === 'livre' || s === proximaSig(r))).forEach((s) => ev.push({ d: prazoSig(r), hora: '18:00', tipo: 'assin', titulo: `Assinar ${r.id}: ${USER[s.u].nome}`, sub: `${s.papel} · prazo para assinar`, org: 'Checklist', link: `relatorio-${r.id}`, uid: s.u, sit: diasAte(prazoSig(r)) < 0 ? 'vencido' : 'avencer' })));
  PRORROGACOES.forEach((p) => { const it = ITEM[p.item]; if (!it || !podeVerItem(it)) return; ev.push({ d: p.em, hora: '10:00', tipo: 'prorrog', titulo: `${p.id}: ${p.status === 'pendente' ? 'aguarda decisão' : p.status} (+${p.dias} dias)`, sub: `${it.numero} · ${it.area}`, org: orgaoDe(it), area: it.area, link: 'prorrogacoes', sit: p.status === 'pendente' ? 'avencer' : 'ok' }); });
  if (state.ag.tipos.has('rotina')) for (let d = ini; d <= fim; d = addDias(d, 1)) [['03:00', 'Backup diário'], ['03:00', 'Limpeza da lixeira'], ['07:00', 'Geração de alertas de prazo'], ['07:05', 'Escalonamento de atrasos']].forEach(([h, t]) => ev.push({ d, hora: h, tipo: 'rotina', titulo: t, sub: 'Rotina automática do banco', link: u.papel === 'admin' ? 'manutencao' : 'agenda', sit: d < iso(HOJE) ? 'ok' : 'noprazo' }));
  const f = state.ag;
  return ev.filter((e) => dentro(e.d) && f.tipos.has(e.tipo)
    && (!f.org || e.org === f.org) && (!f.area || (e.area && descendentes(f.area).has(e.area))) && (!f.sit || e.sit === f.sit)
    && (!f.meus || meuEvento(e, u))).sort((a, b) => (a.d + a.hora).localeCompare(b.d + b.hora));
}
function meuEvento(e, u) {
  if (e.uid) return e.uid === u.id;
  if (e.resp && e.resp === u.nome) return true;
  if (u.papel === 'ponto_focal') return !!e.area && descendentes(u.area).has(e.area);
  if (u.papel === 'ascoin') return ['prorrog', 'orgao', 'escal'].includes(e.tipo);
  if (u.papel === 'gestor') return ['orgao', 'escal'].includes(e.tipo);
  return false;
}
const SIT_EV = { vencido: ['Vencido', 'c-crit'], avencer: ['Próximo', 'c-warn'], noprazo: ['No prazo', 'c-info'], ok: ['Registrado', 'c-neutral'] };
function viewAgenda() {
  const f = state.ag;
  const [ano, mes] = f.mes.split('-').map(Number);
  const ini = `${f.mes}-01`; const ultimo = new Date(ano, mes, 0).getDate(); const fim = `${f.mes}-${String(ultimo).padStart(2, '0')}`;
  const evs = eventosAgenda(ini, fim);
  state._evs = evs;
  const nomeMes = new Date(ano, mes - 1, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const hoje = iso(HOJE);
  const topAreas = AREAS.filter((a) => ['SUBEXE', 'DGAF', 'GABSEC', 'SUBICS', 'SUBINOV', 'SUBEEM', 'CODIN', 'AGERIO'].includes(a.sigla));
  const nf = state.ag.tipos.size !== 8 || ['org', 'area', 'sit'].filter((k) => f[k]).length || f.meus;
  const filtros = `<div class="card mfil ${state.ctxAberto ? 'open' : ''}"><button class="btn sm ctx-tg" data-act="ctx-tg" aria-expanded="${state.ctxAberto}" style="margin:10px 14px">${ico('filter')}Filtros${nf ? ' (ativos)' : ''}</button><div class="card-body mfil-b" style="display:flex;flex-direction:column;gap:10px">
    <div class="ag-tipos" role="group" aria-label="Tipos de evento">${Object.entries(TIPOS_EV).map(([k, [n, c]]) => `<button class="ag-tipo ${f.tipos.has(k) ? 'on' : ''}" data-act="ag-tipo" data-k="${k}" aria-pressed="${f.tipos.has(k)}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>
    <div class="filters">
      <label class="field"><span>Órgão</span><select id="ag-org" data-ag="org"><option value="">Todos</option>${[...ORGAOS, 'Checklist'].map((o) => `<option ${f.org === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label>
      <label class="field"><span>Área (com subáreas)</span><select id="ag-area" data-ag="area"><option value="">Todas</option>${topAreas.map((a) => `<option ${f.area === a.sigla ? 'selected' : ''}>${a.sigla}</option>`).join('')}</select></label>
      <label class="field"><span>Situação</span><select id="ag-sit" data-ag="sit"><option value="">Todas</option>${Object.entries(SIT_EV).map(([k, [n]]) => `<option value="${k}" ${f.sit === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="field" style="flex-direction:row;align-items:center;gap:8px;align-self:end;height:36px"><input type="checkbox" id="ag-meus" data-ag-meus ${f.meus ? 'checked' : ''} style="height:auto"><span>Só o que é comigo</span></label>
      <button class="btn ghost sm" data-act="ag-limpar" style="align-self:end">Limpar filtros</button>
    </div></div></div>`;
  let corpo = '';
  if (f.vista === 'mes') {
    const d0 = new Date(ano, mes - 1, 1); const inicio = addDias(ini, -d0.getDay());
    const semanas = Math.ceil((d0.getDay() + ultimo) / 7);
    let cel = '';
    for (let k = 0; k < semanas * 7; k++) {
      const d = addDias(inicio, k); const fora = d.slice(0, 7) !== f.mes; const es = evs.filter((e) => e.d === d);
      const dica = es.length ? esc(`${toDate(d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })} · ${plural(es.length, 'evento', 'eventos')}|${es.slice(0, 10).map((e) => `${e.hora === '23:59' ? 'Prazo' : e.hora} · ${e.titulo}`).join('|')}${es.length > 10 ? `|+${es.length - 10} outros` : ''}`) : '';
      cel += `<div class="cal-d ${fora ? 'out' : ''} ${d === hoje ? 'today' : ''}" data-dia="${d}" ${dica ? `data-tip="${dica}"` : ''} tabindex="0" role="button" aria-label="${fmt(d)}: ${plural(es.length, 'evento', 'eventos')}"><span class="cal-n">${Number(d.slice(8))}</span>${es.slice(0, 3).map((e) => `<button class="cal-ev ${e.sit === 'vencido' ? 'late' : ''}" data-evi="${evs.indexOf(e)}" style="--c:${TIPOS_EV[e.tipo][1]}"><span>${esc(e.titulo)}</span></button>`).join('')}${es.length > 3 ? `<span class="cal-mais">+${es.length - 3} mais</span>` : ''}${es.length ? `<span class="cal-dots">${es.slice(0, 5).map((e) => `<i style="background:${TIPOS_EV[e.tipo][1]}"></i>`).join('')}</span>` : ''}</div>`;
    }
    corpo = `<div class="cal" role="grid" aria-label="Calendário de ${nomeMes}">${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => `<div class="cal-h">${d}</div>`).join('')}${cel}</div>`;
  } else {
    const dias = [...new Set(evs.map((e) => e.d))];
    corpo = dias.length ? `<div class="ag-list">${dias.map((d) => `<div class="ag-day ${d === hoje ? 'today' : ''}"><div class="ag-dh">${toDate(d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}${d === hoje ? ' · hoje' : ''}</div>${evs.filter((e) => e.d === d).map((e) => `<button class="ag-row" data-evi="${evs.indexOf(e)}"><span class="ag-h">${e.hora === '23:59' ? 'Prazo' : e.hora}</span><i style="background:${TIPOS_EV[e.tipo][1]}"></i><span class="ag-t"><b>${esc(e.titulo)}</b><small>${esc(e.sub || '')}</small></span><span class="chip ${SIT_EV[e.sit][1]}">${SIT_EV[e.sit][0]}</span></button>`).join('')}</div>`).join('')}</div>` : '<div class="empty">Nenhum evento com esses filtros neste mês.</div>';
  }
  const prox = eventosAgenda(hoje, addDias(hoje, 6)).filter((e) => !['rotina', 'alerta', 'receb'].includes(e.tipo)).slice(0, 8);
  state._prox = prox;
  const porTipo = Object.keys(TIPOS_EV).map((k) => [k, evs.filter((e) => e.tipo === k).length]).filter(([, n]) => n);
  return `${pageHead('Agenda', 'Prazos, alertas, análises, assinaturas e rotinas que o sistema controla, num só calendário. Clique em um evento para ver os detalhes.', `<button class="btn" data-act="exportar" data-fmt="Calendário (.ics)">${ico('download')}Exportar para o Outlook</button>`)}
  ${filtros}
  <div class="grid g-main">
    <section class="card" style="min-width:0"><div class="card-head"><div class="ag-nav"><button class="btn sm" data-act="ag-mes" data-d="-1" aria-label="Mês anterior">‹</button><h2 class="ag-mes">${nomeMes}</h2><button class="btn sm" data-act="ag-mes" data-d="1" aria-label="Próximo mês">›</button><button class="btn sm" data-act="ag-hoje">Hoje</button></div><div class="seg" role="group" aria-label="Visualização"><button data-act="ag-vista" data-v="mes" aria-pressed="${f.vista === 'mes'}">Mês</button><button data-act="ag-vista" data-v="lista" aria-pressed="${f.vista === 'lista'}">Lista</button></div></div><div class="card-body">${corpo}</div></section>
    <div class="grid" style="align-content:start">
      <section class="card"><div class="card-head"><h2>Próximos 7 dias</h2></div><div class="card-body">${prox.length ? `<div class="flowlist">${prox.map((e, i) => `<button class="ag-row compact" data-evp="${i}"><span class="ag-h">${fmtCurta(e.d)}</span><i style="background:${TIPOS_EV[e.tipo][1]}"></i><span class="ag-t"><b>${esc(e.titulo)}</b></span></button>`).join('')}</div>` : '<div class="empty">Nada nos próximos 7 dias.</div>'}</div></section>
      <section class="card"><div class="card-head"><h2>Resumo do mês</h2><span class="hint">${plural(evs.length, 'evento', 'eventos')}</span></div><div class="card-body"><div class="flowlist">${porTipo.map(([k, n]) => `<div class="flowrow" style="grid-template-columns:minmax(0,1fr) 32px"><span class="nm"><i class="ag-dot" style="background:${TIPOS_EV[k][1]}"></i>${TIPOS_EV[k][0]}</span><span class="n">${n}</span></div>`).join('') || '<span class="small muted">Sem eventos.</span>'}</div></div></section>
    </div>
  </div>`;
}
function abrirEvento(e) {
  modal({ title: e.titulo, sub: `${TIPOS_EV[e.tipo][0]} · ${toDate(e.d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${e.hora === '23:59' ? '' : ` às ${e.hora}`}`, ok: '',
    body: `<dl class="dl"><div><dt>Situação</dt><dd><span class="chip ${SIT_EV[e.sit][1]}">${SIT_EV[e.sit][0]}</span></dd></div><div><dt>Tipo</dt><dd><i class="ag-dot" style="background:${TIPOS_EV[e.tipo][1]}"></i>${TIPOS_EV[e.tipo][0]}</dd></div>${e.org ? `<div><dt>Origem</dt><dd>${esc(e.org)}</dd></div>` : ''}${e.area ? `<div><dt>Área</dt><dd class="mono"><b>${e.area}</b></dd></div>` : ''}${e.resp ? `<div><dt>Responsável</dt><dd>${esc(e.resp)}</dd></div>` : ''}<div style="grid-column:1/-1"><dt>Detalhe</dt><dd>${esc(e.sub || '—')}</dd></div></dl>
      <div class="actions"><a class="btn primary" href="#${e.link}">${ico('arrow')}Abrir</a><button type="button" class="btn" data-act="exportar" data-fmt="Evento (.ics)">${ico('calendar')}Adicionar ao meu calendário</button></div>` });
}
function abrirDia(d) {
  const es = state._evs.filter((e) => e.d === d);
  modal({ title: toDate(d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }), sub: plural(es.length, 'evento', 'eventos'), ok: '',
    body: es.length ? `<div class="ag-list">${es.map((e) => `<button type="button" class="ag-row" data-evi="${state._evs.indexOf(e)}"><span class="ag-h">${e.hora === '23:59' ? 'Prazo' : e.hora}</span><i style="background:${TIPOS_EV[e.tipo][1]}"></i><span class="ag-t"><b>${esc(e.titulo)}</b><small>${esc(e.sub || '')}</small></span><span class="chip ${SIT_EV[e.sit][1]}">${SIT_EV[e.sit][0]}</span></button>`).join('')}</div>` : '<div class="empty">Nenhum evento neste dia com os filtros atuais.</div>' });
}

/* =========================================================================
   BUSCA GLOBAL
   ========================================================================= */
const norm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function viewBusca() {
  const q = norm(state.q).trim();
  const tem = (...c) => q && c.some((x) => norm(x).includes(q));
  const dem = DEMANDAS.filter((d) => podeVerDemanda(d) && tem(d.n, `DEM-2026-${d.n}`, d.assunto, d.sei, d.doc, d.org, d.procOrg, d.tema));
  const its = itensVisiveis().filter((i) => tem(i.numero, i.titulo, i.area, i.resumo, i.obs));
  const cks = APLICACOES.filter((a) => tem(a.n, `CHK-2026-${a.n}`, a.objeto, a.sei, a.modelo, a.area));
  const pars = RELATORIOS.filter((r) => tem(r.id, r.codigo, r.conclusao, `CHK-2026-${r.apl}`));
  const procs = PROCESSOS_SEM.filter((x) => tem(x.sei, x.objeto, x.tipo));
  const total = dem.length + its.length + cks.length + pars.length + procs.length;
  const bloco = (titulo, n, corpo) => (n ? `<section class="card"><div class="card-head"><h2>${titulo}</h2><span class="hint">${n}</span></div>${corpo}</section>` : '');
  return `${pageHead('Busca', q ? `${plural(total, 'resultado', 'resultados')} para “${esc(state.q)}” em demandas, pendências, checklists, pareceres, códigos de verificação e processos SEI.` : 'Digite no campo de busca, no alto, e tecle Enter.', q ? `<button class="btn" data-act="limpar-busca">${ico('x')}Limpar busca</button>` : '')}
  ${q && !total ? `<div class="card"><div class="empty">Nada encontrado. Tente o número SEI, o código de verificação (SEDES-…), a sigla da área ou uma palavra do assunto.</div></div>` : ''}
  ${bloco('Demandas', dem.length, `<div class="table-wrap"><table class="t"><tbody>${dem.map((d) => `<tr class="link" data-go="demanda-${d.n}" tabindex="0"><td class="title-cell"><b>${esc(d.assunto)}</b><small class="mono">DEM-2026-${d.n} · ${d.sei}</small></td><td>${orgTag(d.org)}</td><td>${chipStatus(statusDemanda(d))}</td></tr>`).join('')}</tbody></table></div>`)}
  ${bloco('Pendências', its.length, tabelaItens(its))}
  ${bloco('Checklists', cks.length, `<div class="table-wrap"><table class="t"><tbody>${cks.map((a) => `<tr class="link" data-go="aplicacao-${a.n}" tabindex="0"><td class="title-cell"><b>${esc(a.objeto)}</b><small class="mono">CHK-2026-${a.n} · ${a.sei}</small></td><td class="mono small">${a.modelo}</td><td>${chipApl(situacaoApl(a))}</td></tr>`).join('')}</tbody></table></div>`)}
  ${bloco('Pareceres', pars.length, `<div class="table-wrap"><table class="t"><tbody>${pars.map((r) => `<tr class="link" data-go="relatorio-${r.id}" tabindex="0"><td class="title-cell"><b class="mono">${r.id}</b><small>Checklist CHK-2026-${r.apl}</small></td><td class="mono small">${r.codigo}</td><td>${chipApl(situacaoRel(r))}</td></tr>`).join('')}</tbody></table></div>`)}
  ${bloco('Processos sem checklist', procs.length, `<div class="table-wrap"><table class="t"><tbody>${procs.map((x) => `<tr><td class="title-cell"><b>${esc(x.objeto)}</b><small class="mono">${x.sei}</small></td><td class="small">${esc(x.tipo)}</td><td class="small muted">${esc(x.motivo)}</td></tr>`).join('')}</tbody></table></div>`)}`;
}

/* =========================================================================
   RESUMO DO USUÁRIO (clique no avatar)
   ========================================================================= */
const ULTIMO_ACESSO = { u1: '13/11/2026 às 07:48', u2: '13/11/2026 às 08:12', u3: '12/11/2026 às 17:40', u4: '12/11/2026 às 16:05', u5: '13/11/2026 às 09:02', u6: '11/11/2026 às 14:20', u7: '13/11/2026 às 08:55', u8: '12/11/2026 às 18:31' };
function fecharPerfil() { document.getElementById('perfil-pop')?.remove(); document.getElementById('avatar-btn')?.setAttribute('aria-expanded', 'false'); }
function abrirPerfil() {
  if (document.getElementById('perfil-pop')) { fecharPerfil(); return; }
  const u = eu();
  const vis = itensVisiveis().filter((i) => !isFinal(i));
  const daArea = vis.filter((i) => COM_AREA.has(i.status) && descendentes(raizVisao(u)).has(i.area));
  const comigo = u.papel === 'ascoin' ? vis.filter((i) => ['respondida_area', 'em_analise_ascoin'].includes(i.status)).length : u.papel === 'ponto_focal' ? daArea.length : u.papel === 'gestor' ? vis.filter((i) => situacao(i).cls === 'vencido').length : vis.length;
  const rotComigo = { ascoin: 'Para analisar', ponto_focal: 'Com a minha área', gestor: 'Vencidos na hierarquia', admin: 'Pendências abertas', auditoria: 'Pendências visíveis' }[u.papel];
  const venc = (u.papel === 'ponto_focal' ? daArea : vis).filter((i) => situacao(i).cls === 'vencido').length;
  const ass = pendentesDeAssinatura(u.id).length;
  const ck = APLICACOES.filter((a) => a.resp === u.nome && situacaoApl(a) === 'em_preenchimento').length;
  const nl = minhasNotifs().filter((n) => !n.lida).length;
  const perfil = u.perfilNome || PAPEIS[u.papel];
  const escopo = u.papel === 'gestor' && u.area === 'CHEGAB' ? 'Toda a SEDES' : ESCOPO_BASE[u.papel];
  const el = document.createElement('div');
  el.id = 'perfil-pop'; el.className = 'perfil-pop'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Resumo do meu perfil');
  el.innerHTML = `<div class="pp-head"><span class="pp-av">${iniciais(u.nome)}</span><div style="min-width:0"><b>${esc(u.nome)}</b><div class="small muted">${esc(u.cargo)}</div><div class="small muted mono">${u.email}</div></div></div>
    <dl class="pp-dl"><div><dt>Perfil</dt><dd>${esc(perfil)}</dd></div><div><dt>Área</dt><dd><b class="mono">${u.area}</b> · ${esc(AREA[u.area]?.nome || '')}</dd></div><div><dt>Enxerga</dt><dd>${escopo}${u.restrito ? ' · inclui restritos' : ''}</dd></div><div><dt>Último acesso</dt><dd>${ULTIMO_ACESSO[u.id] || 'Primeiro acesso pendente'}</dd></div><div><dt>Senha</dt><dd>${u.troca ? '<span class="chip c-warn">Troca obrigatória pendente</span>' : 'Alterada em 02/09/2026 · expira em 01/03/2027'}</dd></div></dl>
    <div class="pp-nums">
      <a href="#${u.papel === 'admin' ? 'pendencias' : 'inicio'}"><b>${comigo}</b><span>${rotComigo}</span></a>
      <a href="#pendencias" class="${venc ? 'crit' : ''}"><b>${venc}</b><span>Vencidos</span></a>
      <a href="${ass ? `#relatorio-${pendentesDeAssinatura(u.id)[0].id}` : '#checklists'}" class="${ass ? 'warn' : ''}"><b>${ass}</b><span>Para eu assinar</span></a>
      <a href="#checklists"><b>${ck}</b><span>Checklists comigo</span></a>
      <a href="#notificacoes"><b>${nl}</b><span>Avisos não lidos</span></a>
    </div>
    <div class="pp-acts"><button class="btn sm" data-act="trocar-senha">${ico('lock')}Trocar senha</button><a class="btn sm" href="#notificacoes">${ico('bell')}Notificações</a><a class="btn sm ghost" href="#login">${ico('logout')}Sair</a></div>`;
  document.body.appendChild(el);
  const r = document.getElementById('avatar-btn').getBoundingClientRect();
  el.style.top = `${r.bottom + 8}px`; el.style.right = `${Math.max(8, window.innerWidth - r.right)}px`;
  document.getElementById('avatar-btn').setAttribute('aria-expanded', 'true');
  el.querySelector('a,button')?.focus();
}

/* =========================================================================
   PERFIS DE ACESSO
   ========================================================================= */
const PERMS = ['Ver painel executivo', 'Registrar demandas', 'Distribuir itens', 'Responder itens da própria área', 'Analisar, devolver e consolidar', 'Dar ciência (CHEGAB)', 'Preencher checklists', 'Gerar pareceres', 'Assinar quando indicado', 'Ver trilha de auditoria', 'Editar configurações', 'Acessar manutenção'];
const BASE_PERMS = { admin: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], ascoin: [0, 1, 2, 4, 6, 7, 8, 9], auditoria: [0, 8, 9], ponto_focal: [0, 3, 8], gestor: [0, 5, 8] };
const ESCOPOS = ['Toda a SEDES', 'Própria área e subáreas', 'Própria hierarquia', 'Somente itens designados'];
const ESCOPO_BASE = { admin: 'Toda a SEDES', ascoin: 'Toda a SEDES', auditoria: 'Toda a SEDES', ponto_focal: 'Própria área e subáreas', gestor: 'Própria hierarquia' };
let PERFIS_CUSTOM = [{ nome: 'Colaborador da área', base: 'ponto_focal', escopo: 'Somente itens designados', perms: [0, 3, 8], custom: true }];
function cardsPerfis() {
  const base = Object.entries(PAPEIS).map(([k, n]) => ({ nome: n, base: k, escopo: ESCOPO_BASE[k], perms: BASE_PERMS[k], custom: false }));
  return [...base, ...PERFIS_CUSTOM].map((p) => { const nu = USERS.filter((x) => (p.custom ? x.perfilNome === p.nome : x.papel === p.base && !x.perfilNome)).length; return `<article class="perfil-c"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${esc(p.nome)}</b>${p.custom ? '<span class="chip c-violet plain">Personalizado</span>' : '<span class="chip c-neutral plain">Padrão</span>'}</div><span class="small muted">${p.custom ? `Baseado em ${PAPEIS[p.base]} · ` : ''}${esc(p.escopo)} · ${plural(nu, 'usuário', 'usuários')}</span><div class="wchips">${p.perms.map((i) => `<span class="wchip">${PERMS[i]}</span>`).join('')}</div></article>`; }).join('');
}

/* =========================================================================
   CONFIGURAÇÕES (regras de negócio e cadastros) e MANUTENÇÃO (operação técnica)
   ========================================================================= */
const sw = (id, on, dis = false, label = '') => `<label class="switch ${dis ? 'dis' : ''}"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} ${dis ? 'disabled' : ''} data-act="toggle"><span class="sl" aria-hidden="true"></span>${label ? `<span class="swl">${label}</span>` : ''}</label>`;
const linhaCfg = (titulo, desc, ctrl) => `<div class="cfg-row"><div><b>${titulo}</b>${desc ? `<div class="small muted">${desc}</div>` : ''}</div><div class="cfg-ctrl">${ctrl}</div></div>`;
const ORGAOS_CAD = [['TCE-RJ', 'Tribunal de Contas do Estado do Rio de Janeiro', 'Controle externo'], ['CGE-RJ', 'Controladoria Geral do Estado', 'Controle interno do Executivo'], ['MPRJ', 'Ministério Público do Estado', 'Ministério Público'], ['ALERJ', 'Assembleia Legislativa do Estado', 'Legislativo'], ['TJRJ', 'Tribunal de Justiça do Estado', 'Judiciário'], ['OUTRO', 'Outros órgãos', 'Diversos']];
function viewConfig() {
  const u = eu();
  const t = state.cfgTab;
  const admin = u.papel === 'admin';
  const podeAscoin = ['prazos', 'validacao', 'checklists', 'assinatura', 'aparencia'];
  const ro = !admin && !podeAscoin.includes(t);
  const dis = ro ? 'disabled' : '';
  const tabs = [['usuarios', 'Usuários e perfis'], ['areas', 'Áreas'], ['orgaos', 'Órgãos de controle'], ['status', 'Status e fluxo'], ['prazos', 'Prazos e alertas'], ['validacao', 'Validação da chefia'], ['checklists', 'Abertura de checklists'], ['assinatura', 'Assinatura eletrônica'], ['notificacoes', 'Notificações'], ['aparencia', 'Aparência'], ['seguranca', 'Segurança']];
  let corpo = '';
  if (t === 'usuarios') {
    const bloq = admin ? '' : 'disabled title="Somente o administrador cria usuários e perfis"';
    corpo = `<div class="card-head"><h2>Usuários</h2><div class="actions"><button class="btn sm" data-act="novo-perfil" ${bloq}>${ico('shield')}Novo perfil</button><button class="btn sm primary" data-act="novo-usuario" ${bloq}>${ico('plus')}Novo usuário</button></div></div>
    ${admin ? '' : `<div class="card-body" style="padding-bottom:0"><p class="small muted">${ico('lock')} Para criar usuários e perfis, troque a Visão para <b>Marcelo Teixeira (Administrador)</b>.</p></div>`}
    <div class="table-wrap"><table class="t"><thead><tr><th>Nome</th><th>Perfil</th><th>Área</th><th>Situação</th><th></th></tr></thead><tbody>${USERS.map((x) => `<tr><td><div style="display:flex;gap:10px;align-items:center"><span class="av sm">${iniciais(x.nome)}</span><div><b>${esc(x.nome)}</b><div class="small muted">${x.email}</div></div></div></td><td>${esc(x.perfilNome || PAPEIS[x.papel])}${x.restrito ? ' <span class="lock">' + ico('lock') + 'vê restritos</span>' : ''}</td><td class="mono"><b>${x.area}</b></td><td>${x.troca ? '<span class="chip c-warn">Troca de senha pendente</span>' : '<span class="chip c-ok">Ativo</span>'}</td><td>${admin ? `<button class="btn sm" data-act="editar-usuario">${ico('pen')}Editar</button>` : ''}</td></tr>`).join('')}</tbody></table></div>
    <div class="card-head" style="border-top:1px solid var(--line)"><h2>Perfis de acesso</h2><span class="hint">${Object.keys(PAPEIS).length + PERFIS_CUSTOM.length} perfis</span></div>
    <div class="card-body"><div class="perfis">${cardsPerfis()}</div></div>`;
  } else if (t === 'areas') {
    corpo = `<div class="card-head"><h2>Organograma</h2>${admin ? `<button class="btn sm" data-act="cfg-salvo">${ico('plus')}Nova área</button>` : ''}</div><div class="card-body"><p class="small muted" style="margin-bottom:12px">Estrutura do Art. 2º do Regimento Interno (seed editável em <span class="kbd">seed_areas.sql</span>). Um gestor enxerga a sua unidade e todas as que estão abaixo dela.</p><div class="tree"><span class="node"><span class="sig">SEDES</span>${AREA.SEDES.nome} <span class="tp">secretaria</span></span>${arvore('SEDES')}</div></div>`;
  } else if (t === 'orgaos') {
    corpo = `<div class="card-head"><h2>Órgãos de controle</h2>${admin ? `<button class="btn sm" data-act="cfg-salvo">${ico('plus')}Novo órgão</button>` : ''}</div><div class="table-wrap"><table class="t"><thead><tr><th>Sigla</th><th>Nome</th><th>Tipo</th><th class="r">Demandas em 2026</th><th>Ativo</th></tr></thead><tbody>${ORGAOS_CAD.map(([s, n, tp], i) => `<tr><td class="mono"><b>${s}</b></td><td>${n}</td><td class="small sec">${tp}</td><td class="r num">${DEMANDAS.filter((d) => d.org === s).length}</td><td>${sw(`org-${i}`, true, !admin)}</td></tr>`).join('')}</tbody></table></div><div class="card-body"><p class="small muted">Órgãos externos aparecem só como origem das demandas. Nenhum deles tem acesso ao sistema.</p></div>`;
  } else if (t === 'status') {
    corpo = `<div class="card-head"><h2>Status e transições</h2></div><div class="table-wrap"><table class="t"><thead><tr><th class="r">Ordem</th><th>Nome exibido</th><th>Final?</th><th>Quem pode levar a este status</th></tr></thead><tbody>${STATUS.map((s) => `<tr><td class="r num">${s.ordem}</td><td>${chipStatus(s.cod)} <span class="mono small muted">${s.cod}</span></td><td>${s.final ? 'Sim' : '—'}</td><td class="small">${{ recebida: 'ASSCOIN', distribuida: 'ASSCOIN', em_atendimento: 'Ponto focal (ciência)', respondida_area: 'Ponto focal', em_analise_ascoin: 'ASSCOIN', devolvida: 'ASSCOIN', consolidada: 'ASSCOIN', ciencia_chegab: 'Gestor da CHEGAB', enviada_orgao: 'ASSCOIN', em_monitoramento: 'ASSCOIN', atendida: 'ASSCOIN', parcialmente_atendida: 'ASSCOIN', nao_atendida: 'ASSCOIN', cancelada: 'ASSCOIN ou Administrador' }[s.cod]}</td></tr>`).join('')}</tbody></table></div><div class="card-body"><p class="small muted">Conjunto proposto, a validar com a ASSCOIN. Nome, cor, ordem e transições são editáveis. O banco rejeita transições não cadastradas.</p></div>`;
  } else if (t === 'prazos') {
    corpo = `<div class="card-head"><h2>Prazos e alertas</h2></div><div class="card-body cfg-list">
      ${linhaCfg('Contagem de prazos', 'Definido pela área: dias corridos.', `<select id="c-cont" ${dis}><option>Dias corridos</option><option>Dias úteis</option></select>`)}
      ${linhaCfg('Alertas antes do vencimento', 'Dias corridos. 0 = no dia do vencimento.', `<input id="c-alerta" value="5, 2, 0" ${dis} style="width:120px">`)}
      ${linhaCfg('Alerta de atraso', 'Repetido todo dia até a resposta.', sw('c-atraso', true, ro))}
      ${linhaCfg('Escalonamento', 'Em atraso, avisa o superior hierárquico da área e a CHEGAB.', sw('c-esc', true, ro))}
      ${linhaCfg('Ciência do recebimento', 'A área confirma que recebeu o item distribuído e indica quem vai cuidar.', sw('c-cien', true, ro))}
      ${linhaCfg('Lembrar a área sem ciência', 'Dias corridos sem confirmação até o lembrete ao ponto focal.', `<input id="c-lemb" type="number" value="${CIENCIA_CFG.lembrete}" data-cienc="lembrete" ${dis} style="width:80px">`)}
      ${linhaCfg('Avisar a chefia da área', 'Dias corridos sem confirmação até o aviso à chefia (unidade acima).', `<input id="c-chef" type="number" value="${CIENCIA_CFG.chefia}" data-cienc="chefia" ${dis} style="width:80px">`)}
      ${linhaCfg('Encaminhamento interno', 'O ponto focal pode passar o item para uma subárea. O prazo não muda e a ASSCOIN é avisada.', '<span class="chip c-ok plain">Permitido</span>')}
      ${linhaCfg('Sugestão de prazo da área', 'Dias antes do prazo do órgão.', `<input id="c-sug" type="number" value="5" ${dis} style="width:80px">`)}
    </div><div class="card-body"><h3 style="margin-bottom:8px">Regras de prorrogação</h3><div class="table-wrap"><table class="t"><thead><tr><th>Prazo original</th><th>Prorrogação máxima</th><th>Pedidos por item</th><th>Quem aprova</th></tr></thead><tbody>${[['Até 15 dias', '50%'], ['16 a 30 dias', '50%'], ['Acima de 30 dias', '50%']].map(([f, m], i) => `<tr><td>${f}</td><td><input id="pr-m-${i}" value="${m}" ${dis} style="width:70px"></td><td><input id="pr-q-${i}" type="number" value="1" ${dis} style="width:60px"></td><td>ASSCOIN</td></tr>`).join('')}</tbody></table></div>
      ${ro ? '' : `<div class="actions" style="margin-top:12px"><button class="btn primary" data-act="cfg-salvo">Salvar alterações</button></div>`}</div>`;
  } else if (t === 'validacao') {
    const areas = AREAS.filter((a) => !['SEDES', 'GABSEC', 'ASSCOIN', 'AUDIN', 'FUNDOS'].includes(a.sigla));
    corpo = `<div class="card-head"><h2>Validação da chefia</h2><span class="hint">${VALIDA_CHEFIA.size} ${VALIDA_CHEFIA.size === 1 ? 'área exige' : 'áreas exigem'}</span></div><div class="card-body"><p class="small sec">Ligue só para as áreas que precisam. Com a validação ligada, a resposta da área passa pela chefia antes de ir para a ASSCOIN; a chefia aprova ou devolve à equipe. Vale também para as subáreas. O prazo da área continua correndo.</p></div>
      <div class="table-wrap"><table class="t"><thead><tr><th>Área</th><th>Quem valida</th><th>Validação</th></tr></thead><tbody>${areas.map((a) => { const herd = !VALIDA_CHEFIA.has(a.sigla) && precisaValidar(a.sigla); return `<tr><td><b class="mono">${a.sigla}</b> <span class="small muted">${esc(a.nome)}</span></td><td class="small">${VALIDA_CHEFIA.has(a.sigla) || herd ? esc(chefiaValida(a.sigla)) : '—'}</td><td>${herd ? '<span class="chip c-info plain">Herdada da unidade acima</span>' : `<button class="btn sm ${VALIDA_CHEFIA.has(a.sigla) ? 'primary' : ''}" data-act="valida-area" data-a="${a.sigla}" aria-pressed="${VALIDA_CHEFIA.has(a.sigla)}" ${ro ? 'disabled' : ''}>${VALIDA_CHEFIA.has(a.sigla) ? `${ico('check')}Exige validação` : 'Habilitar validação'}</button>`}</td></tr>`; }).join('')}</tbody></table></div>`;
  } else if (t === 'checklists') {
    corpo = `<div class="card-head"><h2>Abertura automática de checklists</h2></div><div class="card-body"><p class="small sec">Quando alguém cadastra um processo, o sistema olha o tipo, pega a versão publicada mais recente do modelo e abre o checklist para o responsável, já com prazo. Sem regra ativa, o processo é só cadastrado.</p></div>
      <div class="table-wrap"><table class="t"><thead><tr><th>Tipo de processo</th><th>Modelo (versão vigente)</th><th>Momento</th><th>Analisar</th><th>Responsável padrão</th><th>Prazo</th><th>Ativa</th></tr></thead><tbody>${TIPOS_PROC.map((r, i) => { const m = versaoVigente(r.modelo); return `<tr><td><b>${r.nome}</b></td><td>${m ? `<span class="mono small">${m.cod} v${m.versao}</span>` : `<span class="small" style="color:var(--warn)">${r.modelo}: sem versão publicada</span>`}</td><td>${r.momento}</td><td><select id="ra-an-${i}" data-an="${i}" ${dis}><option ${r.analisar === 'Todos' ? 'selected' : ''}>Todos</option><option ${r.analisar === 'Amostra' ? 'selected' : ''}>Amostra</option></select></td><td><select id="ra-r-${i}" ${dis} data-regra="${i}">${USERS.filter((x) => ['ascoin', 'admin'].includes(x.papel)).map((x) => `<option value="${x.id}" ${x.id === r.resp ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></td><td><input id="ra-p-${i}" type="number" value="${r.prazo}" ${dis} style="width:64px"> dias</td><td>${sw(`ra-on-${i}`, r.ativo && !!m, ro || !m)}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="card-body cfg-list">
        ${linhaCfg('Avisar o responsável', 'Notificação no sino quando o checklist é aberto.', sw('ra-aviso', true, ro))}
        ${linhaCfg('Sem versão publicada', 'O processo é cadastrado e fica marcado “Sem checklist” até o modelo ser publicado.', '<span class="chip c-info plain">Só cadastra</span>')}
        ${linhaCfg('Amostragem', 'Com “Amostra”, o processo entra no sorteio do lote ativo e o checklist só abre se for sorteado.', '<span class="chip c-info plain">Lote L-2026-04</span>')}
      </div>`;
  } else if (t === 'assinatura') {
    corpo = `<div class="card-head"><h2>Assinatura eletrônica</h2><a class="btn sm" href="#assinatura">${ico('info')}Como funciona</a></div><div class="card-body cfg-list">
      ${linhaCfg('Tipo de assinatura', 'Assinatura eletrônica simples (Lei 14.063/2020). gov.br e ICP-Brasil ficam fora do escopo.', '<span class="chip c-info plain">Simples</span>')}
      ${linhaCfg('Pedir a senha a cada assinatura', 'Obrigatório. Confirma a autoria no ato.', sw('s-senha', true, true))}
      ${linhaCfg('Registrar IP e data/hora', 'Gravados na tabela de assinaturas, sem edição.', sw('s-ip', true, true))}
      ${linhaCfg('Página pública de verificação', 'Mostra só autenticidade, data e signatários.', sw('s-pub', true, ro))}
      ${linhaCfg('Ordem das assinaturas', 'Sequencial: cada um assina na ordem da lista (Elaborou → Revisou → Aprovou). Livre: qualquer ordem.', `<select id="s-ordem" data-assin="ordem" ${dis}><option value="sequencial" ${ASSIN_CFG.ordem === 'sequencial' ? 'selected' : ''}>Sequencial</option><option value="livre" ${ASSIN_CFG.ordem === 'livre' ? 'selected' : ''}>Livre</option></select>`)}
      ${linhaCfg('Prazo para assinar', 'Dias corridos a partir da geração do parecer.', `<input id="s-prazo" type="number" value="${ASSIN_CFG.prazo}" data-assin="prazo" ${dis} style="width:80px">`)}
      ${linhaCfg('Recusa com motivo', 'O responsável pode recusar; o parecer volta para ajuste e gera nova versão.', sw('s-recusa', ASSIN_CFG.recusa, ro))}
      ${linhaCfg('Substituição de responsável', 'Em férias ou afastamento, a ASSCOIN ou o administrador indica quem assina no lugar. Fica na trilha.', '<span class="chip c-info plain">Permitida</span>')}
      ${linhaCfg('Pareceres assinados', 'Não podem ser excluídos nem alterados. Correções geram um parecer substituto.', '<span class="chip c-ok plain">Protegidos</span>')}
      ${linhaCfg('Permitir vários responsáveis', 'Pareceres de checklist podem ter mais de um signatário.', sw('s-multi', true, ro))}
      ${linhaCfg('Lembrete de assinatura pendente', 'Dias após a indicação.', `<input id="s-lemb" value="2" type="number" ${dis} style="width:80px">`)}
      ${linhaCfg('Papéis de assinatura', 'Aparecem na lista de responsáveis do parecer.', `<div class="wchips">${PAPEIS_ASSINATURA.map((p) => `<span class="wchip">${p}</span>`).join('')}</div>`)}
      ${linhaCfg('Texto do rodapé', '', `<input id="s-rod" value="Documento assinado eletronicamente conforme a Lei nº 14.063/2020." ${dis} style="width:min(420px,100%)">`)}
    </div>${ro ? '' : `<div class="card-body"><button class="btn primary" data-act="cfg-salvo">Salvar alterações</button></div>`}`;
  } else if (t === 'notificacoes') {
    const ev = ['Distribuição de item', 'Alerta D-5', 'Alerta D-2', 'Vencimento', 'Atraso', 'Escalonamento', 'Assinatura pendente', 'Pedido de prorrogação', 'Devolução para complementação'];
    corpo = `<div class="card-head"><h2>Notificações</h2></div><div class="card-body cfg-list">
      ${linhaCfg('Alertas no sistema', 'Sino e central de notificações, em tempo real.', sw('n-sis', true, true))}
      ${linhaCfg('Resumo diário para o SEI', 'Enquanto não houver e-mail: todo dia às 07:30 o sistema monta um resumo por área para a ASSCOIN despachar no SEI. Alcança quem não entra no sistema.', `${sw('n-sei', true, ro)}<button class="btn sm" data-act="resumo-sei">${ico('file')}Ver o de hoje</button>`)}
      ${linhaCfg('Envio por e-mail', 'Decisão atual: desativado. A fila fica pronta para ligar um SMTP institucional.', sw('n-mail', false, ro))}
      <div class="form-grid"><label class="field"><span>Servidor SMTP</span><input id="n-host" placeholder="smtp.rj.gov.br" disabled></label><label class="field"><span>Remetente</span><input id="n-from" placeholder="siscontrole@sedes.rj.gov.br" disabled></label></div>
    </div><div class="table-wrap"><table class="t"><thead><tr><th>Evento</th><th>No sistema</th><th>Por e-mail</th></tr></thead><tbody>${ev.map((e, i) => `<tr><td>${e}</td><td>${sw(`ns-${i}`, true, ro)}</td><td>${sw(`ne-${i}`, false, true)}</td></tr>`).join('')}</tbody></table></div>`;
  } else if (t === 'aparencia') {
    const temas = [['institucional', 'Institucional', 'Azul do Governo do RJ com destaque dourado. Padrão.'], ['claro', 'Claro', 'Fundo claro, ideal para ambientes iluminados e impressão de tela.'], ['escuro', 'Escuro', 'Cinza-escuro neutro, confortável para longas sessões.']];
    corpo = `<div class="card-head"><h2>Aparência</h2></div><div class="card-body"><p class="small muted" style="margin-bottom:12px">O tema vale para o seu usuário. Também dá para trocar pelos botões no topo da tela.</p><div class="theme-cards">${temas.map(([k, n, d]) => `<button class="theme-card ${state.tema === k ? 'on' : ''}" data-act="tema" data-v="${k}" aria-pressed="${state.tema === k}"><span class="tprev tp-${k}"><i></i><b></b><u></u><u></u></span><span><b>${n}</b><span class="small muted">${d}</span></span></button>`).join('')}</div>
      <div class="cfg-list" style="margin-top:16px">${linhaCfg('Brasão oficial', 'Logotipo do Governo do RJ aplicado (arquivo de teste, baixa resolução). Substituir pelo arquivo oficial em SVG.', `${BRASAO}<button class="btn sm" data-act="cfg-salvo" ${admin ? '' : 'disabled'}>${ico('upload')}Enviar</button>`)}
      ${linhaCfg('Nome do sistema', '', `<input id="a-nome" value="SisControle SEDES" ${admin ? '' : 'disabled'}>`)}
      ${linhaCfg('Faixa de notícias no painel', 'Destaques automáticos em estilo de telejornal.', sw('a-news', state.newsOn, false))}</div></div>`;
  } else {
    corpo = `<div class="card-head"><h2>Segurança e acesso</h2></div><div class="card-body cfg-list">
      ${linhaCfg('Login', 'E-mail institucional e senha própria.', '<span class="chip c-info plain">E-mail + senha</span>')}
      ${linhaCfg('Troca de senha no primeiro acesso', 'Obrigatória para todo usuário criado pelo administrador.', sw('g-1', true, true))}
      ${linhaCfg('Tamanho mínimo da senha', 'Com letras e números.', `<input id="g-min" type="number" value="10" ${admin ? '' : 'disabled'} style="width:80px">`)}
      ${linhaCfg('Expiração da senha', 'Dias.', `<input id="g-exp" type="number" value="180" ${admin ? '' : 'disabled'} style="width:80px">`)}
      ${linhaCfg('Bloqueio após tentativas erradas', 'Tentativas seguidas.', `<input id="g-blq" type="number" value="5" ${admin ? '' : 'disabled'} style="width:80px">`)}
      ${linhaCfg('Encerrar sessão por inatividade', 'Minutos.', `<input id="g-ses" type="number" value="30" ${admin ? '' : 'disabled'} style="width:80px">`)}
      ${linhaCfg('Verificação em duas etapas', 'Prevista para uma fase futura.', sw('g-mfa', false, true))}
      ${linhaCfg('Acesso de órgãos externos', 'TCE, CGE e demais órgãos nunca acessam o sistema.', '<span class="chip c-crit plain">Bloqueado</span>')}
      ${linhaCfg('Regras de acesso no banco (RLS)', 'Ativas em todas as tabelas. A chave de serviço nunca vai para o navegador.', '<span class="chip c-ok plain">Ativas</span>')}
    </div>`;
  }
  return `${pageHead('Configurações', 'Regras de negócio, cadastros e preferências do sistema. Mudanças ficam registradas na trilha de auditoria.')}
  ${ro ? `<div class="callout info">${ico('lock')}<p>Somente leitura para o seu perfil. Esta seção é editada pelo administrador.</p></div>` : ''}
  <div class="cfg-layout"><nav class="card cfg-nav" aria-label="Seções de configurações">${tabs.map(([k, n]) => `<button data-act="cfg-tab" data-tab="${k}" class="${k === t ? 'on' : ''}" ${k === t ? 'aria-current="true"' : ''}>${n}</button>`).join('')}</nav><section class="card" style="min-width:0">${corpo}</section></div>`;
}

const ROTINAS = [
  { id: 'alertas', nome: 'Gerar alertas de prazo', desc: 'D-5, D-2, vencimento e atraso', quando: 'Todo dia às 07:00', ult: '13/11 07:00', res: 'ok', dur: '1,2 s', prox: '14/11 07:00' },
  { id: 'escalona', nome: 'Escalonar atrasos', desc: 'Avisa o superior da área e a CHEGAB', quando: 'Todo dia às 07:05', ult: '13/11 07:05', res: 'ok', dur: '0,4 s', prox: '14/11 07:05' },
  { id: 'lixeira', nome: 'Limpar a lixeira', desc: 'Remove arquivos com mais de 30 dias. Registro e trilha ficam.', quando: 'Todo dia às 03:00', ult: '13/11 03:00', res: 'ok', dur: '3,8 s', prox: '14/11 03:00' },
  { id: 'integridade', nome: 'Conferir a trilha de auditoria', desc: 'Verifica a sequência e os hashes dos registros', quando: 'Todo dia às 02:00', ult: '13/11 02:00', res: 'ok', dur: '6,1 s', prox: '14/11 02:00' },
  { id: 'indicadores', nome: 'Recalcular indicadores do painel', desc: 'Atualiza as visões do painel executivo', quando: 'A cada hora', ult: '13/11 10:00', res: 'aviso', dur: '12,7 s', prox: '13/11 11:00', obs: 'Demorou mais que o normal (média 4 s).' },
  { id: 'email', nome: 'Enviar fila de e-mails', desc: 'Desativada até haver SMTP institucional', quando: 'A cada 15 minutos', ult: '—', res: 'off', dur: '—', prox: '—' },
];
function viewManut() {
  const t = state.manTab;
  const tabs = MAN_TABS;
  const admin = eu().papel === 'admin';
  const bl = admin ? '' : 'disabled title="Somente o administrador executa esta ação"';
  const RES = { ok: ['Concluída', 'c-ok'], aviso: ['Com atenção', 'c-warn'], erro: ['Falhou', 'c-crit'], off: ['Desativada', 'c-neutral'] };
  let corpo = '';
  if (t === 'geral') {
    const serv = [['Banco de dados', 'Postgres 15 · plano Pro', 'ok', '12 ms'], ['Autenticação', 'Login e sessões', 'ok', '48 ms'], ['Armazenamento de arquivos', 'Bucket privado de evidências', 'ok', '95 ms'], ['Funções do servidor', 'Assinatura e envio de alertas', 'ok', '210 ms'], ['Rotinas agendadas', '6 rotinas', 'aviso', '1 com atenção'], ['Site (Vercel)', 'Front-end e PWA', 'ok', '64 ms']];
    corpo = `<div class="card-body" style="display:flex;flex-direction:column;gap:14px">
      <div class="tiles t4"><div class="tile"><span class="big" style="color:var(--ok)">99,98<small>%</small></span><span class="cap">Disponibilidade em 30 dias</span></div><div class="tile"><span class="big">03:00</span><span class="cap">Último backup (hoje)</span></div><div class="tile"><span class="big">10</span><span class="cap">Usuários · 4 conectados</span></div><div class="tile warn"><span class="big">1</span><span class="cap">Rotina com atenção</span></div></div>
      <div class="svc">${serv.map(([n, d, s, m]) => `<div class="svc-i"><span class="dotst ${s}"></span><div style="min-width:0"><b>${n}</b><div class="small muted">${d}</div></div><span class="small ${s === 'ok' ? 'muted' : ''}" style="${s === 'aviso' ? 'color:var(--warn);font-weight:600' : ''}">${s === 'ok' ? `Operacional · ${m}` : m}</span></div>`).join('')}</div>
      <div class="cfg-list">${linhaCfg('Modo manutenção', 'Mostra um aviso para todos e bloqueia gravações durante uma janela de manutenção.', `${sw('m-modo', state.modoManut, !admin)}<a class="btn sm" href="#manutencao-janela">Detalhes</a>`)}
      ${linhaCfg('Plano do Supabase', 'Plano Pro: não pausa por inatividade e tem backup diário. Exigido para 24x7.', '<span class="chip c-ok plain">Pro ativo</span>')}</div>
    </div>`;
  } else if (t === 'rotinas') {
    corpo = `<div class="table-wrap"><table class="t"><thead><tr><th>Rotina</th><th>Agendamento</th><th>Última execução</th><th>Resultado</th><th>Próxima</th><th></th></tr></thead><tbody>${ROTINAS.map((r) => `<tr><td class="title-cell"><b>${r.nome}</b><small>${r.desc}</small></td><td>${r.quando}</td><td class="num">${r.ult}<div class="small muted">${r.dur}</div></td><td><span class="chip ${RES[r.res][1]}">${RES[r.res][0]}</span>${r.obs ? `<div class="small" style="color:var(--warn)">${r.obs}</div>` : ''}</td><td class="num">${r.prox}</td><td>${r.res === 'off' ? '' : `<button class="btn sm" data-act="rodar" data-id="${r.id}" ${bl}>${ico('refresh')}Executar agora</button>`}</td></tr>`).join('')}</tbody></table></div><div class="card-body"><p class="small muted">As rotinas rodam no próprio banco (pg_cron), em SQL padrão, para facilitar a migração ao PRODERJ.</p></div>`;
  } else if (t === 'backups') {
    const bk = [0, 1, 2, 3, 4, 5, 6].map((k) => ({ d: addDias(iso(HOJE), -k), t: (312 - k * 1.4).toFixed(1).replace('.', ',') }));
    corpo = `<div class="card-body"><div class="callout info">${ico('info')}<p>Backup automático diário às 03:00, guardado por 7 dias, com recuperação a qualquer momento (PITR). Para a migração ao PRODERJ, use <b>Exportar dump SQL</b>.</p></div></div>
      <div class="table-wrap"><table class="t"><thead><tr><th>Data</th><th>Tipo</th><th class="r">Tamanho</th><th>Situação</th><th></th></tr></thead><tbody>${bk.map((b, i) => `<tr><td class="num"><b>${fmt(b.d)}</b> 03:00</td><td>Diário automático</td><td class="r num">${b.t} MB</td><td><span class="chip c-ok">Concluído</span></td><td><button class="btn sm" data-act="restaurar-bk" data-d="${fmt(b.d)}" ${bl}>${ico('undo')}Restaurar</button></td></tr>`).join('')}</tbody></table></div>
      <div class="card-body actions"><button class="btn" data-act="exportar" data-fmt="Dump SQL" ${bl}>${ico('download')}Exportar dump SQL</button><button class="btn" data-act="backup-agora" ${bl}>${ico('plus')}Fazer backup agora</button></div>`;
  } else if (t === 'armazenamento') {
    const bar = (n, uso, tot, un) => `<div class="stor"><div style="display:flex;justify-content:space-between;gap:8px"><b>${n}</b><span class="small num">${uso} de ${tot} ${un}</span></div><div class="progress" style="height:8px"><i style="width:${(parseFloat(String(uso).replace(',', '.')) / tot) * 100}%;background:var(--brand)"></i></div></div>`;
    corpo = `<div class="card-body" style="display:flex;flex-direction:column;gap:16px">${bar('Banco de dados', '0,31', 8, 'GB')}${bar('Evidências (arquivos)', '2,4', 100, 'GB')}${bar('Pareceres assinados (PDF)', '0,2', 100, 'GB')}
      <div><h3 style="margin-bottom:8px">Maiores tabelas</h3><div class="table-wrap"><table class="t"><thead><tr><th>Tabela</th><th class="r">Registros</th><th class="r">Tamanho</th></tr></thead><tbody>${[['audit_log', '48.210', '118 MB'], ['interacoes', '6.932', '41 MB'], ['itens_acompanhamento', '1.204', '9 MB'], ['evidencias', '2.877', '6 MB'], ['notificacoes', '9.540', '5 MB']].map(([a, b, c]) => `<tr><td class="mono">${a}</td><td class="r num">${b}</td><td class="r num">${c}</td></tr>`).join('')}</tbody></table></div><p class="small muted" style="margin-top:6px">A trilha de auditoria cresce sempre: é guardada por tempo indeterminado.</p></div></div>`;
  } else if (t === 'importacao') {
    corpo = `<div class="card-body" style="display:flex;flex-direction:column;gap:16px">${stepperImport()}
      <div class="callout warn">${ico('alert')}<p><b>Aguardando a planilha base da ASSCOIN.</b> O mapeamento de colunas será montado a partir do arquivo real. Nenhuma coluna será inventada.</p></div>
      <label class="dropzone" for="imp-file" style="padding:28px">${ico('upload')}<br>Arraste a planilha (CSV ou XLSX) ou clique para escolher<input type="file" id="imp-file" accept=".csv,.xlsx" data-act="importar" hidden></label>
      <p class="small muted">Etapas: leitura do arquivo, mapeamento de colunas, validação linha a linha (datas, órgão, área, SEI), pré-visualização com erros destacados e gravação em lote com registro na trilha.</p></div>`;
  } else if (t === 'logs') {
    const lg = [['13/11 10:00', 'aviso', 'Rotinas', 'Recalcular indicadores levou 12,7 s (limite 10 s).'], ['13/11 09:41', 'info', 'Assinatura', 'Parecer REL-2026-0010 enviado para assinatura de 3 responsáveis.'], ['13/11 07:05', 'info', 'Rotinas', 'Escalonamento: 2 itens em atraso, 4 avisos gerados.'], ['13/11 07:00', 'info', 'Rotinas', 'Alertas de prazo: 9 notificações geradas.'], ['13/11 03:00', 'info', 'Lixeira', '1 arquivo removido do Storage (prazo de 30 dias vencido).'], ['12/11 18:22', 'erro', 'Login', '5 tentativas erradas para cmendes@sedes.rj.gov.br. Usuário bloqueado por 15 min.'], ['12/11 16:20', 'info', 'Evidências', 'Arquivo enviado com SHA-256 registrado (DEM-2026-0041/02).']];
    const NV = { info: ['Informação', 'c-info'], aviso: ['Atenção', 'c-warn'], erro: ['Erro', 'c-crit'] };
    corpo = `<div class="table-wrap"><table class="t"><thead><tr><th>Quando</th><th>Nível</th><th>Origem</th><th>Mensagem</th></tr></thead><tbody>${lg.map(([q, n, o, m]) => `<tr><td class="num">${q}</td><td><span class="chip ${NV[n][1]}">${NV[n][0]}</span></td><td>${o}</td><td>${m}</td></tr>`).join('')}</tbody></table></div><div class="card-body"><p class="small muted">Registros técnicos de operação. As ações de negócio ficam na trilha de auditoria.</p></div>`;
  } else if (t === 'janela') {
    const hist = [['02/11/2026 20:00', '02/11/2026 20:40', 'Aplicação das migrations 011 e 012', 'Marcelo Teixeira'], ['18/10/2026 19:30', '18/10/2026 19:55', 'Atualização do plano do Supabase para Pro', 'Marcelo Teixeira']];
    corpo = `<div class="card-body cfg-list">
      ${linhaCfg('Modo manutenção agora', state.modoManut ? '<b style="color:var(--crit)">Ativo:</b> consultas liberadas, gravações bloqueadas.' : 'Desligado. O sistema está operando normalmente.', sw('m-modo', state.modoManut, !admin))}
      ${linhaCfg('Mensagem para os usuários', 'Aparece numa faixa vermelha no topo de todas as telas.', `<input id="mj-msg" value="Sistema em manutenção programada. Consultas liberadas; gravações bloqueadas." ${admin ? '' : 'disabled'} style="width:min(420px,100%)">`)}
      ${linhaCfg('Agendar uma janela', 'Os usuários recebem aviso no sino 24 horas antes.', `<input id="mj-ini" type="datetime-local" value="2026-11-20T20:00" ${admin ? '' : 'disabled'}><span class="small muted">até</span><input id="mj-fim" type="datetime-local" value="2026-11-20T21:00" ${admin ? '' : 'disabled'}><button class="btn sm primary" data-act="agendar-janela" ${bl}>Agendar</button>`)}
    </div><div class="card-head" style="border-top:1px solid var(--line)"><h2>Janelas anteriores</h2></div><div class="table-wrap"><table class="t"><thead><tr><th>Início</th><th>Fim</th><th>Motivo</th><th>Responsável</th></tr></thead><tbody>${hist.map((h) => `<tr><td class="num">${h[0]}</td><td class="num">${h[1]}</td><td>${h[2]}</td><td>${h[3]}</td></tr>`).join('')}</tbody></table></div>`;
  } else {
    const mig = ['001_extensoes_e_esquemas', '002_cadastros_areas_perfis', '003_trilha_e_exclusao_logica', '004_motor_de_acompanhamento', '005_status_e_transicoes', '006_prazos_alertas_prorrogacao', '007_checklists_e_relatorios', '008_assinaturas', '009_fase2_auditoria', '010_fase2_riscos', '011_politicas_rls', '012_rotinas_pg_cron'];
    corpo = `<div class="card-body cfg-list">${linhaCfg('Versão do sistema', 'Maquete de validação', '<span class="chip c-info plain">0.4.0</span>')}${linhaCfg('Banco de dados', 'Migrations aplicadas', `<span class="chip c-ok plain">${mig.length} de ${mig.length}</span>`)}</div><div class="table-wrap"><table class="t"><thead><tr><th>Migration</th><th>Aplicada em</th></tr></thead><tbody>${mig.map((m, i) => `<tr><td class="mono small">${m}.sql</td><td class="num">${fmt(addDias('2026-11-01', Math.floor(i / 2)))}</td></tr>`).join('')}</tbody></table></div>`;
  }
  return `${pageHead('Manutenção', 'Saúde do sistema, rotinas agendadas, backups, armazenamento, importação de dados, registros, versões e janelas de manutenção.')}
  ${admin ? '' : `<div class="callout info">${ico('lock')}<p>Você vê a manutenção em modo leitura. As ações técnicas são do administrador. A importação da planilha base pode ser feita pela ASSCOIN.</p></div>`}
  <div class="cfg-layout"><nav class="card cfg-nav" aria-label="Seções de manutenção">${tabs.map(([k, n]) => `<button data-act="man-tab" data-tab="${k}" class="${k === t ? 'on' : ''}" ${k === t ? 'aria-current="true"' : ''}>${n}</button>`).join('')}</nav><section class="card" style="min-width:0">${corpo}</section></div>`;
}

/* =========================================================================
   FAIXA DE NOTÍCIAS (estilo telejornal) com os principais destaques
   ========================================================================= */
function insights() {
  const u = eu();
  const vis = itensVisiveis(); const ab = vis.filter((i) => !isFinal(i));
  const out = [];
  const minhas = [];
  if (false) out.push({ sev: 'crit', cat: 'Sua assinatura', txt: `${plural(minhas.length, 'parecer aguarda', 'pareceres aguardam')} a sua assinatura: ${minhas.map((r) => r.id).join(', ')}`, link: `relatorio-${minhas[0].id}` });
  const venc = ab.filter((i) => situacao(i).cls === 'vencido').sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999'));
  if (venc.length) out.push({ sev: 'crit', cat: 'Prazos', txt: `${plural(venc.length, 'item vencido', 'itens vencidos')}. ${venc[0].area} está há ${situacao(venc[0]).txt.replace(' em atraso', '')} sem responder: ${venc[0].titulo}`, link: linkItem(venc[0]) });
  const av = ab.filter((i) => situacao(i).cls === 'avencer').sort((a, b) => (a.prazo || '9999').localeCompare(b.prazo || '9999'));
  if (av.length) out.push({ sev: 'warn', cat: 'Prazos', txt: `${av[0].area}: “${av[0].titulo}” ${situacao(av[0]).txt} (${fmt(av[0].prazo)})${av.length > 2 ? `. Outros ${av.length - 1} itens vencem nos próximos 5 dias` : av.length === 2 ? '. Outro item vence nos próximos 5 dias' : ''}`, link: linkItem(av[0]) });
  RELATORIOS.filter((r) => situacaoRel(r) === 'aguardando' && !r.substituidoPor).forEach((r) => out.push({ sev: diasAte(prazoSig(r)) < 0 ? 'crit' : 'warn', cat: 'Assinaturas', txt: `${r.id} aguarda ${r.sigs.length - sigsFeitas(r)} de ${r.sigs.length} assinaturas. Vez de ${USER[proximaSig(r).u].nome}, até ${fmt(prazoSig(r))}`, link: `relatorio-${r.id}` }));
  const ciencia = DEMANDAS.filter((d) => podeVerDemanda(d) && itensDaDemanda(d.n).filter((i) => !isFinal(i)).length && itensDaDemanda(d.n).filter((i) => !isFinal(i)).every((i) => i.status === 'consolidada'));
  if (ciencia.length) out.push({ sev: 'warn', cat: 'CHEGAB', txt: `${ciencia.map((d) => `DEM-2026-${d.n}`).join(', ')} ${ciencia.length > 1 ? 'aguardam' : 'aguarda'} a ciência da Chefia de Gabinete`, link: `demanda-${ciencia[0].n}` });
  const sc = ab.filter((i) => diasSemCiencia(i) >= CIENCIA_CFG.chefia);
  if (sc.length) out.push({ sev: 'warn', cat: 'Ciência', txt: `${plural(sc.length, 'item segue', 'itens seguem')} sem ciência da área há ${CIENCIA_CFG.chefia} dias ou mais (${sc.map((i) => i.area).join(', ')}). Chefia avisada`, link: linkItem(sc[0]) });
  const pr = PRORROGACOES.filter((p) => p.status === 'pendente');
  if (pr.length && ['ascoin', 'admin'].includes(u.papel)) out.push({ sev: 'warn', cat: 'Prorrogação', txt: `${plural(pr.length, 'pedido de prorrogação aguarda', 'pedidos de prorrogação aguardam')} decisão da ASSCOIN`, link: 'prorrogacoes' });
  const semP = DEMANDAS.filter((d) => podeVerDemanda(d) && !d.prazo).length;
  if (semP) out.push({ sev: 'warn', cat: 'Planilha', txt: `${semP} de ${DEMANDAS.length} processos estão sem prazo definido e nenhum tem data de entrada preenchida`, link: 'planilha' });
  const semM = DEMANDAS.filter((d) => podeVerDemanda(d) && !d.plan.macro).length;
  if (semM) out.push({ sev: 'info', cat: 'Planilha', txt: `${semM} processos (minutas de resolução) sem origem, macroprocesso e status preenchidos`, link: 'planilha' });
  const nc = APLICACOES.reduce((s, a) => s + contagem(a).nao_conforme, 0);
  out.push({ sev: 'info', cat: 'Conformidade', txt: `${nc} não conformidades apontadas em ${APLICACOES.length} checklists de convênios em 2026`, link: 'checklists' });
  const fin = vis.filter((i) => isFinal(i) && i.status !== 'cancelada');
  if (fin.length) out.push({ sev: 'ok', cat: 'Resultado', txt: `${Math.round((fin.filter((i) => i.status === 'atendida').length / fin.length) * 100)}% das recomendações encerradas foram atendidas`, link: 'painel' });
  const reinc = DEMANDAS.filter((d) => d.reinc && podeVerDemanda(d));
  const temaTop = Object.entries(reinc.reduce((m, d) => ({ ...m, [d.tema]: (m[d.tema] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0];
  if (reinc.length) out.push({ sev: 'info', cat: 'Reincidência', txt: `${plural(reinc.length, 'demanda repete tema', 'demandas repetem temas')} dos últimos 24 meses. Mais frequente: ${temaTop ? temaTop[0] : ''}`, link: 'demandas' });
  const dev = {}; vis.forEach((i) => { dev[i.area] = (dev[i.area] || 0) + i.devol; });
  const topDev = Object.entries(dev).sort((a, b) => b[1] - a[1])[0];
  if (topDev && topDev[1]) out.push({ sev: 'info', cat: 'Qualidade', txt: `${topDev[0]} lidera as devoluções para complementação no ano (${topDev[1]})`, link: 'pendencias' });
  return out;
}
const FLAG = { crit: 'Urgente', warn: 'Atenção', info: 'Destaque', ok: 'Destaque' };
function manchetes() { const ins = insights(); const top = ins.filter((x) => x.sev === 'crit' || x.sev === 'warn'); return top.length ? top : ins; }
function faixaNoticias(compacta = false) {
  if (!state.newsOn) return '';
  const ins = insights(); const mc = manchetes();
  if (!ins.length) return '';
  const h = mc[state.newsIdx % mc.length];
  const itens = ins.map((x) => `<a class="tk-i" href="#${x.link}"><b class="tk-cat ${x.sev}">${esc(x.cat)}</b>${esc(x.txt)}</a><span class="tk-sep" aria-hidden="true"></span>`).join('');
  if (compacta) return `<section class="news compacta" aria-label="Destaques do sistema"><div class="news-ticker"><span class="news-flag ${h.sev} mini">${FLAG[h.sev]}</span><div class="news-viewport"><div class="news-track"><div class="news-run">${itens}</div><div class="news-run" aria-hidden="true">${itens}</div></div></div><a class="news-mais" href="#painel">Painel</a></div></section>`;
  return `<section class="news" aria-label="Destaques do sistema" data-news>
    <div class="news-top">
      <span class="news-flag ${h.sev}" id="news-flag">${FLAG[h.sev]}</span>
      <a class="news-head" id="news-head" href="#${h.link}" aria-live="polite"><span class="news-kicker">${esc(h.cat)}</span><span class="news-title">${esc(h.txt)}</span></a>
      <div class="news-side"><span class="news-live"><i></i>Ao vivo</span><span class="news-time">01/12 · ${state.newsIdx % mc.length + 1}/${mc.length}</span>
        <button class="news-btn" data-act="news-prev" aria-label="Destaque anterior">‹</button><button class="news-btn" data-act="news-next" aria-label="Próximo destaque">›</button><button class="news-btn" data-act="news-off" aria-label="Ocultar faixa de notícias">${ico('x')}</button></div>
    </div>
    <div class="news-ticker"><span class="news-brand">SisControle</span><div class="news-viewport"><div class="news-track"><div class="news-run">${itens}</div><div class="news-run" aria-hidden="true">${itens}</div></div></div></div>
  </section>`;
}
function atualizarManchete() {
  const el = document.getElementById('news-head'); if (!el) return;
  const mc = manchetes(); const h = mc[state.newsIdx % mc.length];
  const fl = document.getElementById('news-flag'); fl.className = `news-flag ${h.sev}`; fl.textContent = FLAG[h.sev];
  el.href = `#${h.link}`; el.innerHTML = `<span class="news-kicker">${esc(h.cat)}</span><span class="news-title">${esc(h.txt)}</span>`;
  const t = document.querySelector('.news-time'); if (t) t.textContent = `01/12 · ${state.newsIdx % mc.length + 1}/${mc.length}`;
}
setInterval(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const n = document.querySelector('[data-news]');
  if (!n || n.matches(':hover') || n.contains(document.activeElement)) return;
  state.newsIdx++; atualizarManchete();
}, 7000);

/* =========================================================================
   COMO FUNCIONA A ASSINATURA (página explicativa)
   ========================================================================= */
function viewComoAssina() {
  const passos = [
    ['Concluir o checklist', 'A ASSCOIN responde todos os itens. Não conforme e com ressalva exigem justificativa.', `<div class="mm"><div class="mm-r"><span>Item 6</span><i class="mm-ok">Conforme</i></div><div class="mm-r"><span>Item 7</span><i class="mm-nc">Não conforme</i></div><div class="mm-r"><span>Item 8</span><i class="mm-na">Não se aplica</i></div><div class="mm-btn">Gerar parecer</div></div>`],
    ['Escolher os responsáveis', 'Quem gera o parecer monta a lista: uma ou várias pessoas, cada uma com um papel.', `<div class="mm"><div class="mm-p"><span class="av sm">JP</span><span>Juliana · <b>Elaborou</b></span></div><div class="mm-p"><span class="av sm">RA</span><span>Roberto · <b>Revisou</b></span></div><div class="mm-p"><span class="av sm">FL</span><span>Fernanda · <b>Ciência</b></span></div><div class="mm-add">+ Adicionar responsável</div></div>`],
    ['Pendências e avisos', 'As não conformidades viram pendências para a área. Cada responsável recebe um aviso no sino.', `<div class="mm"><div class="mm-n">${ico('bell')}<span>Você foi indicado para assinar o <b>REL-2026-0012</b> (Revisou).</span></div><div class="mm-n">${ico('list')}<span>Nova pendência para <b>COCON</b>: item 7.</span></div></div>`],
    ['Assinar com a senha', 'Cada pessoa abre o parecer e digita a própria senha de novo. O sistema registra data, hora e IP.', `<div class="mm"><div class="mm-l">Senha</div><div class="mm-in">••••••••••</div><div class="mm-btn">Assinar</div><div class="mm-s">Data, hora e IP serão registrados.</div></div>`],
    ['Parecer completo', 'Com a última assinatura, o sistema gera o PDF final e calcula o hash SHA-256 do arquivo.', `<div class="mm mm-doc"><div class="mm-lines"><i></i><i></i><i class="s"></i></div><div class="mm-sg"><span>✓ Juliana</span><span>✓ Roberto</span><span>✓ Fernanda</span></div><div class="mm-qr"></div></div>`],
    ['Qualquer pessoa confere', 'O código e o QR code no rodapé levam à página pública, que mostra só autenticidade, data e signatários.', `<div class="mm"><div class="mm-v">${ico('checkc')}<b>Documento autêntico</b></div><div class="mm-code">SEDES-G6H8-7LJC-Q5V2</div><div class="mm-s">3 signatários · 13/11/2026</div></div>`],
  ];
  const L = [100, 290, 480, 670];
  const msgs = [[0, 1, 'Clica em “Assinar” e digita a senha', false], [1, 2, 'Envia a senha e o nº do parecer (conexão segura)', false], [2, 3, 'Confere a senha e se a pessoa é responsável pendente', false], [3, 2, 'Confirmado', true], [2, 3, 'Grava a assinatura: login, nome, papel, data, hora e IP', false], [2, 2, 'Se for a última: gera o PDF final e o SHA-256', false], [2, 3, 'Grava o PDF e o hash; a trilha registra o evento', false], [2, 1, 'Assinatura confirmada', true], [1, 0, 'Mostra “2 de 3” ou “Assinado”', true]];
  const H = 70 + msgs.length * 42 + 20;
  let svg = ['Responsável', 'Sistema (navegador)', 'Servidor (função assinar)', 'Banco de dados'].map((n, i) => `<rect x="${L[i] - 82}" y="8" width="164" height="34" rx="6" class="sq-box"/><text x="${L[i]}" y="30" text-anchor="middle" class="sq-h">${n}</text><line x1="${L[i]}" x2="${L[i]}" y1="42" y2="${H - 8}" class="sq-life"/>`).join('');
  msgs.forEach(([a, b, t, dash], k) => {
    const y = 76 + k * 42;
    if (a === b) { svg += `<rect x="${L[a] - 88}" y="${y - 16}" width="176" height="30" rx="5" class="sq-self"/><text x="${L[a]}" y="${y + 3}" text-anchor="middle" class="sq-t">${k + 1}. ${t.replace('Se for a última: ', 'Última? ')}</text>`; return; }
    const x1 = L[a] + (b > a ? 4 : -4); const x2 = L[b] + (b > a ? -6 : 6);
    svg += `<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" class="sq-arrow ${dash ? 'dash' : ''}" marker-end="url(#seta)"/><text x="${(L[a] + L[b]) / 2}" y="${y - 7}" text-anchor="middle" class="sq-t">${k + 1}. ${t}</text>`;
  });
  return `${pageHead('Como funciona a assinatura', 'Assinatura eletrônica simples (Lei 14.063/2020) dos pareceres de checklist, com um ou mais responsáveis.', `<a class="btn primary" href="#relatorio-REL-2026-0010">${ico('pen')}Ver um parecer aguardando assinatura</a>`, '<a href="#configuracoes">Configurações</a> / Assinatura eletrônica')}
  <section class="card"><div class="card-head"><h2>O passo a passo</h2><span class="hint">6 etapas</span></div><div class="card-body"><ol class="steps">${passos.map(([t, d, m], i) => `<li class="step"><div class="step-n">${i + 1}</div><div class="step-ill" aria-hidden="true">${m}</div><b>${t}</b><p class="small sec">${d}</p></li>`).join('')}</ol></div></section>
  <div class="grid g-main">
    <section class="card"><div class="card-head"><h2>O que acontece por trás</h2><span class="hint">A cada assinatura</span></div><div class="card-body"><div class="table-wrap"><svg class="seq" viewBox="0 0 770 ${H}" role="img" aria-label="Sequência da assinatura entre responsável, sistema, servidor e banco de dados"><defs><marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="sq-head"/></marker></defs>${svg}</svg></div></div></section>
    <div class="grid" style="align-content:start">
      <section class="card"><div class="card-head"><h2>O que fica registrado</h2></div><div class="table-wrap"><table class="t"><tbody>${[['Quem', 'Login, nome, cargo e papel (Elaborou, Revisou, Aprovou, Ciência)'], ['Quando', 'Data e hora do servidor, não do computador da pessoa'], ['De onde', 'Endereço IP e navegador'], ['O quê', 'Parecer, código de verificação e hash SHA-256 do PDF final'], ['Histórico', 'Evento na trilha de auditoria, sem possibilidade de edição']].map(([a, b]) => `<tr><td><b>${a}</b></td><td class="sec">${b}</td></tr>`).join('')}</tbody></table></div></section>
      <section class="card"><div class="card-head"><h2>Regras</h2></div><div class="card-body"><ul class="rules">
        <li>Só assina quem está na lista de responsáveis, e só com a própria senha.</li>
        <li>Enquanto faltar assinatura, o parecer fica “Aguardando assinaturas (x de y)”.</li>
        <li>A ordem é sequencial: Elaborou → Revisou → Aprovou. Cada um tem 3 dias para assinar (ajustável).</li>
        <li>Quem não concorda pode recusar com motivo; o parecer volta para ajuste e sai em nova versão.</li>
        <li>Dá para incluir, remover ou substituir responsáveis (férias, afastamento) até a última assinatura.</li>
        <li>As pendências das não conformidades nascem quando o parecer é gerado.</li>
        <li>Depois de completo, o parecer não muda nem pode ser excluído. Uma correção gera um parecer substituto.</li>
        <li>Fora do escopo: gov.br e certificado ICP-Brasil.</li>
      </ul></div></section>
    </div>
  </div>`;
}

const stepperImport = () => `<div class="flow">${['Enviar arquivo', 'Mapear colunas', 'Validar', 'Pré-visualizar', 'Gravar'].map((n, i) => `<div class="st ${i === 0 ? 'cur' : ''}"><span class="b">${i + 1}</span>${n}</div>`).join('')}</div>`;

function viewAuditoria() {
  return `${pageHead('Auditoria interna', 'Fase 2. As tabelas já nascem no banco do MVP para evitar retrabalho.')}
  <div class="callout info">${ico('lock')}<p>Trabalhos em andamento ficam <b>restritos à equipe de auditoria</b> (Art. 11, §1º). Nem o administrador nem a ASSCOIN os enxergam.</p></div>
  <div class="grid g-2">
    <section class="card"><div class="card-head"><h2>Estrutura proposta do achado</h2><span class="hint">Base: Manual de Auditoria da CGE</span></div><div class="table-wrap"><table class="t"><tbody>
      <tr><td><b>Critério</b></td><td class="sec">O que deveria ser: norma, contrato, boa prática</td></tr>
      <tr><td><b>Condição</b></td><td class="sec">O que foi encontrado, com fatos e números</td></tr>
      <tr><td><b>Causa</b></td><td class="sec">Por que a diferença aconteceu</td></tr>
      <tr><td><b>Efeito</b></td><td class="sec">Consequência real ou potencial (risco, dano, ineficiência)</td></tr>
      <tr><td><b>Evidência</b></td><td class="sec">Papéis de trabalho e anexos que sustentam o achado</td></tr>
      <tr><td><b>Manifestação do auditado</b></td><td class="sec">Resposta da área ao relatório preliminar</td></tr>
      <tr><td><b>Recomendação</b></td><td class="sec">Vira item de acompanhamento com prazo e área</td></tr>
    </tbody></table></div></section>
    <section class="card"><div class="card-head"><h2>Etapas de um trabalho</h2></div><div class="card-body">${['Planejamento', 'Execução e papéis de trabalho', 'Relatório preliminar', 'Manifestação do auditado', 'Relatório final', 'Monitoramento das recomendações'].map((s, i) => `<div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--line)"><span class="mono muted">${String(i + 1).padStart(2, '0')}</span><span>${s}</span></div>`).join('')}</div></section>
  </div>`;
}
function viewRiscos() {
  const cont = { '5-4': 1, '4-4': 2, '4-3': 1, '3-4': 1, '3-3': 3, '2-3': 2, '3-2': 2, '2-2': 4, '1-2': 2, '2-1': 1 };
  const nivel = (p, i) => p * i;
  const cor = (n) => (n >= 15 ? 'var(--crit-mark)' : n >= 8 ? 'var(--serious)' : n >= 4 ? 'var(--warn-mark)' : 'var(--ok-mark)');
  let g = '';
  for (let p = 5; p >= 1; p--) { g += `<div class="ax">${p}</div>`; for (let i = 1; i <= 5; i++) { const c = cont[`${p}-${i}`] || ''; g += `<div class="cell" style="background:${cor(nivel(p, i))};opacity:${c ? 1 : .35}" data-tip="${esc(`Probabilidade ${p} × Impacto ${i} = ${nivel(p, i)}|${c || 0} risco(s)`)}">${c}</div>`; } }
  g += '<div></div>' + [1, 2, 3, 4, 5].map((i) => `<div class="ax">${i}</div>`).join('');
  return `${pageHead('Riscos e controles', 'Fase 2. Metodologia sugerida com base na ISO 31000 e no COSO, a validar quando a política de riscos for aprovada.')}
  <div class="grid g-2">
    <section class="card"><div class="card-head"><h2>Mapa de calor — risco residual</h2><span class="hint">Exemplo ilustrativo</span></div><div class="card-body"><div class="heat" role="img" aria-label="Mapa de calor 5 por 5 de probabilidade e impacto">${g}</div>
      <p class="small muted" style="margin-top:8px">Linhas: probabilidade (1–5). Colunas: impacto (1–5).</p>
      <div class="legend" style="margin-top:8px"><span><i style="background:var(--ok-mark)"></i>Baixo 1–3</span><span><i style="background:var(--warn-mark)"></i>Médio 4–6</span><span><i style="background:var(--serious)"></i>Alto 8–12</span><span><i style="background:var(--crit-mark)"></i>Extremo 15–25</span></div></div></section>
    <section class="card"><div class="card-head"><h2>Como entra no motor</h2></div><div class="card-body" style="display:flex;flex-direction:column;gap:10px">
      <p class="sec">Cada risco é avaliado no nível inerente e, depois dos controles, no residual. Risco residual <b>alto ou extremo</b> sem plano de tratamento gera automaticamente um item de acompanhamento para a área dona do processo.</p>
      <p class="sec">Categorias sugeridas: estratégico, operacional, conformidade, orçamentário-financeiro, integridade e imagem. Faixas, escala e categorias ficam em tabela.</p></div></section>
  </div>`;
}

function semAcesso() {
  return `<div class="card"><div class="empty"><h2 style="margin-bottom:6px">Sem acesso a este registro</h2><p>O seu perfil não tem permissão para ver este conteúdo (regra de acesso por área ou registro restrito).</p><p style="margin-top:12px"><a class="btn" href="#inicio">Voltar ao início</a></p></div></div>`;
}

/* ---------- Telas públicas ---------- */
function viewLogin() {
  return `<div class="public"><form class="public-card" data-form="login" novalidate>
    <div class="public-brand">${LOGO_RJ}<div><div class="eyebrow">Governo do Estado do Rio de Janeiro</div><h1 style="font-size:1.25rem">SisControle SEDES</h1><p class="small muted">Controle Interno e Auditoria</p></div></div>
    <label class="field"><span>E-mail institucional</span><input id="l-email" type="email" autocomplete="username" value="${esc(eu().email)}" required></label>
    <label class="field"><span>Senha</span><input id="l-senha" type="password" autocomplete="current-password" value="••••••••••" required></label>
    <button class="btn primary" type="submit" style="justify-content:center;height:40px">Entrar</button>
    <a href="#login" class="small" data-act="esqueci" style="text-align:center">Esqueci a senha</a>
    <p class="small muted" style="text-align:center">Acesso restrito a servidores da SEDES. Órgãos externos não têm acesso.</p>
  </form></div>`;
}
function viewPrimeiroAcesso() {
  return `<div class="public"><form class="public-card" data-form="troca" novalidate>
    <div class="public-brand">${LOGO_RJ}<div><div class="eyebrow">Primeiro acesso</div><h1 style="font-size:1.25rem">Crie a sua senha</h1></div></div>
    <p class="sec small">A senha provisória foi definida pelo administrador. Para continuar, crie uma senha pessoal.</p>
    <label class="field"><span>Nova senha</span><input id="t-1" type="password" autocomplete="new-password" required minlength="10"><span class="help">Mínimo de 10 caracteres, com letras e números.</span></label>
    <label class="field"><span>Repita a nova senha</span><input id="t-2" type="password" autocomplete="new-password" required></label>
    <p class="small" id="t-erro" style="color:var(--crit)" hidden></p>
    <button class="btn primary" type="submit" style="justify-content:center;height:40px">Salvar e entrar</button>
  </form></div>`;
}
function viewVerificar() {
  const cod = (state.verificar || RELATORIOS[0].codigo).trim().toUpperCase();
  const r = RELATORIOS.find((x) => x.codigo === cod);
  const a = !r && ASSINATURAS.find((x) => x.codigo === cod);
  const sigs = r ? r.sigs.map((s) => ({ nome: USER[s.u].nome, cargo: USER[s.u].cargo, papel: s.papel, em: s.em })) : a ? [{ nome: a.nome, cargo: a.cargo, papel: 'Signatário', em: a.em }] : [];
  const completo = sigs.length && sigs.every((s) => s.em);
  const tipo = r ? `Parecer de conformidade ${r.id} (checklist CHK-2026-${r.apl})` : a ? a.tipo : '';
  const hash = r ? r.hash : a ? a.hash : null;
  return `<div class="public"><div class="public-card wide">
    <div class="public-brand">${LOGO_RJ}<div><div class="eyebrow">Governo do Estado do Rio de Janeiro · SEDES</div><h1 style="font-size:1.2rem">Verificação de documento</h1></div></div>
    <form class="filters" data-form="verificar" novalidate><label class="field" style="flex:1"><span>Código de verificação</span><input id="v-cod" class="mono" value="${esc(cod)}" placeholder="SEDES-XXXX-XXXX-XXXX"></label><button class="btn primary" type="submit">Verificar</button></form>
    ${sigs.length ? `${completo ? `<div class="verify-ok">${ico('checkc')}<div><b>Documento autêntico</b><div class="small">Assinatura eletrônica simples (Lei 14.063/2020)</div></div></div>` : `<div class="callout warn">${ico('clock')}<p><b>Documento válido, com assinaturas pendentes.</b> A versão final ainda não foi emitida.</p></div>`}
    <dl class="dl"><div style="grid-column:1/-1"><dt>Documento</dt><dd>${esc(tipo)}</dd></div><div style="grid-column:1/-1"><dt>Hash SHA-256</dt><dd class="mono small">${hash ? hash.slice(0, 32) + '…' : 'Gerado após a última assinatura'}</dd></div></dl>
    <div class="siglist">${sigs.map((s) => `<div class="sigrow"><span class="av ${s.em ? 'ok' : 'pend'}">${iniciais(s.nome)}</span><div><b>${esc(s.nome)}</b><div class="small muted">${esc(s.papel)} · ${esc(s.cargo)}</div><div class="small" style="color:${s.em ? 'var(--ok)' : 'var(--warn)'}">${s.em ? `Assinou em ${fmt(s.em.slice(0, 10))} às ${s.em.slice(11, 16)}` : 'Assinatura pendente'}</div></div></div>`).join('')}</div>
    ${completo ? '<label class="dropzone" for="v-file">' + ico('upload') + ' Para conferir a integridade, solte aqui o PDF que você recebeu. O arquivo não sai do seu computador.<input id="v-file" type="file" accept="application/pdf" data-act="conferir-pdf" hidden></label><p class="small" id="v-res"></p>' : ''}` : `<div class="callout crit">${ico('alert')}<p>Código não encontrado. Confira os caracteres e tente de novo.</p></div>`}
    <p class="small muted">Esta página confirma apenas autenticidade, data e signatários. O conteúdo do documento não é exibido.</p>
    <a class="small" href="#checklists">← Voltar à maquete</a>
  </div></div>`;
}

/* =========================================================================
   MODAIS, TOASTS E AÇÕES
   ========================================================================= */
function toast(msg, i = 'checkc') {
  const el = document.createElement('div');
  el.className = 'toast'; el.innerHTML = `${ico(i)}<span>${msg}</span>`;
  document.getElementById('toasts').appendChild(el);
  setTimeout(() => el.remove(), 3800);
}
function modal({ title, sub = '', body, ok = 'Confirmar', okClass = 'primary', wide = false, onOk }) {
  fecharModal();
  const ov = document.createElement('div');
  ov.className = 'overlay'; ov.id = 'overlay';
  ov.innerHTML = `<form class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="m-title" novalidate>
    <div class="modal-head"><div><h2 id="m-title">${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button type="button" class="icon-btn" data-act="fechar" aria-label="Fechar">${ico('x')}</button></div>
    <div class="modal-body">${body}</div>
    <div class="modal-foot"><button type="button" class="btn" data-act="fechar">${ok ? 'Cancelar' : 'Fechar'}</button>${ok ? `<button type="submit" class="btn ${okClass}">${ok}</button>` : ''}</div></form>`;
  document.body.appendChild(ov);
  const f = ov.querySelector('form');
  f.addEventListener('submit', async (e) => { e.preventDefault(); const r = await onOk?.(f); if (r !== false) fecharModal(); });
  ov.addEventListener('click', (e) => { if (e.target === ov) fecharModal(); });
  setTimeout(() => f.querySelector('input:not([type=hidden]),textarea,select')?.focus(), 30);
}
function fecharModal() { document.getElementById('overlay')?.remove(); }
const erroCampo = (f, sel, msg) => { const el = f.querySelector(sel); el.setCustomValidity(msg); el.reportValidity(); el.addEventListener('input', () => el.setCustomValidity(''), { once: true }); return false; };

function registrar(it, ev, novoStatus) {
  trilhar('itens_acompanhamento', it.numero, 'UPDATE', ev.t, novoStatus ? { status: it.status } : null, novoStatus ? { status: novoStatus } : { comentario: ev.txt || ev.t });
  it.extra.push({ when: iso(HOJE), who: `${eu().nome} · ${eu().area}`, ...ev });
  if (novoStatus) it.status = novoStatus;
}

const ACOES = {
  menu: () => document.getElementById('sidebar').classList.toggle('open'),
  fechar: fecharModal,
  'pend-tab': (el) => { state.pendTab = el.dataset.tab; render(); },
  'ck-tab': (el) => { state.ckTab = el.dataset.tab; render(); },
  'adm-tab': (el) => { state.admTab = el.dataset.tab; render(); },
  'rel-tipo': (el) => { state.relTipo = el.dataset.tab; render(); },
  lad: (el) => { const k = el.dataset.key; if (state.ladAberto.has(k)) state.ladAberto.delete(k); else state.ladAberto.add(k); render(); },
  'add-widget': () => catalogoWidgets(),
  'w-add': (el) => { const w = CATALOGO.find((x) => x.k === el.dataset.k); state.extraW.push(w.k); fecharModal(); render(); toast(`Widget “${w.nome}” adicionado ao painel.`, 'plus'); },
  'w-mov': (el) => { const a = state.extraW; const i = a.indexOf(el.dataset.k); const j = i + +el.dataset.d; [a[i], a[j]] = [a[j], a[i]]; render(); },
  'menu-exp': () => { state.menuExp = !state.menuExp; try { localStorage.setItem('sisc_menu', state.menuExp ? '1' : '0'); } catch (e) { /* sem armazenamento */ } render(); },
  'ctx-tg': () => { state.ctxAberto = !state.ctxAberto; render(); },
  'w-rem': (el) => { state.extraW = state.extraW.filter((k) => k !== el.dataset.k); render(); toast('Widget removido do painel.', 'x'); },
  'ag-tipo': (el) => { const k = el.dataset.k; if (state.ag.tipos.has(k)) state.ag.tipos.delete(k); else state.ag.tipos.add(k); render(); },
  'ag-mes': (el) => { const [a, m] = state.ag.mes.split('-').map(Number); const d = new Date(a, m - 1 + +el.dataset.d, 1); state.ag.mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; render(); },
  'ag-hoje': () => { state.ag.mes = iso(HOJE).slice(0, 7); render(); },
  'ag-vista': (el) => { state.ag.vista = el.dataset.v; render(); },
  'ag-limpar': () => { Object.assign(state.ag, { tipos: new Set(['item', 'orgao', 'monit', 'checklist', 'assin', 'prorrog', 'escal', 'receb']), org: '', area: '', sit: '', meus: false }); render(); },
  'novo-perfil': () => {
    const marcar = (b) => BASE_PERMS[b].map((i) => `<span class="wchip">${PERMS[i]}</span>`).join('');
    modal({ title: 'Novo perfil de acesso', sub: 'Parte de um perfil-base e ajusta o que a pessoa pode fazer.', ok: 'Criar perfil', wide: true,
      body: `<div class="form-grid"><label class="field"><span>Nome do perfil</span><input id="np-n" placeholder="Ex.: Apoio da ASSCOIN" required></label><label class="field"><span>Baseado em</span><select id="np-b">${Object.entries(PAPEIS).map(([k, v]) => `<option value="${k}" ${k === 'ascoin' ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
        <label class="field"><span>O que a pessoa enxerga</span><select id="np-e">${ESCOPOS.map((x) => `<option>${x}</option>`).join('')}</select></label><label class="field" style="flex-direction:row;align-items:center;gap:8px;align-self:end"><input type="checkbox" id="np-r" style="height:auto"><span>Pode ver itens restritos</span></label>
        <label class="field full"><span>Descrição</span><input id="np-d" placeholder="Para que serve este perfil"></label></div>
        <div class="field"><span>O que o perfil pode fazer (vem do perfil-base)</span><div class="wchips" id="np-perms">${marcar('ascoin')}</div></div>
        <div class="callout info">${ico('info')}<p>Para manter a segurança simples, o perfil novo herda as ações do perfil-base. Mudam só o nome, o alcance (o que a pessoa enxerga) e o acesso a itens restritos.</p></div>`,
      onOk: (f) => { const n = f.querySelector('#np-n').value.trim(); if (!n) return erroCampo(f, '#np-n', 'Dê um nome ao perfil.'); if ([...Object.values(PAPEIS), ...PERFIS_CUSTOM.map((x) => x.nome)].includes(n)) return erroCampo(f, '#np-n', 'Já existe um perfil com esse nome.'); const b = f.querySelector('#np-b').value; const perms = BASE_PERMS[b]; PERFIS_CUSTOM.push({ nome: n, base: b, escopo: f.querySelector('#np-e').value, perms, custom: true, restrito: f.querySelector('#np-r').checked }); trilhar('perfis_acesso', n, 'INSERT', 'Criou um perfil de acesso', null, { perfil_base: PAPEIS[b], alcance: f.querySelector('#np-e').value }); render(); toast(`Perfil “${n}” criado.`, 'users'); } });
    document.getElementById('np-b').addEventListener('change', (e) => { document.getElementById('np-perms').innerHTML = marcar(e.target.value); const sel = document.getElementById('np-e'); sel.value = ESCOPO_BASE[e.target.value]; });
  },
  'nova-visao': () => toast('Nova visão: um painel em branco para montar com widgets (simulação).', 'info'),
  'w-refresh': () => toast('Widget atualizado.', 'refresh'),
  'w-more': () => toast('Opções do widget: exportar, tela cheia, remover (simulação).', 'info'),
  refresh: () => { render(); toast('Dados atualizados.', 'refresh'); },
  ajuda: () => toast('Atalho: tecle / para buscar. Passe o mouse nos gráficos para ver os valores.', 'info'),
  'perfil-pop': () => abrirPerfil(),
  'resumo-sei': () => {
    const ab = ITENS.filter((i) => !isFinal(i) && COM_AREA.has(i.status));
    const areas = [...new Set(ab.map((i) => i.area))].sort();
    const txt = `RESUMO DIÁRIO DE PENDÊNCIAS — ${fmt(iso(HOJE))}\nAssessoria de Controle Interno (ASSCOIN) · SisControle SEDES\n\n${areas.map((a) => { const its = ab.filter((i) => i.area === a).sort((x, y) => (x.prazo || '9999').localeCompare(y.prazo || '9999')); return `${a} — ${AREA[a]?.nome || ''} (ponto focal: ${PONTO_FOCAL[a] || '—'})\n${its.map((i) => `  • ${i.numero} · ${i.titulo} · prazo ${fmt(i.prazo)} (${situacao(i).txt})`).join('\n')}`; }).join('\n\n')}\n\nTotal: ${ab.length} itens com prazo correndo nas áreas, ${ab.filter((i) => situacao(i).cls === 'vencido').length} vencidos.`;
    modal({ title: 'Resumo do dia para o SEI', sub: 'Texto pronto para despacho no processo de acompanhamento. Alcança quem não entra no sistema.', ok: '', wide: true, body: `<pre class="json" id="rs-txt" style="max-height:52vh;overflow:auto">${esc(txt)}</pre><div class="actions"><button type="button" class="btn primary" data-act="copiar-resumo">${ico('file')}Copiar texto</button></div>` });
  },
  'copiar-resumo': () => { const el = document.getElementById('rs-txt'); navigator.clipboard?.writeText(el.textContent).then(() => toast('Resumo copiado. Cole no despacho do SEI.', 'check')).catch(() => { const r = document.createRange(); r.selectNodeContents(el); getSelection().removeAllRanges(); getSelection().addRange(r); toast('Texto selecionado. Use Ctrl+C para copiar.', 'info'); }); },
  'trocar-senha': () => { fecharPerfil(); modal({ title: 'Trocar senha', ok: 'Salvar nova senha', body: '<label class="field"><span>Senha atual</span><input id="ts-a" type="password" autocomplete="current-password"></label><label class="field"><span>Nova senha</span><input id="ts-n" type="password" autocomplete="new-password"><span class="help">Mínimo de 10 caracteres, com letras e números.</span></label><label class="field"><span>Repita a nova senha</span><input id="ts-r" type="password" autocomplete="new-password"></label>', onOk: (f) => { const n = f.querySelector('#ts-n').value; if (!f.querySelector('#ts-a').value) return erroCampo(f, '#ts-a', 'Digite a senha atual.'); if (n.length < 10 || !/\d/.test(n) || !/[a-z]/i.test(n)) return erroCampo(f, '#ts-n', 'Mínimo de 10 caracteres, com letras e números.'); if (n !== f.querySelector('#ts-r').value) return erroCampo(f, '#ts-r', 'As senhas não são iguais.'); eu().troca = false; trilhar('perfis', eu().nome, 'UPDATE', 'Trocou a própria senha', null, { deve_trocar_senha: false }); toast('Senha alterada.', 'lock'); } }); },
  'cfg-tab': (el) => { location.hash = `configuracoes-${el.dataset.tab}`; },
  'man-tab': (el) => { location.hash = `manutencao-${el.dataset.tab}`; },
  tema: (el) => { state.tema = el.dataset.v; document.documentElement.dataset.tema = state.tema; try { localStorage.setItem('sisc_tema', state.tema); } catch (e) { /* sem armazenamento */ } render(); toast(`Tema ${{ institucional: 'institucional', claro: 'claro', escuro: 'escuro' }[state.tema]} aplicado.`, { institucional: 'landmark', claro: 'sun', escuro: 'moon' }[state.tema]); },
  toggle: (el) => {
    if (el.id.startsWith('ra-on-')) { const r = TIPOS_PROC[+el.id.slice(6)]; r.ativo = el.checked; trilhar('regras_abertura', r.nome, 'UPDATE', `${el.checked ? 'Ativou' : 'Desativou'} a abertura automática de checklists`, { ativo: !el.checked }, { ativo: el.checked }); toast(`Abertura automática ${el.checked ? 'ativada' : 'desativada'} para ${r.nome}.`, 'refresh'); return; }
    if (el.id === 's-recusa') { ASSIN_CFG.recusa = el.checked; toast(el.checked ? 'Recusa com motivo permitida.' : 'Recusa desativada.', 'pen'); return; }
    if (el.id === 'a-news') { state.newsOn = el.checked; toast(el.checked ? 'Faixa de notícias ativada no painel.' : 'Faixa de notícias oculta.', 'info'); return; }
    if (el.id === 'm-modo') { if (el.checked) { el.checked = false; modal({ title: 'Ativar modo manutenção', sub: 'Todos os usuários verão um aviso e as gravações ficam bloqueadas.', ok: 'Ativar', okClass: 'danger', body: '<label class="field"><span>Mensagem para os usuários</span><textarea id="mm-msg">Sistema em manutenção programada. Consultas liberadas; gravações bloqueadas até o fim da janela.</textarea></label><label class="field"><span>Previsão de término</span><input id="mm-fim" type="time" value="20:00"></label>', onOk: () => { state.modoManut = true; trilhar('parametros', 'modo_manutencao', 'UPDATE', 'Ativou o modo manutenção', { modo_manutencao: false }, { modo_manutencao: true }); render(); toast('Modo manutenção ativado.', 'wrench'); } }); } else { state.modoManut = false; trilhar('parametros', 'modo_manutencao', 'UPDATE', 'Desativou o modo manutenção', { modo_manutencao: true }, { modo_manutencao: false }); render(); toast('Modo manutenção desativado.', 'wrench'); } return; }
    toast('Alteração salva e registrada na trilha.', 'check');
  },
  'cfg-salvo': () => toast('Alteração salva e registrada na trilha (simulação).', 'check'),
  'novo-usuario': () => modal({ title: 'Novo usuário', sub: 'O usuário recebe uma senha provisória e é obrigado a trocá-la no primeiro acesso.', ok: 'Criar usuário', wide: true,
    body: `<div class="form-grid"><label class="field full"><span>Nome completo</span><input id="nu-n" required></label><label class="field"><span>E-mail institucional</span><input id="nu-e" type="email" placeholder="nome@sedes.rj.gov.br" required></label><label class="field"><span>Cargo</span><input id="nu-c" placeholder="Ex.: Analista de Controle Interno"></label>
      <label class="field"><span>Perfil de acesso</span><select id="nu-p">${Object.entries(PAPEIS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}${PERFIS_CUSTOM.map((p, i) => `<option value="c:${i}">${esc(p.nome)} (personalizado)</option>`).join('')}</select></label><label class="field"><span>Área</span><select id="nu-a">${AREAS.map((a) => `<option>${a.sigla}</option>`).join('')}</select></label>
      <label class="field full" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="nu-r" style="height:auto"><span>Pode ver itens restritos</span></label></div>`,
    onOk: (f) => {
      const nome = f.querySelector('#nu-n').value.trim(); const email = f.querySelector('#nu-e').value.trim().toLowerCase();
      if (!nome) return erroCampo(f, '#nu-n', 'Informe o nome.');
      if (!/^[^@\s]+@[^@\s]+\.[a-z.]+$/.test(email)) return erroCampo(f, '#nu-e', 'Informe um e-mail válido.');
      if (USERS.some((x) => x.email === email)) return erroCampo(f, '#nu-e', 'Já existe um usuário com este e-mail.');
      const pv = f.querySelector('#nu-p').value; const custom = pv.startsWith('c:') ? PERFIS_CUSTOM[+pv.slice(2)] : null;
      const id = `u${100 + USERS.length}`;
      const nu = { id, nome, papel: custom ? custom.base : pv, perfilNome: custom ? custom.nome : undefined, area: f.querySelector('#nu-a').value, cargo: f.querySelector('#nu-c').value.trim() || (custom ? custom.nome : PAPEIS[pv]), email, ativo: true, troca: true, restrito: f.querySelector('#nu-r').checked };
      USERS.push(nu); USER[id] = nu; SWITCH.push(id);
      trilhar('perfis', nome, 'INSERT', 'Criou o usuário com troca de senha obrigatória', null, { papel: nu.papel, area: nu.area, deve_trocar_senha: true });
      const alfa = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'; const senha = Array.from({ length: 12 }, () => alfa[Math.floor(Math.random() * alfa.length)]).join('');
      render();
      setTimeout(() => modal({ title: 'Usuário criado', sub: `${nome} · ${custom ? custom.nome : PAPEIS[pv]} · ${nu.area}`, ok: '', body: `<div class="note"><div class="eyebrow">Senha provisória</div><div class="code-big" id="nu-senha">${senha}</div><p class="small muted" style="margin-top:6px">Entregue a senha por canal seguro. No primeiro acesso, o sistema obriga a troca. Ela não fica visível de novo.</p></div><div class="actions"><button type="button" class="btn" data-act="copiar-senha">${ico('file')}Copiar senha</button></div><p class="small muted">Para ver o sistema como essa pessoa, escolha o nome em “Visão”, no alto.</p>` }), 0);
    } }),
  'copiar-senha': () => { const t = document.getElementById('nu-senha')?.textContent || ''; navigator.clipboard?.writeText(t).then(() => toast('Senha copiada.', 'check')).catch(() => { const r = document.createRange(); r.selectNodeContents(document.getElementById('nu-senha')); getSelection().removeAllRanges(); getSelection().addRange(r); toast('Senha selecionada. Use Ctrl+C para copiar.', 'info'); }); },
  rodar: (el) => { const r = ROTINAS.find((x) => x.id === el.dataset.id); r.ult = `13/11 ${agoraTxt().slice(11)}`; r.res = 'ok'; r.obs = ''; r.dur = '0,9 s'; render(); toast(`Rotina “${r.nome}” executada.`, 'refresh'); },
  'restaurar-bk': (el) => modal({ title: 'Restaurar backup', sub: `Backup de ${el.dataset.d} às 03:00.`, ok: 'Restaurar', okClass: 'danger', body: `<div class="callout crit">${ico('alert')}<p>Tudo o que foi gravado depois deste backup será substituído. Recomenda-se ativar o modo manutenção antes.</p></div><label class="field"><span>Digite RESTAURAR para confirmar</span><input id="rb-c"></label>`, onOk: (f) => { if (f.querySelector('#rb-c').value.trim().toUpperCase() !== 'RESTAURAR') return erroCampo(f, '#rb-c', 'Digite RESTAURAR para confirmar.'); toast('Restauração agendada (simulação).', 'undo'); } }),
  'agendar-janela': () => { toast(`Janela agendada de ${document.getElementById('mj-ini').value.replace('T', ' ')} a ${document.getElementById('mj-fim').value.slice(11)}. Os usuários serão avisados 24 h antes.`, 'wrench'); trilhar('parametros', 'janela_manutencao', 'INSERT', 'Agendou uma janela de manutenção', null, { inicio: document.getElementById('mj-ini').value.replace('T', ' ') }); },
  'backup-agora': () => toast('Backup manual iniciado. Leva cerca de 2 minutos (simulação).', 'refresh'),
  'news-prev': () => { state.newsIdx = (state.newsIdx + manchetes().length - 1) % manchetes().length; atualizarManchete(); },
  'news-next': () => { state.newsIdx++; atualizarManchete(); },
  'news-off': () => { state.newsOn = false; render(); toast('Faixa oculta. Reative em Configurações › Aparência.', 'info'); },
  'limpar-filtros': () => { state.filtros = { periodo: 'ano', orgao: '', area: '', origem: '', grav: '' }; render(); },
  'limpar-busca': () => { state.q = ''; render(); },
  exportar: (el) => toast(`${el.dataset.fmt} gerado com cabeçalho institucional e filtros aplicados (simulação).`, 'download'),
  baixar: () => toast('Download por URL assinada válida por 60 segundos (simulação).', 'download'),
  'ler-todas': () => { minhasNotifs().forEach((n) => { n.lida = true; }); render(); toast('Notificações marcadas como lidas.'); },
  'salvar-param': () => toast('Parâmetros salvos. A alteração ficou registrada na trilha.'),
  'editar-usuario': () => toast('Edição de usuário: papel, área, ativo e acesso a restritos (simulação).', 'info'),
  'ver-modelo': () => { state.route = 'aplicacao-0011'; location.hash = 'aplicacao-0011'; },
  'nova-versao': () => toast('Nova versão criada como rascunho a partir da v3.', 'info'),
  'editar-modelo': () => toast('Editor de itens do modelo: seções, perguntas, base legal e gravidade (simulação).', 'info'),
  'publicar-modelo': () => toast('Publicação simulada: a versão anterior passaria a obsoleta.', 'info'),
  'salvar-ck': () => toast('Rascunho salvo.'),
  esqueci: (el, e) => { e.preventDefault(); toast('Um link de redefinição seria enviado ao e-mail institucional.', 'info'); },

  'nova-demanda': () => modal({
    title: 'Nova demanda', sub: 'Registro de demanda recebida de órgão de controle. Os itens são distribuídos depois, na tela da demanda.', wide: true, ok: 'Registrar demanda',
    body: `<div class="form-grid">
      <label class="field"><span>Órgão</span><select id="nd-org">${ORGAOS.map((o) => `<option>${o}</option>`).join('')}<option>Judiciário</option><option>Outro</option></select></label>
      <label class="field"><span>Tipo</span><select id="nd-tipo"><option>Diligência</option><option>Solicitação de informações</option><option>Relatório de auditoria</option><option>Determinação</option><option>Recomendação</option><option>Monitoramento</option><option>Requisição</option></select></label>
      <label class="field"><span>Documento de origem</span><input id="nd-doc" placeholder="Ofício nº 000/2026" required></label>
      <label class="field"><span>Processo SEI</span><input id="nd-sei" class="mono" placeholder="SEI-220006/000000/2026" required><span class="help">Texto de referência, sem integração com o SEI.</span></label>
      <label class="field"><span>Processo no órgão</span><input id="nd-proc" class="mono" placeholder="Opcional"></label>
      <label class="field"><span>Canal de entrada</span><select id="nd-canal"><option>SEI</option><option>E-mail</option><option>Sistema do TCE</option><option>Outro</option></select></label>
      <label class="field"><span>Recebida em</span><input id="nd-receb" type="date" value="2026-11-13" required></label>
      <label class="field"><span>Prazo do órgão</span><input id="nd-prazo" type="date" value="2026-12-03" required><span class="help">Dias corridos.</span></label>
      <label class="field"><span>Gravidade</span><select id="nd-grav"><option value="2">Média</option><option value="3">Alta</option><option value="4">Crítica</option><option value="1">Baixa</option></select></label>
      <label class="field"><span>Analista da ASSCOIN</span><select id="nd-an">${analistasAscoin().map((x) => `<option value="${x.id}" ${x.id === eu().id ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select><span class="help">Dono da demanda dentro da ASSCOIN.</span></label>
      <label class="field"><span>Tema</span><select id="nd-tema">${TEMAS.map((t) => `<option>${t}</option>`).join('')}</select><span class="help" id="nd-tema-av">A reincidência é calculada pelo tema.</span></label>
      <label class="field full"><span>Assunto</span><input id="nd-assunto" required></label>
      <label class="field full"><span>Resumo</span><textarea id="nd-resumo"></textarea></label>
      <label class="field full" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="nd-rest" style="height:auto"><span>Restrita (visível só para ASSCOIN, administrador, responsáveis designados e gestores autorizados)</span></label>
    </div>`,
    onOk: (f) => {
      for (const [id, msg] of [['#nd-doc', 'Informe o documento de origem.'], ['#nd-sei', 'Informe o processo SEI.'], ['#nd-assunto', 'Informe o assunto.']]) if (!f.querySelector(id).value.trim()) return erroCampo(f, id, msg);
      const n = String(45 + DEMANDAS.filter((d) => d.novo).length).padStart(4, '0');
      const d = { n, novo: true, org: f.querySelector('#nd-org').value, tipo: f.querySelector('#nd-tipo').value, doc: f.querySelector('#nd-doc').value, sei: f.querySelector('#nd-sei').value, procOrg: f.querySelector('#nd-proc').value || '—', canal: f.querySelector('#nd-canal').value, receb: f.querySelector('#nd-receb').value, prazo: f.querySelector('#nd-prazo').value, grav: +f.querySelector('#nd-grav').value, assunto: f.querySelector('#nd-assunto').value, resumo: f.querySelector('#nd-resumo').value || '—', obs: '', restrito: f.querySelector('#nd-rest').checked, tema: f.querySelector('#nd-tema').value, analista: f.querySelector('#nd-an').value };
      DEMANDAS.unshift(d); DEM[n] = d; recalcReinc();
      toast(`Demanda DEM-2026-${n} registrada. Agora distribua os itens.`);
      location.hash = `demanda-${n}`;
    },
  }),
  'add-item': (el) => { const d = DEM[el.dataset.dem]; const sug = (() => { const sg = d.prazo ? addDias(d.prazo, -5) : addDias(iso(HOJE), 10); return sg > iso(HOJE) ? sg : addDias(iso(HOJE), 1); })(); modal({
    title: 'Distribuir item', sub: `${'DEM-2026-' + d.n} · ${esc(d.org)} · prazo do órgão ${fmt(d.prazo)}. Só a ASSCOIN distribui (Regimento, Art. 10, VII).`, wide: true, ok: 'Distribuir',
    body: `<div class="form-grid">
      <label class="field full"><span>Título do item</span><input id="ai-tit" required placeholder="Ex.: Estudos técnicos preliminares da consultoria"></label>
      <label class="field"><span>Área responsável</span><select id="ai-area" required><option value="">Escolha a área…</option>${AREAS.filter((a) => !['SEDES', 'GABSEC', 'ASSCOIN'].includes(a.sigla)).map((a) => `<option value="${a.sigla}">${a.sigla} — ${esc(a.nome)}</option>`).join('')}</select><span class="help">Um item por área. Para resposta conjunta, crie um item para cada área.</span></label>
      <label class="field"><span>Responsável na área (opcional)</span><select id="ai-resp" disabled><option value="">Escolha a área primeiro</option></select><span class="help">Se ficar em branco, o ponto focal indica ao confirmar o recebimento.</span></label>
      <label class="field"><span>Prazo da área</span><input id="ai-prazo" type="date" value="${sug}"><span class="help">Sugestão: 5 dias antes do prazo do órgão (${fmt(d.prazo)}), para a ASSCOIN analisar e consolidar.</span></label>
      <label class="field"><span>Gravidade</span><select id="ai-grav"><option value="2">Média</option><option value="3" ${d.grav >= 3 ? 'selected' : ''}>Alta</option><option value="4">Crítica</option><option value="1">Baixa</option></select></label>
      <label class="field full" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="ai-rest" style="height:auto"><span>Item restrito</span></label>
      <label class="field full"><span>Resumo do que se pede</span><textarea id="ai-res" placeholder="Cite o item do ofício e o que a área deve entregar."></textarea></label>
    </div>
    <div class="actions"><button type="button" class="btn ghost sm" data-act="lote-itens" data-dem="${d.n}">${ico('list')}Distribuir vários itens de uma vez</button></div>`,
    onOk: (f) => {
      if (!f.querySelector('#ai-tit').value.trim()) return erroCampo(f, '#ai-tit', 'Informe o título do item.');
      if (!f.querySelector('#ai-area').value) return erroCampo(f, '#ai-area', 'Escolha a área responsável.');
      const it = criarItem(d.n, { titulo: f.querySelector('#ai-tit').value.trim(), area: f.querySelector('#ai-area').value, prazo: f.querySelector('#ai-prazo').value || sug, grav: +f.querySelector('#ai-grav').value, restrito: f.querySelector('#ai-rest').checked, resumo: f.querySelector('#ai-res').value, respNome: f.querySelector('#ai-resp').value });
      toast(`Item ${it.numero} distribuído para ${it.area}. O ponto focal foi avisado.`, 'send'); render();
    },
  });
  document.getElementById('ai-area').addEventListener('change', (e) => { const r = document.getElementById('ai-resp'); const ps = pessoasArea(e.target.value); r.disabled = !e.target.value; r.innerHTML = `<option value="">${e.target.value ? 'Deixar para o ponto focal' : 'Escolha a área primeiro'}</option>${ps.map((n) => `<option>${esc(n)}</option>`).join('')}`; }); },
  'lote-itens': (el) => { const d = DEM[el.dataset.dem]; const sug = (() => { const sg = d.prazo ? addDias(d.prazo, -5) : addDias(iso(HOJE), 10); return sg > iso(HOJE) ? sg : addDias(iso(HOJE), 1); })(); modal({
    title: 'Distribuir vários itens', sub: `${'DEM-2026-' + d.n}. Uma linha por item, no formato: título | SIGLA DA ÁREA. Útil para relatórios com muitas recomendações.`, wide: true, ok: 'Distribuir todos',
    body: `<label class="field"><span>Itens</span><textarea id="lt-txt" style="min-height:150px" placeholder="Processo de contratação da consultoria | COLIC&#10;Estudos técnicos preliminares | AGE&#10;Justificativa de preço | DGAF"></textarea></label>
      <div class="form-grid"><label class="field"><span>Prazo da área (para todos)</span><input id="lt-prazo" type="date" value="${sug}"></label><label class="field"><span>Gravidade (para todos)</span><select id="lt-grav"><option value="2">Média</option><option value="3" ${d.grav >= 3 ? 'selected' : ''}>Alta</option><option value="4">Crítica</option><option value="1">Baixa</option></select></label></div>
      <div id="lt-prev" class="small muted">A pré-visualização aparece enquanto você digita.</div>`,
    onOk: (f) => {
      const l = loteParse(f.querySelector('#lt-txt').value);
      if (!l.ok.length) return erroCampo(f, '#lt-txt', 'Escreva ao menos uma linha no formato: título | SIGLA.');
      if (l.erros.length) return erroCampo(f, '#lt-txt', `Corrija as linhas ${l.erros.join(', ')}: sigla de área não encontrada.`);
      l.ok.forEach((x) => criarItem(d.n, { titulo: x.t, area: x.a, prazo: f.querySelector('#lt-prazo').value || sug, grav: +f.querySelector('#lt-grav').value, restrito: false, resumo: '', respNome: '' }));
      toast(`${plural(l.ok.length, 'item distribuído', 'itens distribuídos')}. Os pontos focais foram avisados.`, 'send'); render();
    },
  });
  document.getElementById('lt-txt').addEventListener('input', (e) => { const l = loteParse(e.target.value); document.getElementById('lt-prev').innerHTML = l.linhas.length ? `<table class="t"><thead><tr><th>#</th><th>Título</th><th>Área</th></tr></thead><tbody>${l.linhas.map((x, k) => `<tr><td class="num">${k + 1}</td><td>${esc(x.t || '—')}</td><td>${AREA[x.a] ? `<b class="mono">${x.a}</b>` : `<span style="color:var(--crit)">${esc(x.a || 'sem sigla')} (não encontrada)</span>`}</td></tr>`).join('')}</tbody></table>` : 'A pré-visualização aparece enquanto você digita.'; }); },
  'trocar-analista': (el) => { const d = DEM[el.dataset.dem]; modal({ title: 'Trocar analista da demanda', sub: `DEM-2026-${d.n}. O novo analista passa a ver a demanda na fila dele.`, ok: 'Trocar', body: `<label class="field"><span>Analista da ASSCOIN</span><select id="ta-u">${analistasAscoin().map((x) => `<option value="${x.id}" ${x.id === d.analista ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></label>`, onOk: (f) => { const ant = d.analista; d.analista = f.querySelector('#ta-u').value; trilhar('demandas', `DEM-2026-${d.n}`, 'UPDATE', 'Trocou o analista da ASSCOIN', { analista: ant ? USER[ant].nome : null }, { analista: USER[d.analista].nome }); NOTIFS.unshift({ id: Date.now(), user: d.analista, para: [], tipo: 'distribuicao', quando: agoraTxt(), txt: `Você é o analista da DEM-2026-${d.n}.`, dem: d.n, lida: false }); render(); toast(`${USER[d.analista].nome} é agora o analista da demanda.`, 'users'); } }); },
  'valida-area': (el) => { const a = el.dataset.a; const on = !VALIDA_CHEFIA.has(a); if (on) VALIDA_CHEFIA.add(a); else VALIDA_CHEFIA.delete(a); trilhar('parametros', `validacao_chefia ${a}`, 'UPDATE', `${on ? 'Habilitou' : 'Desabilitou'} a validação da chefia para ${a}`, { ativo: !on }, { ativo: on }); render(); toast(on ? `A partir de agora, as respostas da ${a} passam pela chefia.` : `Validação da chefia desligada para ${a}.`, 'check'); },
  'fila-todas': (el) => { state.filaTodas = el.dataset.v === '1'; render(); },
  encaminhar: (el) => { const it = ITEM[el.dataset.id]; const u = eu(); const subs = [...descendentes(it.area)].filter((a) => a !== it.area && descendentes(u.area).has(a)); modal({
    title: 'Encaminhar para subárea', sub: `${it.numero}. O prazo continua ${fmt(it.prazo)} e a ${it.area} continua responsável perante a ASSCOIN.`, ok: 'Encaminhar',
    body: `<label class="field"><span>Subárea</span><select id="en-a">${subs.map((a) => `<option value="${a}">${a} — ${esc(AREA[a].nome)}</option>`).join('')}</select></label><label class="field"><span>Responsável na subárea (opcional)</span><select id="en-r"><option value="">Deixar para o ponto focal</option>${pessoasArea(subs[0]).map((n) => `<option>${esc(n)}</option>`).join('')}</select></label><label class="field"><span>Orientação para a subárea</span><textarea id="en-o"></textarea></label>`,
    onOk: (f) => { const de = it.area; const para = f.querySelector('#en-a').value; it.areaOrigem = it.areaOrigem || de; it.area = para; it.respNome = f.querySelector('#en-r').value || it.respNome; registrar(it, { t: `Encaminhado internamente: ${de} → ${para}`, txt: f.querySelector('#en-o').value || 'Sem orientação adicional.', c: 'c-info', i: 'arrow' }); const an = it.origem === 'demanda_externa' ? DEM[it.ref].analista : null; if (an) NOTIFS.unshift({ id: Date.now(), user: an, para: [], tipo: 'distribuicao', quando: agoraTxt(), txt: `${de} encaminhou ${it.numero} para ${para}. O prazo não mudou.`, item: it.id, lida: false }); toast(`Item encaminhado para ${para}. A ASSCOIN foi avisada.`, 'arrow'); render(); },
  });
  document.getElementById('en-a').addEventListener('change', (e) => { document.getElementById('en-r').innerHTML = `<option value="">Deixar para o ponto focal</option>${pessoasArea(e.target.value).map((n) => `<option>${esc(n)}</option>`).join('')}`; }); },
  'ir-resposta': (el, e) => { e.preventDefault(); document.getElementById(`resp-${el.dataset.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); document.getElementById('rs-txt')?.focus({ preventScroll: true }); },
  'rasc-rm': (el) => { const it = ITEM[el.dataset.id]; it.rascunho.arqs.splice(+el.dataset.k, 1); salvarRasc(it); render(); },
  'enviar-resp': (el) => {
    const it = ITEM[el.dataset.id]; const r = it.rascunho;
    if (!r.txt.trim()) { toast('Escreva o texto da resposta antes de enviar.', 'alert'); document.getElementById('rs-txt')?.focus(); return; }
    if (!r.arqs.length && !(r.sem && (r.semJ || '').trim())) { toast('Anexe ao menos uma evidência ou marque “Não há documento a anexar” e explique.', 'alert'); return; }
    it.evExtra = (it.evExtra || []).concat(r.arqs.map((n) => ({ nome: n, ext: (n.split('.').pop() || '').toUpperCase().slice(0, 4), tam: '—', por: eu().nome, em: fmt(iso(HOJE)) })));
    const txt = r.txt + (r.sem ? ` (Sem documento: ${r.semJ})` : '');
    if (precisaValidar(it.area)) { it.validacao = 'pendente'; it.respPendente = txt; registrar(it, { t: 'Resposta enviada para validação da chefia', txt, c: 'c-warn', i: 'clock' }); toast('Resposta enviada para validação da chefia.', 'send'); }
    else { registrar(it, { t: 'Resposta da área', txt, c: 'c-info', i: 'msg' }, 'respondida_area'); const an = it.origem === 'demanda_externa' ? DEM[it.ref].analista : null; if (an) NOTIFS.unshift({ id: Date.now(), user: an, para: [], tipo: 'resposta', quando: agoraTxt(), txt: `A ${it.area} respondeu o item ${it.numero}.`, item: it.id, lida: false }); toast('Resposta enviada. O analista da ASSCOIN foi avisado.', 'send'); }
    it.rascunho = { txt: '', arqs: [], salvo: null }; render();
  },
  'validar-ok': (el) => { const it = ITEM[el.dataset.id]; it.validacao = 'aprovada'; registrar(it, { t: 'Resposta validada pela chefia', txt: it.respPendente, c: 'c-ok', i: 'check' }, 'respondida_area'); const an = it.origem === 'demanda_externa' ? DEM[it.ref].analista : null; if (an) NOTIFS.unshift({ id: Date.now(), user: an, para: [], tipo: 'resposta', quando: agoraTxt(), txt: `A ${it.area} respondeu o item ${it.numero} (validado pela chefia).`, item: it.id, lida: false }); toast('Resposta aprovada e enviada à ASSCOIN.', 'check'); render(); },
  'validar-dev': (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Devolver à equipe', sub: `${it.numero}. A resposta volta para a área ajustar.`, ok: 'Devolver', okClass: 'danger', body: '<label class="field"><span>O que precisa mudar</span><textarea id="vd-m"></textarea></label>', onOk: (f) => { const m = f.querySelector('#vd-m').value.trim(); if (!m) return erroCampo(f, '#vd-m', 'Explique o que a equipe precisa ajustar.'); it.validacao = null; it.rascunho = { txt: it.respPendente || '', arqs: [], salvo: agoraTxt() }; registrar(it, { t: 'Chefia devolveu a resposta à equipe', txt: m, c: 'c-warn', i: 'undo' }); toast('Resposta devolvida à equipe da área.', 'undo'); render(); } }); },
  duvida: (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Enviar dúvida à ASSCOIN', sub: `${it.numero}. O prazo não para. Para mais tempo, peça prorrogação.`, ok: 'Enviar dúvida', body: '<label class="field"><span>Sua dúvida</span><textarea id="dv-t"></textarea></label>', onOk: (f) => { const t = f.querySelector('#dv-t').value.trim(); if (!t) return erroCampo(f, '#dv-t', 'Escreva a dúvida.'); it.duvida = t; registrar(it, { t: 'Dúvida da área', txt: t, c: 'c-info', i: 'msg' }); const an = it.origem === 'demanda_externa' ? DEM[it.ref].analista : null; NOTIFS.unshift({ id: Date.now(), user: an || 'u2', para: [], tipo: 'resposta', quando: agoraTxt(), txt: `Dúvida da ${it.area} no item ${it.numero}.`, item: it.id, lida: false }); toast('Dúvida enviada ao analista da ASSCOIN.', 'msg'); render(); } }); },
  'resp-duvida': (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Responder dúvida da área', sub: `“${esc(it.duvida)}”`, ok: 'Responder', body: '<label class="field"><span>Resposta da ASSCOIN</span><textarea id="rd-t"></textarea></label>', onOk: (f) => { const t = f.querySelector('#rd-t').value.trim(); if (!t) return erroCampo(f, '#rd-t', 'Escreva a resposta.'); it.duvida = null; registrar(it, { t: 'ASSCOIN respondeu a dúvida', txt: t, c: 'c-violet', i: 'msg' }); toast('Resposta registrada no histórico do item.', 'msg'); render(); } }); },
  'ciencia-area': (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Confirmar recebimento', sub: `${it.numero} · prazo ${fmt(it.prazo)}. A confirmação registra a ciência da área.`, ok: 'Confirmar recebimento',
    body: `<label class="field"><span>Quem vai cuidar do item</span><select id="ci-r">${pessoasArea(it.area).map((n) => `<option ${n === (it.respNome || eu().nome) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><span class="help">Pode ser você ou um colega da área. A pessoa aparece como responsável no item.</span></label>`,
    onOk: (f) => { it.respNome = f.querySelector('#ci-r').value; registrar(it, { t: 'Ciência do recebimento', txt: `Responsável na área: ${it.respNome}.`, c: 'c-ok', i: 'checkc' }, 'em_atendimento'); toast('Recebimento confirmado. O item está em atendimento.'); render(); } }); },
  responder: (el) => { const it = ITEM[el.dataset.id]; modal({
    title: 'Responder item', sub: `${it.numero} · prazo ${fmt(it.prazo)}`, ok: 'Enviar resposta à ASSCOIN', wide: true,
    body: `<label class="field"><span>Resposta da área</span><textarea id="r-txt" required placeholder="Descreva o que foi feito e cite os documentos anexos."></textarea></label>
      <label class="dropzone" for="r-files">${ico('paperclip')} Anexar evidências (qualquer formato). O sistema calcula o SHA-256 de cada arquivo.<input id="r-files" type="file" multiple hidden></label><div id="r-lista" class="small muted"></div>`,
    onOk: (f) => {
      const txt = f.querySelector('#r-txt').value.trim();
      if (!txt) return erroCampo(f, '#r-txt', 'Escreva a resposta antes de enviar.');
      const files = [...f.querySelector('#r-files').files];
      it.evExtra = (it.evExtra || []).concat(files.map((x) => ({ nome: x.name, ext: (x.name.split('.').pop() || '').toUpperCase().slice(0, 4), tam: `${Math.max(1, Math.round(x.size / 1024))} KB`, por: eu().nome, em: fmt(iso(HOJE)) })));
      registrar(it, { t: 'Resposta da área', txt, c: 'c-info', i: 'msg' }, 'respondida_area');
      toast('Resposta enviada. A ASSCOIN foi avisada.', 'send'); render();
    } });
    document.getElementById('r-files').addEventListener('change', (e) => { document.getElementById('r-lista').textContent = [...e.target.files].map((x) => x.name).join(', '); });
  },
  andamento: (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Informar andamento', sub: it.numero, ok: 'Registrar', body: '<label class="field"><span>Andamento da implementação</span><textarea id="an-txt" required></textarea></label>', onOk: (f) => { const t = f.querySelector('#an-txt').value.trim(); if (!t) return erroCampo(f, '#an-txt', 'Descreva o andamento.'); registrar(it, { t: 'Andamento informado', txt: t, c: 'c-info', i: 'msg' }); toast('Andamento registrado.'); render(); } }); },
  comentar: (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Comentário', sub: it.numero, ok: 'Registrar', body: '<label class="field"><span>Comentário</span><textarea id="cm-txt" required></textarea><span class="help">Fica no histórico do item e não pode ser editado depois.</span></label>', onOk: (f) => { const t = f.querySelector('#cm-txt').value.trim(); if (!t) return erroCampo(f, '#cm-txt', 'Escreva o comentário.'); registrar(it, { t: 'Comentário', txt: t, c: 'c-neutral', i: 'msg' }); toast('Comentário registrado.'); render(); } }); },
  prorrogar: (el) => { const it = ITEM[el.dataset.id]; const max = Math.max(1, Math.floor((toDate(it.prazoOrig) - toDate(it.receb)) / DIA / 2) || 15); modal({
    title: 'Pedir prorrogação', sub: `${it.numero} · prazo atual ${fmt(it.prazo)}`, ok: 'Enviar pedido',
    body: `<label class="field"><span>Dias adicionais (corridos)</span><input id="pr-dias" type="number" min="1" value="${Math.min(5, max)}"><span class="help">Regra atual: até ${max} dias (50% do prazo original), 1 pedido por item.</span></label><label class="field"><span>Justificativa</span><textarea id="pr-just" required></textarea></label>`,
    onOk: (f) => { const j = f.querySelector('#pr-just').value.trim(); const dias = +f.querySelector('#pr-dias').value; if (!dias || dias < 1) return erroCampo(f, '#pr-dias', 'Informe os dias.'); if (!j) return erroCampo(f, '#pr-just', 'A justificativa é obrigatória.'); PRORROGACOES.unshift({ id: `P-00${20 + PRORROGACOES.length}`, item: it.id, em: iso(HOJE), por: eu().nome, dias, just: j, status: 'pendente' }); registrar(it, { t: `Prorrogação solicitada (+${dias} dias)`, txt: j, c: 'c-warn', i: 'clock' }); toast('Pedido enviado à ASSCOIN.', 'clock'); render(); },
  }); },
  decidir: (el) => { const p = PRORROGACOES.find((x) => x.id === el.dataset.id); const ap = el.dataset.v === 'aprovada'; modal({
    title: ap ? 'Aprovar prorrogação' : 'Negar prorrogação', sub: `${p.id} · +${p.dias} dias`, ok: ap ? 'Aprovar' : 'Negar', okClass: ap ? 'primary' : 'danger',
    body: `<label class="field"><span>Motivação da decisão${ap ? ' (opcional)' : ''}</span><textarea id="dc-txt"></textarea></label>`,
    onOk: (f) => { const t = f.querySelector('#dc-txt').value.trim(); if (!ap && !t) return erroCampo(f, '#dc-txt', 'Explique o motivo para a área.'); const it = ITEM[p.item]; p.status = el.dataset.v; p.decisao = `${ap ? 'Aprovada' : 'Negada'} por ${eu().nome} em ${fmt(iso(HOJE))}.${t ? ' ' + t : ''}`; if (ap) it.prazo = addDias(it.prazo, p.dias); registrar(it, { t: `Prorrogação ${ap ? 'aprovada' : 'negada'}`, txt: ap ? `Novo prazo: ${fmt(it.prazo)}.${t ? ' ' + t : ''}` : t, c: ap ? 'c-ok' : 'c-crit', i: 'clock' }); toast(`Prorrogação ${ap ? 'aprovada' : 'negada'}. A área foi avisada.`); render(); },
  }); },
  'iniciar-analise': (el) => { registrar(ITEM[el.dataset.id], { t: 'Análise iniciada', c: 'c-info', i: 'eye' }, 'em_analise_ascoin'); toast('Análise iniciada.'); render(); },
  aceitar: (el) => { const it = ITEM[el.dataset.id]; registrar(it, { t: 'Resposta aceita e consolidada', c: 'c-violet', i: 'check' }, 'consolidada'); const ativos = itensDaDemanda(it.ref).filter((i) => !isFinal(i)); toast(ativos.every((i) => i.status === 'consolidada') ? 'Todos os itens consolidados. A CHEGAB foi avisada para dar ciência.' : 'Resposta aceita e incorporada à consolidação.'); render(); },
  devolver: (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Devolver para complementação', sub: it.numero, ok: 'Devolver à área', okClass: 'danger', body: '<label class="field"><span>O que falta</span><textarea id="dv-txt" required placeholder="Indique o documento ou a informação que a área precisa complementar."></textarea></label>', onOk: (f) => { const t = f.querySelector('#dv-txt').value.trim(); if (!t) return erroCampo(f, '#dv-txt', 'Explique o que a área precisa complementar.'); it.devol++; registrar(it, { t: 'Devolvida para complementação', txt: t, c: 'c-warn', i: 'undo' }, 'devolvida'); toast('Item devolvido. A área foi avisada.', 'undo'); render(); } }); },
  encerrar: (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Encerrar item', sub: it.numero, ok: 'Encerrar', body: `<label class="field"><span>Resultado</span><select id="en-res"><option value="atendida">Atendida</option><option value="parcialmente_atendida">Parcialmente atendida</option><option value="nao_atendida">Não atendida</option></select></label><label class="field"><span>Fundamento</span><textarea id="en-txt" placeholder="Ex.: Ofício do órgão confirmando o cumprimento."></textarea></label>`, onOk: (f) => { const r = f.querySelector('#en-res').value; registrar(it, { t: `Encerrado — ${ST[r].nome}`, txt: f.querySelector('#en-txt').value, c: r === 'atendida' ? 'c-ok' : 'c-warn', i: 'checkc' }, r); toast('Item encerrado.'); render(); } }); },
  excluir: (el) => { const it = ITEM[el.dataset.id]; modal({ title: 'Excluir item', sub: `${it.numero}. O item vai para a lixeira e pode ser restaurado por 30 dias.`, ok: 'Excluir', okClass: 'danger', body: '<label class="field"><span>Justificativa (obrigatória)</span><textarea id="ex-txt" required></textarea><span class="help">Ficam registrados seu login, nome, data e hora.</span></label>', onOk: (f) => { const t = f.querySelector('#ex-txt').value.trim(); if (!t) return erroCampo(f, '#ex-txt', 'A justificativa é obrigatória.'); LIXEIRA.unshift({ id: `L-0${32 + LIXEIRA.length}`, tipo: 'Item de acompanhamento', ref: `${it.numero} — ${it.titulo}`, por: eu().nome, login: eu().email.split('@')[0], em: `${iso(HOJE)} 10:00`, motivo: t, item: it }); ITENS.splice(ITENS.indexOf(it), 1); delete ITEM[it.id]; toast('Item movido para a lixeira.', 'trash'); location.hash = it.origem === 'demanda_externa' ? `demanda-${it.ref}` : 'pendencias'; } }); },
  restaurar: (el) => { const l = LIXEIRA.find((x) => x.id === el.dataset.id); LIXEIRA = LIXEIRA.filter((x) => x !== l); if (l.item) { ITENS.push(l.item); ITEM[l.item.id] = l.item; } toast(`${l.tipo} restaurado. A restauração ficou na trilha.`, 'undo'); render(); },
  'ciencia-chegab': (el) => { const its = itensDaDemanda(el.dataset.dem).filter((i) => i.status === 'consolidada'); its.forEach((i) => registrar(i, { t: 'Ciência da CHEGAB', c: 'c-violet', i: 'stamp' }, 'ciencia_chegab')); toast('Ciência registrada. A ASSCOIN pode enviar a resposta ao órgão.', 'stamp'); render(); },
  'enviar-orgao': (el) => modal({ title: 'Registrar envio ao órgão', ok: 'Registrar envio', body: '<label class="field"><span>Ofício de resposta</span><input id="eo-of" placeholder="Ofício SEDES/ASSCOIN nº 000/2026" required></label><label class="field"><span>Data do envio</span><input id="eo-dt" type="date" value="2026-11-13"></label>', onOk: (f) => { const of = f.querySelector('#eo-of').value.trim(); if (!of) return erroCampo(f, '#eo-of', 'Informe o ofício de resposta.'); itensDaDemanda(el.dataset.dem).filter((i) => i.status === 'ciencia_chegab').forEach((i) => registrar(i, { t: 'Enviada ao órgão', txt: of, c: 'c-violet', i: 'send' }, 'enviada_orgao')); toast('Envio registrado.', 'send'); render(); } }),
  monitorar: (el) => { itensDaDemanda(el.dataset.dem).filter((i) => i.status === 'enviada_orgao').forEach((i) => registrar(i, { t: 'Monitoramento iniciado', c: 'c-violet', i: 'clock' }, 'em_monitoramento')); toast('Itens em monitoramento.'); render(); },
  'nova-aplicacao': () => modal({ title: 'Nova aplicação de checklist', ok: 'Criar', body: `<label class="field"><span>Modelo (somente versões publicadas)</span><select id="na-mod"><option>CONV-CEL v3 — Convênios — Celebração</option><option>CONV-PC v2 — Convênios — Prestação de contas</option></select></label><label class="field"><span>Objeto</span><input id="na-obj" placeholder="Convênio nº 000/2026 — ..."></label><label class="field"><span>Processo SEI</span><input id="na-sei" class="mono"></label><label class="field"><span>Lote de amostragem</span><select id="na-lote"><option>L-2026-04 — Convênios 2º sem/2026</option><option>Sem amostragem (análise integral)</option></select></label>`, onOk: () => { toast('Aplicação manual criada (simulação). Abrindo exemplo em preenchimento.', 'info'); location.hash = 'aplicacao-0012'; } }),
  'cadastrar-processo': () => {
    const previa = (tp) => { const r = TIPOS_PROC.find((x) => x.id === tp); const m = versaoVigente(r.modelo); if (!r.ativo || !m) return `<div class="callout warn">${ico('alert')}<p>Este tipo de processo <b>não abre checklist automaticamente</b>${!m ? ' (o modelo ainda não tem versão publicada)' : ' (regra desativada)'}. O processo será só cadastrado.</p></div>`; if (r.analisar === 'Amostra') return `<div class="callout info">${ico('refresh')}<p>Este tipo é analisado <b>por amostra</b>. Ao salvar, o sistema sorteia o processo (lote L-2026-04, chance de 25%). Se for sorteado, abre o checklist <b>${m.cod} v${m.versao}</b> para <b>${USER[r.resp].nome}</b>; se não, só cadastra o processo.</p></div>`; return `<div class="callout ok">${ico('refresh')}<p>Ao salvar, o sistema abre o checklist <b>${m.cod} v${m.versao}</b> (${m.nome}), análise <b>${r.momento.toLowerCase()}</b>, para <b>${USER[r.resp].nome}</b>, com prazo de ${r.prazo} dias (até <b>${fmt(addDias(iso(HOJE), r.prazo))}</b>). A pessoa recebe um aviso.</p></div>`; };
    modal({
      title: 'Cadastrar processo', sub: 'Processo que chega à ASSCOIN para análise de conformidade.', ok: 'Cadastrar processo', wide: true,
      body: `<div class="form-grid">
        <label class="field"><span>Tipo de processo</span><select id="cp-tipo">${TIPOS_PROC.map((r) => `<option value="${r.id}">${r.nome}${r.ativo ? '' : ' (sem abertura automática)'}</option>`).join('')}</select></label>
        <label class="field"><span>Processo SEI</span><input id="cp-sei" class="mono" placeholder="SEI-220006/000000/2026" required></label>
        <label class="field full"><span>Objeto</span><input id="cp-obj" placeholder="Convênio nº 020/2026 — Município de ..." required></label>
        <label class="field"><span>Área responsável</span><select id="cp-area">${AREAS.filter((a) => !['SEDES', 'GABSEC'].includes(a.sigla)).map((a) => `<option ${a.sigla === 'COCON' ? 'selected' : ''}>${a.sigla}</option>`).join('')}</select></label>
        <label class="field"><span>Data de entrada</span><input id="cp-ent" type="date" value="${iso(HOJE)}"></label>
        <label class="field"><span>Valor (R$)</span><input id="cp-val" inputmode="decimal" placeholder="Opcional"></label>
        <label class="field"><span>Interessado / convenente</span><input id="cp-int" placeholder="Opcional"></label>
      </div><div id="cp-prev">${previa('conv-cel')}</div>`,
      onOk: (f) => {
        const sei = f.querySelector('#cp-sei').value.trim(); const obj = f.querySelector('#cp-obj').value.trim();
        if (!sei) return erroCampo(f, '#cp-sei', 'Informe o número do processo SEI.');
        if (!obj) return erroCampo(f, '#cp-obj', 'Informe o objeto do processo.');
        if ([...APLICACOES, ...PROCESSOS_SEM].some((x) => x.sei === sei)) return erroCampo(f, '#cp-sei', 'Este processo já está cadastrado.');
        const r = TIPOS_PROC.find((x) => x.id === f.querySelector('#cp-tipo').value); const m = versaoVigente(r.modelo);
        const area = f.querySelector('#cp-area').value; const ent = f.querySelector('#cp-ent').value || iso(HOJE);
        trilhar('processos', sei, 'INSERT', 'Cadastrou o processo', null, { tipo: r.nome, objeto: obj, area });
        if (r.ativo && m && r.analisar === 'Amostra') { const sorteado = parseInt(hashFake(sei + '20261103', 8), 16) % 4 === 0; if (!sorteado) { PROCESSOS_SEM.unshift({ sei, tipo: r.nome, objeto: obj, area, entrada: ent, motivo: 'Não sorteado na amostra (lote L-2026-04, semente 20261103)' }); trilhar('checklist_aplicacoes', sei, 'INSERT', 'Sorteio da amostra: processo não sorteado', null, { tipo: r.nome }); state.ckTab = 'processos'; location.hash = 'checklists'; render(); toast('Processo cadastrado. Não foi sorteado na amostra, então o checklist não foi aberto.', 'info'); return; } toast('Processo sorteado na amostra.', 'refresh'); }
        if (!r.ativo || !m) { PROCESSOS_SEM.unshift({ sei, tipo: r.nome, objeto: obj, area, entrada: ent, motivo: !m ? 'Sem modelo publicado' : 'Regra de abertura desativada' }); state.ckTab = 'processos'; location.hash = 'checklists'; render(); toast('Processo cadastrado. Este tipo não abre checklist automaticamente.', 'info'); return; }
        const n = String(Math.max(...APLICACOES.map((a) => +a.n)) + 1).padStart(4, '0');
        const a = { n, modelo: `${m.cod} v${m.versao}`, objeto: obj, sei, area, momento: r.momento, resp: USER[r.resp].nome, inicio: ent, lote: '—', respostas: {}, origem: 'auto', tipoProc: r.nome, prazoAnalise: addDias(ent, r.prazo) };
        APLICACOES.unshift(a);
        trilhar('checklist_aplicacoes', `CHK-2026-${n}`, 'INSERT', `Abriu o checklist automaticamente (regra: ${r.nome})`, null, { modelo: a.modelo, momento: r.momento, responsavel: a.resp, prazo_analise: a.prazoAnalise });
        NOTIFS.unshift({ id: Date.now(), user: r.resp, para: [], tipo: 'distribuicao', quando: agoraTxt(), txt: `Checklist CHK-2026-${n} aberto automaticamente para o processo ${sei}. Prazo da análise: ${fmt(a.prazoAnalise)}.`, apl: n, lida: false });
        location.hash = `aplicacao-${n}`;
        toast(`Processo cadastrado e checklist CHK-2026-${n} aberto automaticamente.`, 'refresh');
      },
    });
    document.getElementById('cp-tipo').addEventListener('change', (e) => { document.getElementById('cp-prev').innerHTML = previa(e.target.value); });
  },
  'responder-ck': (el) => { const nn = el.dataset.n; const a = APLICACOES.find((x) => x.n === nn); const q = +el.dataset.q; const prev = a.respostas[q] || ['', '', '']; a.respostas[q] = [el.dataset.v, document.getElementById(`j-${nn}-${q}`)?.value || prev[1], document.getElementById(`s-${nn}-${q}`)?.value || prev[2]]; autoSalvo(a); const y = window.scrollY; render(); window.scrollTo(0, y); },
  'finalizar-ck': (el) => {
    const nn = el.dataset.n; const a = APLICACOES.find((x) => x.n === nn);
    CK_ITENS.forEach((q) => { const j = document.getElementById(`j-${nn}-${q.n}`); const s = document.getElementById(`s-${nn}-${q.n}`); if (a.respostas[q.n]) { a.respostas[q.n][1] = j?.value || ''; a.respostas[q.n][2] = s?.value || ''; } });
    const faltam = CK_ITENS.filter((q) => !a.respostas[q.n]).map((q) => q.n);
    if (faltam.length) { toast(`Responda todos os itens antes de gerar o parecer. Faltam: ${faltam.join(', ')}.`, 'alert'); return; }
    const semJust = CK_ITENS.filter((q) => a.respostas[q.n][0] !== 'conforme' && !a.respostas[q.n][1].trim()).map((q) => q.n);
    if (semJust.length) { toast(`Justificativa obrigatória nos itens ${semJust.join(', ')}.`, 'alert'); return; }
    gerarRelatorio(a);
  },
  'rr-add': () => { const box = document.getElementById('gr-resps') || document.getElementById('ar-resps'); const usados = [...box.querySelectorAll('.rr-user')].map((x) => x.value); const livre = USERS.find((x) => !usados.includes(x.id)); box.insertAdjacentHTML('beforeend', linhaResp(livre ? livre.id : USERS[0].id, 'Revisou')); },
  'rr-del': (el) => el.closest('.resp-row').remove(),
  'recusar-rel': (el) => { const r = RELATORIOS.find((x) => x.id === el.dataset.id); const sg = r.sigs.find((x) => x.u === eu().id && !x.em); modal({ title: 'Recusar assinatura', sub: `${r.id}. O parecer volta para ajuste e quem gerou é avisado.`, ok: 'Recusar', okClass: 'danger', body: '<label class="field"><span>Motivo (obrigatório)</span><textarea id="rc-m" placeholder="Ex.: a conclusão não cita a ressalva do item 4."></textarea></label>', onOk: (f) => { const m = f.querySelector('#rc-m').value.trim(); if (!m) return erroCampo(f, '#rc-m', 'Explique o motivo da recusa.'); sg.recusa = m; NOTIFS.unshift({ id: Date.now(), user: r.criadoPor, para: [], tipo: 'assinatura', quando: agoraTxt(), txt: `${eu().nome} recusou a assinatura do ${r.id}.`, rel: r.id, lida: false }); trilhar('relatorios', r.id, 'UPDATE', 'Recusou a assinatura do parecer', null, { motivo: m }); render(); toast('Recusa registrada. Quem gerou o parecer foi avisado.', 'undo'); } }); },
  'nova-versao': (el) => { const r = RELATORIOS.find((x) => x.id === el.dataset.id); modal({ title: situacaoRel(r) === 'assinado' ? 'Emitir parecer substituto' : 'Emitir nova versão', sub: `O ${r.id} fica guardado e marcado como substituído. A nova versão começa sem assinaturas, com os mesmos responsáveis.`, ok: 'Emitir', body: `<label class="field"><span>Motivo</span><textarea id="nv-m">${situacaoRel(r) === 'recusado' ? esc(r.sigs.find((s) => s.recusa).recusa) : ''}</textarea></label><label class="field"><span>Conclusão</span><textarea id="nv-c">${esc(r.conclusao)}</textarea></label>`, onOk: (f) => { const m = f.querySelector('#nv-m').value.trim(); if (!m) return erroCampo(f, '#nv-m', 'Informe o motivo.'); const nr = novaVersao(r, m); nr.conclusao = f.querySelector('#nv-c').value.trim() || r.conclusao; location.hash = `relatorio-${nr.id}`; toast(`${nr.id} emitido. Os responsáveis foram avisados.`, 'file'); } }); },
  'trocar-resp': (el) => { const r = RELATORIOS.find((x) => x.id === el.dataset.id); const sg = r.sigs[+el.dataset.i]; const usados = r.sigs.map((x) => x.u); modal({ title: 'Substituir responsável', sub: `${USER[sg.u].nome} (${sg.papel}) está ausente? Indique quem assina no lugar.`, ok: 'Substituir', body: `<label class="field"><span>Novo responsável</span><select id="tr-u">${USERS.filter((x) => !usados.includes(x.id)).map((x) => `<option value="${x.id}">${esc(x.nome)} — ${esc(x.cargo)}</option>`).join('')}</select></label><label class="field"><span>Motivo</span><input id="tr-m" value="Férias"></label>`, onOk: (f) => { const ant = USER[sg.u].nome; sg.u = f.querySelector('#tr-u').value; trilhar('relatorios', r.id, 'UPDATE', 'Substituiu um responsável pela assinatura', { responsaveis: ant }, { responsaveis: USER[sg.u].nome }); NOTIFS.unshift({ id: Date.now(), user: sg.u, para: [], tipo: 'assinatura', quando: agoraTxt(), txt: `Você foi indicado para assinar o ${r.id} (${sg.papel}) no lugar de ${ant}.`, rel: r.id, lida: false }); render(); toast(`${USER[sg.u].nome} assina no lugar de ${ant}.`, 'users'); } }); },
  'assinar-rel': (el) => assinarRelatorio(RELATORIOS.find((r) => r.id === el.dataset.id)),
  'add-resp': (el) => { const r = RELATORIOS.find((x) => x.id === el.dataset.id); const usados = r.sigs.map((s) => s.u); const livres = USERS.filter((x) => !usados.includes(x.id)); modal({ title: 'Adicionar responsável', sub: `${r.id}. A pessoa recebe um aviso e passa a constar no bloco de assinaturas.`, ok: 'Adicionar', body: `<label class="field"><span>Responsável</span><select id="ad-u">${livres.map((x) => `<option value="${x.id}">${esc(x.nome)} — ${esc(x.cargo)}</option>`).join('')}</select></label><label class="field"><span>Papel na assinatura</span><select id="ad-p">${PAPEIS_ASSINATURA.map((p) => `<option>${p}</option>`).join('')}</select></label>`, onOk: (f) => { const uid = f.querySelector('#ad-u').value; const papel = f.querySelector('#ad-p').value; r.sigs.push({ u: uid, papel, em: null }); r.hash = null; NOTIFS.unshift({ id: Date.now(), user: uid, para: [], tipo: 'assinatura', quando: agoraTxt(), txt: `Você foi indicado para assinar o parecer ${r.id} (${papel}).`, rel: r.id, lida: false }); trilhar('relatorios', r.id, 'UPDATE', 'Incluiu um responsável pela assinatura', null, { responsaveis: USER[uid].nome, papel_assinatura: papel }); toast(`${USER[uid].nome} incluído(a) como responsável.`, 'users'); render(); } }); },
  'rm-resp': (el) => { const r = RELATORIOS.find((x) => x.id === el.dataset.id); const s = r.sigs[+el.dataset.i]; modal({ title: 'Remover responsável', sub: `${USER[s.u].nome} (${s.papel}) sai da lista de assinaturas de ${r.id}.`, ok: 'Remover', okClass: 'danger', body: '<label class="field"><span>Motivo</span><textarea id="rm-m" required></textarea></label>', onOk: (f) => { const m = f.querySelector('#rm-m').value.trim(); if (!m) return erroCampo(f, '#rm-m', 'Informe o motivo.'); r.sigs.splice(+el.dataset.i, 1); trilhar('relatorios', r.id, 'UPDATE', 'Removeu um responsável pela assinatura', { responsaveis: USER[s.u].nome }, { responsaveis: null }); toast('Responsável removido.'); render(); } }); },
  lembrar: (el) => { const r = RELATORIOS.find((x) => x.id === el.dataset.id); const p = proximaSig(r); toast(`Lembrete enviado para ${USER[p.u].nome}.`, 'bell'); },
  assinar: (el) => abrirAssinatura(el.dataset.doc, () => render()),
  upload: (el) => { const it = ITEM[el.dataset.id]; const files = [...el.files]; it.evExtra = (it.evExtra || []).concat(files.map((x) => ({ nome: x.name, ext: (x.name.split('.').pop() || '').toUpperCase().slice(0, 4), tam: `${Math.max(1, Math.round(x.size / 1024))} KB`, por: eu().nome, em: fmt(iso(HOJE)) }))); toast(`${plural(files.length, 'arquivo anexado', 'arquivos anexados')} com hash registrado.`, 'paperclip'); render(); },
  importar: (el) => { const f = el.files[0]; if (f) toast(`“${esc(f.name)}” recebido. O mapeamento será montado quando a planilha oficial chegar (simulação).`, 'info'); },
  'conferir-pdf': async (el) => {
    const f = el.files[0]; if (!f) return;
    const out = document.getElementById('v-res');
    try {
      const buf = await f.arrayBuffer();
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map((b) => b.toString(16).padStart(2, '0')).join('');
      const cv = (state.verificar || RELATORIOS[0].codigo).toUpperCase(); const a = RELATORIOS.find((x) => x.codigo === cv) || ASSINATURAS.find((x) => x.codigo === cv);
      out.innerHTML = h === a?.hash ? '<b style="color:var(--ok)">O arquivo confere com o documento assinado.</b>' : `<b style="color:var(--crit)">O arquivo não confere.</b> Hash calculado: <span class="mono">${h.slice(0, 24)}…</span>. Na maquete, só o PDF real gerado pelo sistema confere.`;
    } catch (e) { out.textContent = 'Não foi possível calcular o hash neste navegador.'; }
  },
};

/* ---------- Assinatura eletrônica simples ---------- */
let ultimaAssinatura = null;
function abrirAssinatura(doc, depois) {
  modal({
    title: 'Assinar documento', sub: `${esc(doc)}. Assinatura eletrônica simples (Lei 14.063/2020): digite sua senha novamente para confirmar a autoria.`, ok: 'Assinar',
    body: `<div class="note small">Signatário: <b>${esc(eu().nome)}</b> · ${esc(eu().cargo)}<br>Login: <span class="mono">${eu().email}</span> · data, hora e IP serão registrados.</div>
      <label class="field"><span>Senha</span><input id="as-senha" type="password" autocomplete="current-password" required></label>`,
    onOk: async (f) => {
      if (!f.querySelector('#as-senha').value) return erroCampo(f, '#as-senha', 'Digite sua senha para assinar.');
      const alfa = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const bloco = () => Array.from({ length: 4 }, () => alfa[Math.floor(Math.random() * alfa.length)]).join('');
      const codigo = `SEDES-${bloco()}-${bloco()}-${bloco()}`;
      let hash = hashFake(codigo + doc);
      try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${doc}|${codigo}|${eu().email}`)); hash = [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { /* mantém o hash simulado */ }
      ultimaAssinatura = { codigo, tipo: doc, nome: eu().nome, cargo: eu().cargo, em: '2026-11-13 10:00', hash };
      ASSINATURAS.unshift(ultimaAssinatura);
      depois?.();
      setTimeout(() => mostrarComprovante(ultimaAssinatura), 0);
    },
  });
}
function mostrarComprovante(a) {
  modal({
    title: 'Documento assinado', sub: 'O PDF foi gerado com o código e o QR code no rodapé. O hash abaixo é do arquivo final.', ok: '',
    body: `<div class="sign-box"><canvas id="qr" width="29" height="29" aria-label="QR code ilustrativo"></canvas><div style="min-width:0"><div class="eyebrow">Código de verificação</div><div class="code-big">${a.codigo}</div><div class="mono small muted" style="overflow-wrap:anywhere;margin-top:6px">SHA-256 ${a.hash}</div></div></div>
      <p class="small muted">QR code ilustrativo. Na versão real, ele aponta para verificar.html?codigo=${a.codigo}.</p>
      <div class="actions"><a class="btn" href="#verificar" data-act="ir-verificar" data-cod="${a.codigo}">${ico('shield')}Abrir página de verificação</a><button type="button" class="btn" data-act="exportar" data-fmt="PDF">${ico('download')}Baixar PDF</button></div>`,
  });
  desenharQR(document.getElementById('qr'), a.hash);
}
function desenharQR(cv, hash) {
  const ctx = cv.getContext('2d'); const N = 29;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, N, N); ctx.fillStyle = '#062a57';
  let bits = ''; for (const ch of (hash + hash + hash + hash)) bits += parseInt(ch, 16).toString(2).padStart(4, '0');
  let k = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (bits[k++ % bits.length] === '1') ctx.fillRect(x, y, 1, 1); }
  const finder = (ox, oy) => { ctx.fillStyle = '#fff'; ctx.fillRect(ox - 1, oy - 1, 9, 9); ctx.fillStyle = '#062a57'; ctx.fillRect(ox, oy, 7, 7); ctx.fillStyle = '#fff'; ctx.fillRect(ox + 1, oy + 1, 5, 5); ctx.fillStyle = '#062a57'; ctx.fillRect(ox + 2, oy + 2, 3, 3); };
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
}

/* =========================================================================
   ROTEAMENTO E EVENTOS
   ========================================================================= */
const PUBLICAS = { login: viewLogin, 'primeiro-acesso': viewPrimeiroAcesso, verificar: viewVerificar };
const PERMISSAO = { prorrogacoes: ['ascoin', 'admin'], lixeira: ['ascoin', 'admin'], trilha: ['ascoin', 'admin', 'auditoria'], configuracoes: ['admin', 'ascoin'], manutencao: ['admin', 'ascoin'] };
function render() {
  const r = state.route;
  const root = document.getElementById('root');
  if (PUBLICAS[r]) { root.innerHTML = PUBLICAS[r](); return; }
  const [nome, ...resto] = r.split('-');
  if (nome === 'manutencao' && resto.length && MAN_TABS.some(([k]) => k === resto[0])) state.manTab = resto[0];
  if (nome === 'configuracoes' && resto.length && CFG_TABS.some(([k]) => k === resto[0])) state.cfgTab = resto[0];
  const arg = resto.join('-');
  let html;
  if (PERMISSAO[nome] && !PERMISSAO[nome].includes(eu().papel)) html = semAcesso();
  else html = ({ inicio: viewInicio, painel: viewPainel, demandas: viewDemandas, planilha: viewPlanilha, pendencias: viewPendencias, prorrogacoes: viewProrrogacoes, checklists: viewChecklists, relatorios: viewRelatorios, notificacoes: viewNotificacoes, lixeira: viewLixeira, trilha: viewTrilha, configuracoes: viewConfig, agenda: viewAgenda, busca: viewBusca, manutencao: viewManut, assinatura: viewComoAssina, auditoria: viewAuditoria, riscos: viewRiscos, demanda: () => viewDemanda(arg), item: () => viewItem(arg), aplicacao: () => viewAplicacao(arg), relatorio: () => viewRelatorioCk(arg) }[nome] || viewInicio)();
  root.innerHTML = shell(html);
  desenharQRs();
}
function rota() {
  const h = (location.hash || '#painel').slice(1);
  state.route = h || 'painel';
  fecharModal();
  render();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => { fecharPerfil(); rota(); });

document.addEventListener('click', (e) => {
  if (document.getElementById('perfil-pop') && !e.target.closest('#perfil-pop') && !e.target.closest('#avatar-btn')) fecharPerfil();
  if (e.target.closest('#perfil-pop a')) fecharPerfil();
  const dd = e.target.closest('[data-drill]'); if (dd) { e.preventDefault(); abrirDrill(JSON.parse(dd.dataset.drill)); return; }
  const evi = e.target.closest('[data-evi]'); if (evi) { e.preventDefault(); abrirEvento(state._evs[+evi.dataset.evi]); return; }
  const evp = e.target.closest('[data-evp]'); if (evp) { e.preventDefault(); abrirEvento(state._prox[+evp.dataset.evp]); return; }
  const dia = e.target.closest('[data-dia]'); if (dia) { abrirDia(dia.dataset.dia); return; }
  const go = e.target.closest('[data-go]');
  if (go && !e.target.closest('a,button:not([data-go])')) { if (go.dataset.tab) state.manTab = go.dataset.tab; location.hash = go.dataset.go; return; }
  if (go && go.tagName === 'BUTTON') { if (go.dataset.tab) state.manTab = go.dataset.tab; location.hash = go.dataset.go; return; }
  const a = e.target.closest('[data-act]');
  if (a && a.tagName !== 'SELECT' && a.tagName !== 'INPUT') {
    if (a.dataset.act === 'ir-verificar') { state.verificar = a.dataset.cod; fecharModal(); return; }
    ACOES[a.dataset.act]?.(a, e);
  }
  const nav = e.target.closest('.nav a');
  if (nav) document.getElementById('sidebar')?.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-drill],[data-dia]')) { e.preventDefault(); if (e.target.dataset.drill) abrirDrill(JSON.parse(e.target.dataset.drill)); else abrirDia(e.target.dataset.dia); return; }
  if (e.key === '/' && !e.target.matches('input,textarea,select')) { const q = document.getElementById('q'); if (q && q.offsetParent) { e.preventDefault(); q.focus(); } }
  if (e.key === 'Escape') { if (document.getElementById('perfil-pop')) { fecharPerfil(); document.getElementById('avatar-btn')?.focus(); return; } fecharModal(); document.getElementById('sidebar')?.classList.remove('open'); }
  if (e.key === 'Enter' && e.target.matches('tr[data-go]')) location.hash = e.target.dataset.go;
  if (e.key === 'Enter' && e.target.id === 'q') { state.q = e.target.value.trim(); if (state.route !== 'busca') location.hash = 'busca'; else render(); }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'perfil') { state.userId = t.value; try { localStorage.setItem('sisc_user', t.value); } catch (err) { /* sem armazenamento */ } render(); toast(`Agora você vê o sistema como ${USER[t.value].nome} (${PAPEIS[USER[t.value].papel]}).`, 'users'); return; }
  if (t.dataset.filtro) { state.filtros[t.dataset.filtro] = t.value; render(); return; }
  if (t.dataset.ag) { state.ag[t.dataset.ag] = t.value; render(); return; }
  if (t.matches('[data-ag-meus]')) { state.ag.meus = t.checked; render(); return; }
  if (t.id === 'nd-tema' || t.id === 'nd-receb') { const a = anteriores(document.getElementById('nd-tema').value, document.getElementById('nd-receb').value || iso(HOJE)); const av = document.getElementById('nd-tema-av'); av.innerHTML = a.length ? `<b style="color:var(--serious)">Tema reincidente:</b> ${a.map((x) => x.id).join(', ')}` : 'Sem ocorrências do tema nos últimos 24 meses.'; return; }
  if (t.dataset.an !== undefined) { TIPOS_PROC[+t.dataset.an].analisar = t.value; toast(`${TIPOS_PROC[+t.dataset.an].nome}: analisar ${t.value === 'Todos' ? 'todos os processos' : 'por amostra (sorteio)'}.`, 'refresh'); return; }
  const mj = t.id.match(/^([js])-(\d{4})-(\d+)$/); if (mj) { const a = APLICACOES.find((x) => x.n === mj[2]); if (a && a.respostas && a.respostas[mj[3]]) { a.respostas[mj[3]][mj[1] === 'j' ? 1 : 2] = t.value; autoSalvo(a); } return; }
  if (t.dataset.anexo) { const a = APLICACOES.find((x) => x.n === t.dataset.n); a.anexos = a.anexos || {}; a.anexos[t.dataset.anexo] = (a.anexos[t.dataset.anexo] || []).concat([...t.files].map((f) => f.name)); autoSalvo(a); render(); toast('Anexo incluído no item.', 'paperclip'); return; }
  if (t.dataset.cienc) { CIENCIA_CFG[t.dataset.cienc] = Math.max(1, +t.value || 1); toast('Regra de ciência atualizada.', 'bell'); return; }
  if (t.dataset.assin) { ASSIN_CFG[t.dataset.assin] = t.dataset.assin === 'prazo' ? Math.max(1, +t.value || 1) : t.value; trilhar('parametros', 'assinatura', 'UPDATE', 'Alterou a regra de assinatura', null, { [t.dataset.assin === 'prazo' ? 'prazo_assinatura' : 'ordem_assinatura']: t.value }); toast('Regra de assinatura atualizada.', 'pen'); return; }
  if (t.dataset.regra) { const r = TIPOS_PROC[+t.dataset.regra]; const ant = USER[r.resp].nome; r.resp = t.value; trilhar('regras_abertura', r.nome, 'UPDATE', 'Alterou o responsável padrão da abertura automática', { responsavel: ant }, { responsavel: USER[r.resp].nome }); toast(`Responsável padrão de ${r.nome}: ${USER[r.resp].nome}.`, 'users'); return; }
  if (t.dataset.pool) { state.pool[t.dataset.pool] = t.value; render(); return; }
  if (t.dataset.tr) { state.trFiltro[t.dataset.tr] = t.value; render(); return; }
  if (t.dataset.demf) { state.demFiltro[t.dataset.demf] = t.value; render(); return; }
  if (t.dataset.plf) { state.plFiltro[t.dataset.plf] = t.value; render(); return; }
  if (t.dataset.act && ACOES[t.dataset.act] && t.tagName === 'INPUT') ACOES[t.dataset.act](t, e);
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-form]');
  if (!f) return;
  e.preventDefault();
  if (f.dataset.form === 'login') { location.hash = eu().troca ? 'primeiro-acesso' : 'inicio'; if (!eu().troca) toast('Sessão iniciada.'); }
  if (f.dataset.form === 'troca') {
    const a = f.querySelector('#t-1').value; const b = f.querySelector('#t-2').value; const err = f.querySelector('#t-erro');
    if (a.length < 10 || !/\d/.test(a) || !/[a-z]/i.test(a)) { err.textContent = 'A senha precisa ter ao menos 10 caracteres, com letras e números.'; err.hidden = false; return; }
    if (a !== b) { err.textContent = 'As senhas não são iguais.'; err.hidden = false; return; }
    eu().troca = false; location.hash = 'inicio'; toast('Senha criada. Bem-vindo ao SisControle.');
  }
  if (f.dataset.form === 'verificar') { state.verificar = f.querySelector('#v-cod').value.trim().toUpperCase(); render(); }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.matches('[data-pool-q],[data-tr-q]')) {
    if (t.matches('[data-pool-q]')) state.pool.q = t.value;
    const q = t.value.trim().toLowerCase();
    const tab = document.getElementById(t.matches('[data-pool-q]') ? 'pool-tab' : 'tr-tab-el');
    tab?.querySelectorAll('tbody tr[data-txt]').forEach((tr) => { tr.hidden = q && !tr.dataset.txt.includes(q); });
  }
});

/* Rascunho automático da resposta da área */
function salvarRasc(it) { it.rascunho.salvo = agoraTxt(); const el = document.getElementById('rs-salvo'); if (el) el.textContent = `Rascunho salvo às ${it.rascunho.salvo.slice(11)}`; }
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset?.rasc) { const it = ITEM[t.dataset.rasc]; it.rascunho.txt = t.value; salvarRasc(it); }
  if (t.dataset?.rascSemj) { const it = ITEM[t.dataset.rascSemj]; it.rascunho.semJ = t.value; salvarRasc(it); }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset?.rascArq) { const it = ITEM[t.dataset.rascArq]; it.rascunho.arqs.push(...[...t.files].map((f) => f.name)); salvarRasc(it); render(); toast('Arquivo anexado ao rascunho.', 'paperclip'); }
  if (t.dataset?.rascSem) { const it = ITEM[t.dataset.rascSem]; it.rascunho.sem = t.checked; document.getElementById('rs-sem-box').hidden = !t.checked; salvarRasc(it); }
});

/* Submenu flutuante: alinha ao item do menu */
function posSub(e) {
  const w = e.target.closest?.('.nav-sub-wrap'); if (!w || document.querySelector('.app.exp') || document.querySelector('.sidebar.open')) return;
  const sub = w.querySelector('.nav-sub'); const r = w.getBoundingClientRect();
  sub.style.top = `${Math.max(8, Math.min(r.top, window.innerHeight - sub.offsetHeight - 8))}px`;
}
document.addEventListener('mouseover', posSub);
document.addEventListener('focusin', posSub);

/* Dica flutuante dos gráficos */
const tip = document.getElementById('tip');
document.addEventListener('mousemove', (e) => {
  const t = e.target.closest?.('[data-tip]');
  if (!t) { tip.hidden = true; return; }
  tip.innerHTML = t.dataset.tip.split('|').map((s, i) => (i === 0 ? `<b>${esc(s)}</b>` : esc(s))).join('<br>') + (t.closest('[data-drill]') ? '<br><i>Clique para ver os itens</i>' : t.matches('.cal-d') ? '<br><i>Clique para abrir o dia</i>' : '');
  tip.classList.toggle('dia', t.matches('.cal-d'));
  tip.hidden = false;
  const x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 10);
  tip.style.left = `${x}px`; tip.style.top = `${e.clientY + 14}px`;
});

rota();
