(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var form = $('#aForm'); if (!form) return;
  var NAMES = { online: 'Online Training', fascia: 'Fascia Training', nutrition: 'Nutrition', psych: 'Sports Psychology', consult: 'Consultation Only' };
  var inited = false, lastPdf = null;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dmy(s) { if (!s) return ''; var p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function inr(n) { return 'Rs. ' + n.toLocaleString('en-IN'); }
  function val(id) { var e = $('#' + id); return e ? e.value.trim() : ''; }
  function radio(name) { var e = $('input[name="' + name + '"]:checked', form); return e ? e.value : ''; }

  /* totals */
  function services() {
    return $$('.svc-row', form).filter(function (r) { return $('input', r).checked; }).map(function (r) {
      var k = r.getAttribute('data-svc');
      return { key: k, name: NAMES[k], fee: +r.getAttribute('data-fee'), freq: $('select', r).value };
    });
  }
  function updateSum() {
    var s = services(), tot = s.reduce(function (a, x) { return a + x.fee; }, 0);
    $('#sumTotal').textContent = '₹' + tot.toLocaleString('en-IN');
    var ul = $('#sumList'); ul.innerHTML = '';
    if (!s.length) { var li = document.createElement('li'); li.className = 'muted'; li.textContent = 'No services selected yet'; ul.appendChild(li); }
    s.forEach(function (x) {
      var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('b');
      a.textContent = x.name; b.textContent = '₹' + x.fee.toLocaleString('en-IN'); li.appendChild(a); li.appendChild(b); ul.appendChild(li);
    });
    $$('.svc-row', form).forEach(function (r) { r.classList.toggle('on', $('input', r).checked); });
    return tot;
  }
  $$('.svc-row input', form).forEach(function (c) {
    c.addEventListener('change', function () {
      if (c.checked) {
        var consult = c.value === 'consult';
        $$('.svc-row input', form).forEach(function (o) { if (o !== c && (consult || o.value === 'consult')) o.checked = false; });
      }
      $('#svcErr').textContent = ''; updateSum();
    });
  });

  /* minor detection + end date */
  function isMinor() {
    var d = val('aDob'); if (!d) return false;
    var b = new Date(d), n = new Date(), a = n.getFullYear() - b.getFullYear();
    if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--;
    return a < 18;
  }
  function syncMinor() { var m = isMinor(); $('#guardianBox').hidden = !m; $('#gSignBox').hidden = !m; }
  ['input','change'].forEach(function (ev) { $('#aDob').addEventListener(ev, syncMinor); $('#aStart').addEventListener(ev, syncEnd); });
  function syncEnd() {
    var v = val('aStart'); if (!v) { $('#aEnd').value = ''; return; }
    var d = new Date(v); d.setFullYear(d.getFullYear() + 1); d.setDate(d.getDate() - 1); $('#aEnd').value = iso(d);
  }

  /* validation */
  function setErr(id, msg) {
    var e = $('#' + id), er = $('#' + id + 'Err'); if (er) er.textContent = msg || '';
    if (e && e.tagName) { if (msg) e.setAttribute('aria-invalid', 'true'); else e.removeAttribute('aria-invalid'); }
    return !msg;
  }
  form.addEventListener('input', function (e) { if (e.target.removeAttribute) e.target.removeAttribute('aria-invalid'); var er = $('#' + e.target.id + 'Err'); if (er) er.textContent = ''; });
  form.addEventListener('change', function (e) { if (e.target.type === 'radio') { var er = $('#' + e.target.name + 'Err'); if (er) er.textContent = ''; } if (e.target.id === 'aDecl') $('#aDeclErr').textContent = ''; });
  function validate() {
    var first = null, ok = true;
    function need(id, msg) { var good = !!val(id); if (!setErr(id, good ? '' : msg)) { ok = false; if (!first) first = $('#' + id); } }
    need('aDate', 'Pick the agreement date.'); need('aName', 'Enter your full name.'); need('aDob', 'Enter your date of birth.');
    need('aPhone', 'Enter a contact number.');
    var em = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val('aEmail')); if (!setErr('aEmail', em ? '' : 'Enter a valid email address.')) { ok = false; first = first || $('#aEmail'); }
    need('aSport', 'Enter your sport or event.'); need('aAddr', 'Enter your address.');
    need('eName2', 'Enter a name.'); need('eRel', 'Enter the relationship.'); need('ePhone2', 'Enter a contact number.');
    if (isMinor()) { need('gName', 'Enter the guardian name.'); need('gRel', 'Enter the relationship.'); need('gPhone', 'Enter a contact number.'); need('gSign', 'Guardian signature is required.'); }
    need('aStart', 'Pick a start date.');
    if (!services().length) { $('#svcErr').textContent = 'Select at least one service.'; ok = false; first = first || $('#svcList'); }
    ['mode', 'comp', 'media'].forEach(function (n) {
      var good = !!radio(n); $('#' + n + 'Err').textContent = good ? '' : 'Choose one option.';
      if (!good) { ok = false; first = first || $('#' + n + 'Err'); }
    });
    need('aLoc', 'Enter the training location.'); need('aJur', 'Enter the city.'); need('aPlace', 'Enter the place of signing.');
    need('aInit', 'Add your initials.'); need('aSign', 'Type your full name to sign.'); need('aSignDate', 'Pick the signing date.');
    if (!$('#aDecl').checked) { $('#aDeclErr').textContent = 'Please confirm the declaration.'; ok = false; first = first || $('#aDecl'); }
    return { ok: ok, first: first };
  }

  /* collect */
  function collect() {
    var s = services(), tot = s.reduce(function (a, x) { return a + x.fee; }, 0);
    return {
      no: val('aNo'), date: val('aDate'), name: val('aName'), dob: val('aDob'), phone: val('aPhone'), email: val('aEmail'), sport: val('aSport'), addr: val('aAddr'),
      em: { name: val('eName2'), rel: val('eRel'), phone: val('ePhone2'), alt: val('eAlt') },
      minor: isMinor(), g: { name: val('gName'), rel: val('gRel'), phone: val('gPhone'), email: val('gEmail'), sign: val('gSign') },
      start: val('aStart'), end: val('aEnd'), services: s, total: tot, due: val('aDue') || $('#aDue').value, pay: $('#aPay').value, payDet: val('aPayDet'),
      mode: radio('mode'), loc: val('aLoc'), rev: $('#aRev').value, comp: radio('comp'), cond: val('aCond'), meds: val('aMeds'), media: radio('media'),
      jur: val('aJur'), init: val('aInit'), sign: val('aSign'), signDate: val('aSignDate'), place: val('aPlace')
    };
  }

  /* PDF */
  function A(s) { return String(s == null ? '' : s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/₹/g, 'Rs. ').replace(/[^\x20-\x7E -ÿ]/g, ''); }
  function buildPdf(d) {
    var J = window.jspdf && window.jspdf.jsPDF; if (!J) throw new Error('PDF library missing');
    var doc = new J({ unit: 'mm', format: 'a4' }), W = 210, H = 297, M = 16, CW = W - 2 * M, y = 0;
    var INK = [30, 30, 30], LIME = [217, 242, 79], MUT = [106, 105, 99], LINE = [221, 221, 216], SOFT = [242, 242, 239];
    function fill(c) { doc.setFillColor(c[0], c[1], c[2]); } function stroke(c) { doc.setDrawColor(c[0], c[1], c[2]); } function ink(c) { doc.setTextColor(c[0], c[1], c[2]); }
    function head() {
      fill(INK); doc.rect(0, 0, W, 14, 'F'); fill(LIME); doc.circle(M + 2, 7, 2, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(10); ink([251, 248, 241]); doc.text('OTTAM', M + 7, 8.2);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.text('ATHLETE TRAINING AGREEMENT  |  ' + A(d.no), W - M, 8.2, { align: 'right' });
      y = 24;
    }
    function need(h) { if (y + h > H - 18) { doc.addPage(); head(); } }
    function title(n, t) {
      need(16); y += 3; fill(LIME); doc.roundedRect(M, y, 9, 7, 2, 2, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); ink(INK); doc.text(n, M + 4.5, y + 4.8, { align: 'center' });
      doc.setFontSize(11.5); doc.text(A(t), M + 13, y + 5); y += 11;
    }
    function sub(t) { need(12); y += 2.5; doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); ink(MUT); doc.text(A(t).toUpperCase(), M, y); y += 4.5; }
    function para(t, o) {
      o = o || {}; doc.setFont('helvetica', o.bold ? 'bold' : 'normal'); doc.setFontSize(o.size || 9); ink(o.color || INK);
      var lines = doc.splitTextToSize(A(t), o.w || CW);
      lines.forEach(function (l) { need(5); doc.setFont('helvetica', o.bold ? 'bold' : 'normal'); doc.setFontSize(o.size || 9); ink(o.color || INK); doc.text(l, o.x || M, y); y += o.lh || 4.5; });
      y += o.gap == null ? 1.5 : o.gap;
    }
    function pairs(list, cols) {
      cols = cols || 2; var cw = (CW - (cols - 1) * 6) / cols;
      for (var i = 0; i < list.length; i += cols) {
        var row = list.slice(i, i + cols), hh = 0, ls = row.map(function (p) { doc.setFontSize(9.5); var l = doc.splitTextToSize(A(p[1]) || '-', cw - 2); hh = Math.max(hh, l.length); return l; });
        var bh = 9 + (hh - 1) * 4.4; need(bh + 2);
        row.forEach(function (p, k) {
          var x = M + k * (cw + 6);
          fill(SOFT); doc.roundedRect(x, y, cw, bh, 2, 2, 'F');
          doc.setFont('helvetica', 'bold'); doc.setFontSize(6.5); ink(MUT); doc.text(A(p[0]).toUpperCase(), x + 2.5, y + 3.6);
          doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5); ink(INK); doc.text(ls[k], x + 2.5, y + 7.6);
        });
        y += bh + 2.4;
      }
    }
    function box(checked, x, yy) { stroke(INK); doc.setLineWidth(.3); doc.roundedRect(x, yy - 3, 3.4, 3.4, .6, .6, 'S'); if (checked) { fill(LIME); doc.roundedRect(x + .4, yy - 2.6, 2.6, 2.6, .4, .4, 'F'); doc.setLineWidth(.5); doc.line(x + .8, yy - 1.2, x + 1.5, yy - .5); doc.line(x + 1.5, yy - .5, x + 2.7, yy - 2.3); } }
    function opts(list, sel) {
      list.forEach(function (o) {
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
        var ls = doc.splitTextToSize(A(o), CW - 8); need(ls.length * 4.4 + 1.5);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(9); ink(INK);
        box(o === sel, M, y); ls.forEach(function (l) { doc.text(l, M + 6, y); y += 4.4; }); y += 1.2;
      });
    }
    /* cover */
    head();
    doc.setFont('helvetica', 'bold'); doc.setFontSize(24); ink(INK); doc.text('Athlete Training Agreement', M, y + 6);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); ink(MUT); doc.text('ONE-YEAR PERSONALISED COACHING PROGRAM', M, y + 12.5); y += 19;
    para('This agreement sets out the training services, monthly fees and one-year commitment between the Coach and the Athlete. The Athlete keeps 100% of all cash awards and other earnings from sport.', { gap: 3 });
    pairs([['Agreement no.', d.no], ['Date of agreement', dmy(d.date)]]);
    [['12', 'Month program', 'Fixed one-year term'], ['Fixed', 'Monthly fee', 'No hidden charges'], ['0%', 'Of your earnings', 'Prize money stays yours']].forEach(function (s, i) {
      var cw = (CW - 8) / 3, x = M + i * (cw + 4); fill(INK); doc.roundedRect(x, y, cw, 22, 3, 3, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(16); ink(LIME); doc.text(s[0], x + 4, y + 9);
      doc.setFontSize(6.8); ink([251, 248, 241]); doc.text(s[1].toUpperCase(), x + 4, y + 14); doc.setFont('helvetica', 'normal'); ink([190, 190, 185]); doc.text(s[2], x + 4, y + 18.5);
    });
    y += 27;
    title('01', 'Parties and contact details');
    sub('The coach'); pairs([['Coach name', 'Pradeep Senthil Kumar'], ['Program name', 'OTTAM'], ['Contact no.', '+91 84890 06762'], ['Email', 'teampradeepsk@gmail.com'], ['Address', 'Coimbatore, India']]);
    sub('The athlete'); pairs([['Full name', d.name], ['Date of birth', dmy(d.dob)], ['Contact no.', d.phone], ['Email', d.email], ['Sport / event', d.sport], ['Address', d.addr]]);
    sub('Emergency contact'); pairs([['Name', d.em.name], ['Relationship', d.em.rel], ['Contact no.', d.em.phone], ['Alternate no.', d.em.alt]]);
    if (d.minor) { sub('Parent or guardian (athlete under 18)'); pairs([['Name', d.g.name], ['Relationship', d.g.rel], ['Contact no.', d.g.phone], ['Email', d.g.email]]); para('For an Athlete under 18, the parent or legal guardian is the contracting party responsible for consent and payments. The minor signs only to acknowledge participation.', { size: 8.5, color: MUT }); }
    title('02', 'Contract period and commitment');
    pairs([['Start date', dmy(d.start)], ['End date', dmy(d.end)]]);
    para('The dates above cover one full year (12 months). The Athlete commits to remain in the program for that period to support consistent training and long-term development, subject to the early exit terms in clause 10. Performance improvements, selection, medals and earnings are not guaranteed. If the Athlete progresses well, the parties may extend the program through a new written agreement stating the new term and fees. Extension is by mutual consent and is never automatic.');
    title('03', 'Monthly fees and payments');
    pairs([['Total monthly fee', inr(d.total)], ['Due day each month', d.due], ['Payment method', d.pay], ['UPI / bank details', d.payDet]]);
    para('Payment schedule. The first monthly fee is due on the start date. After that, the fee is due on the agreed day each month. The Coach will give a receipt or payment confirmation for every payment.', { size: 8.5 });
    para('Fixed fee. The monthly fee is payable during active enrolment regardless of competition results or earnings. It stays fixed for this one-year term unless both parties agree otherwise in writing. Any part-month charge must be agreed in writing before signing.', { size: 8.5 });
    para('Late payment. If a fee is more than 15 days overdue, the Coach may pause sessions after giving written notice (email or message) until payment is made. No late fee or interest will be charged.', { size: 8.5 });
    para('Separate costs. Competition entry, travel, accommodation, gym access, equipment and medical expenses are separate unless expressly included in writing. No extra charge may be added without the prior written approval of the Athlete or contracting guardian.', { size: 8.5 });
    title('04', 'No share of sports earnings');
    need(30); fill(INK); var tl = doc.splitTextToSize('The Coach will not take, demand or claim any percentage, commission or share of the Athlete\'s prize money, cash awards, performance bonuses, scholarships, stipends, sponsorships, endorsements, appearance fees or any other earnings through sport, whether received during or after this agreement. All such earnings belong to the Athlete. Only the agreed coaching fees, any applicable exit fee and separately approved expenses are payable.', CW - 10);
    var bh = 14 + tl.length * 4.4; doc.roundedRect(M, y, CW, bh, 3, 3, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(8); ink(LIME); doc.text('ZERO-COMMISSION PROMISE', M + 5, y + 6.5);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); ink([251, 248, 241]); tl.forEach(function (l, i) { doc.text(l, M + 5, y + 12 + i * 4.4); }); y += bh + 4;
    title('05', 'Athlete program and services');
    para('The program is personalised around the Athlete\'s interests, chosen events, goals, availability and feedback, with adjustments for training readiness and safety. The monthly fee is the total of the selected services.', { size: 8.5 });
    sub('Selected services');
    d.services.forEach(function (s) {
      need(8); fill(SOFT); doc.roundedRect(M, y - 4, CW, 7.5, 2, 2, 'F'); box(true, M + 2.5, y); doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5); ink(INK); doc.text(A(s.name), M + 9, y);
      doc.setFont('helvetica', 'normal'); doc.text(inr(s.fee), W - M - 34, y, { align: 'right' }); doc.text(A(s.freq), W - M - 3, y, { align: 'right' }); y += 8.5;
    });
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10.5); ink(INK); doc.text('TOTAL MONTHLY FEE', M + 2, y + 1); doc.text(inr(d.total), W - M - 3, y + 1, { align: 'right' }); y += 8;
    pairs([['Training mode', d.mode], ['Progress reviews', d.rev], ['Training location', d.loc]], 3);
    sub('Competition planning'); opts(['The Athlete provides the competition schedule.', 'The Coach prepares the schedule in consultation with the Athlete.', 'The Athlete and Coach prepare it together.'], d.comp);
    para('Final competition choices reflect the Athlete\'s interests and are discussed together. Planning does not guarantee entry, qualification or selection. Fascia training, nutrition guidance and sports psychology support are coaching services and do not replace medical, dietetic or mental health treatment.', { size: 8.5, color: MUT });
    title('06', 'Sessions, scheduling and communication');
    para('Rescheduling. The Athlete will give at least 24 hours\' notice to cancel or move a session. Sessions missed without notice may not be rescheduled.', { size: 8.5 });
    para('Coach cancellations. If the Coach cancels a session, it will be rescheduled at a mutually convenient time or adjusted in the monthly plan.', { size: 8.5 });
    para('Communication. Day-to-day communication will be through the agreed channel (phone, WhatsApp or email) during reasonable hours, except for urgent injury or safety matters.', { size: 8.5 });
    title('07', 'Health, safety and medical');
    para('Health disclosure. Before starting, the Athlete (or guardian) will tell the Coach in writing about any medical condition, past or current injury, allergy or medication that may affect training, and will update the Coach promptly if anything changes. Medical clearance. The Coach may ask for a medical fitness certificate before starting, or before returning after an injury or illness. Training risk. Sport and training carry natural risks of injury. The Coach will plan and supervise training with reasonable care, and the Athlete will stop and report pain, dizziness or any unusual symptom immediately. Emergencies. In an emergency, the Coach may arrange first aid or medical help and will contact the emergency contact listed in clause 1 as soon as possible.', { size: 8.5 });
    pairs([['Known conditions / injuries', d.cond || 'None stated'], ['Medications / allergies', d.meds || 'None stated']]);
    title('08', 'Clean sport and fair play');
    para('Both parties commit to clean sport. The Athlete will follow the anti-doping rules of NADA India, World Athletics and any other governing body that applies to them. The Coach will never supply, recommend or encourage any prohibited substance or method, and the Athlete will check any supplement or medicine before use. Both parties will treat each other, officials and other athletes with respect.', { size: 8.5 });
    title('09', 'Media consent and privacy');
    para('Personal and health information shared under this agreement will be kept confidential and used only for coaching, safety and payment purposes.', { size: 8.5 });
    sub('Photos and videos'); opts(['I agree that photos and videos of my training and results may be shared on OTTAM\'s social media and promotional material.', 'I agree to sharing only with my approval of each post.', 'I do not agree to my photos or videos being shared.'], d.media);
    para('Consent may be withdrawn at any time in writing; content already published will be removed from the Coach\'s own accounts within 7 days where reasonably possible. For a minor, the parent or guardian decides.', { size: 8.5, color: MUT });
    title('10', 'Participation, early exit and termination');
    para('The Athlete agrees to communicate honestly, follow the agreed program responsibly, report injuries or concerns promptly and discuss changes to training or competition plans. The Coach agrees to provide the agreed services with reasonable care and to review and adjust training based on the Athlete\'s feedback and progress.', { size: 8.5 });
    para('Early exit by the Athlete. If the Athlete voluntarily leaves before completing one year, a one-time exit fee of INR 999 is payable within 7 days of the exit date, subject to applicable law. The Athlete must notify the Coach in writing, including by email or message; no further notice period is required. Fees already earned for coaching provided remain payable. Monthly fees for the unused remainder of the year do not become payable merely because of early exit.', { size: 8.5 });
    para('When no exit fee applies. No exit fee applies where the Coach ends the program, the Coach materially fails to provide the agreed services, the parties agree to waive it, or the Athlete must stop for a documented medical reason.', { size: 8.5 });
    para('Termination by the Coach. The Coach may end this agreement with 7 days\' written notice for repeated non-payment, serious misconduct or a safety concern, or immediately for a doping violation. No exit fee is charged in these cases.', { size: 8.5 });
    para('Refunds. Any unused prepaid coaching fees will be refunded proportionately within 14 days of exit or termination. Pauses. Any pause (for example for injury, exams or travel) and its effect on fees or the end date must be agreed in writing.', { size: 8.5 });
    title('11', 'General terms');
    para('Changes to this agreement must be agreed in writing by both parties. The parties will first try to resolve any concern through honest discussion. Indian law applies, subject to mandatory rights, and the competent courts at the city named below will have jurisdiction. Each party receives a signed copy. All blanks must be completed before signing.', { size: 8.5 });
    pairs([['Jurisdiction (city)', d.jur], ['Copies', 'Two originals']]);
    title('12', 'Declarations and signatures');
    para('COACH DECLARATION. I confirm that I will not take any share of the Athlete\'s cash awards or other sports earnings, as stated in clause 4, and that I will deliver the agreed services with reasonable care.', { size: 8.5 });
    para('ATHLETE / GUARDIAN DECLARATION. I have read and understood this agreement, including the one-year term, monthly fee, services, health disclosure, media consent and the INR 999 early exit fee, and I agree voluntarily. For a minor, the parent or guardian signs as the contracting party.', { size: 8.5, gap: 4 });
    function sig(label, name, date) {
      need(26); stroke(LINE); doc.setLineWidth(.3); doc.line(M, y + 12, M + 100, y + 12);
      doc.setFont('helvetica', 'bolditalic'); doc.setFontSize(15); ink(INK); doc.text(A(name), M, y + 9);
      doc.setFont('helvetica', 'bold'); doc.setFontSize(7); ink(MUT); doc.text(A(label).toUpperCase(), M, y + 16);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9); ink(INK); doc.text('Date: ' + (date ? dmy(date) : '___/___/______'), M + 110, y + 11); y += 22;
    }
    sig('Coach signature', 'Pradeep Senthil Kumar', '');
    sig('Athlete signature', d.sign, d.signDate);
    if (d.minor) sig('Parent / guardian signature', d.g.sign, d.signDate);
    pairs([['Place of signing', d.place], ['Initials (athlete / guardian)', d.init]]);
    /* footers */
    var n = doc.getNumberOfPages();
    for (var p = 1; p <= n; p++) {
      doc.setPage(p); stroke(LINE); doc.setLineWidth(.3); doc.line(M, H - 13, W - M, H - 13);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); ink(MUT);
      doc.text('Initials:  Coach ______    Athlete / Guardian  ' + A(d.init), M, H - 8);
      doc.text('Page ' + p + ' of ' + n, W - M, H - 8, { align: 'right' });
    }
    return doc;
  }

  function fileName(d) { return 'Ottam_Athlete_Agreement_' + (d.name || 'athlete').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '') + '.pdf'; }
  function savePdf(btnNote) {
    if (!lastPdf) return Promise.resolve();
    var data = lastPdf.doc.output('arraybuffer');
    return window.claude && window.claude.use ? window.claude.use('downloads').then(function (dl) {
      if (!dl) throw { code: 'unavailable' };
      return dl.save({ filename: lastPdf.name, data: data });
    }) : Promise.reject({ code: 'unavailable' });
  }
  function report(p) {
    var el = $('#aDoneP');
    p.then(function () { el.textContent = 'Saved ' + lastPdf.name + '. Share a copy with the coach: each party receives a signed copy.'; })
     .catch(function (e) {
       var c = e && e.code;
       el.textContent = c === 'declined' ? 'The save was cancelled. Press the button below to save the PDF.' :
         'Saving is not available in this view. Open the page in Claude in a browser to save the PDF.';
     });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = validate();
    if (!v.ok) { if (v.first) { v.first.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (v.first.focus) try { v.first.focus({ preventScroll: true }); } catch (x) { } } return; }
    var d = collect(), doc;
    try { doc = buildPdf(d); } catch (err) { $('#aSubNote').textContent = 'Could not build the PDF. Please try again.'; return; }
    lastPdf = { doc: doc, name: fileName(d) };
    form.hidden = true; $('.asum').hidden = true; $('#aDone').hidden = false;
    $('#aDoneT').textContent = 'Thanks, ' + d.name.split(' ')[0] + '.';
    $('#aDoneP').textContent = 'Your agreement is ready. Confirm the save to keep the PDF.';
    window.scrollTo(0, 0);
    report(savePdf());
  });
  $('#aAgain').addEventListener('click', function () { report(savePdf()); });

  /* init on view show */
  window._athleteInit = function () {
    if (inited) return; inited = true;
    var now = new Date(), no = 'OTT-' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + (1000 + Math.floor(Math.random() * 9000));
    $('#aNo').value = no; $('#aDate').value = iso(now); $('#aSignDate').value = iso(now);
    var l = window._lead; if (l) { $('#aName').value = l.name; $('#aEmail').value = l.email; }
    updateSum();
  };
  if (location.hash === '#athlete') window._athleteInit();
})();
