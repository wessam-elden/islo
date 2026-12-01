// "Your country": the method Islo picks for it, its angles, what it was checked against and how
// close it came (docs\review-2026-11-10.md, F6: the official timetables and about 110 mosques in
// 21 countries, week by week). Honest where it isn't exact.
(function () {
  const box = document.querySelector('.checker');
  if (!box) return;
  const ar = document.documentElement.lang === 'ar';
  const off = ar ? 'التقويم الرسمي' : 'The official timetable';
  const mosques = ar ? 'ما تتفق عليه مساجد المدن' : 'What the cities\' mosques agree on';
  const min1 = ar ? 'في حدود دقيقة' : 'Within a minute';
  const half = ar ? 'في حدود نصف دقيقة' : 'Within half a minute';
  const d = (en, a) => (ar ? a : en);
  // code, country, method, Fajr / Isha, checked against, how close
  const rows = [
    ['EG', d('Egypt', 'مصر'), d('Egyptian General Authority of Survey', 'الهيئة المصرية العامة للمساحة'), '19.5° / 17.5°', off, min1],
    ['SA', d('Saudi Arabia', 'السعودية'), d('Umm al-Qura', 'أم القرى'), d('18.5° / 90 min after Maghrib', '18.5° / 90 دقيقة بعد المغرب'), off, min1],
    ['AE', d('United Arab Emirates', 'الإمارات'), d('The UAE\'s official method', 'الطريقة الرسمية في الإمارات'), '18.2° / 18.2°', d('Dubai\'s official timetable', 'التقويم الرسمي لدبي'), half],
    ['KW', d('Kuwait', 'الكويت'), d('Kuwait', 'الكويت'), '18° / 17.5°', mosques, min1],
    ['QA', d('Qatar', 'قطر'), d('Qatar', 'قطر'), d('18° / 90 min after Maghrib', '18° / 90 دقيقة بعد المغرب'), mosques, half],
    ['BH', d('Bahrain', 'البحرين'), d('Bahrain', 'البحرين'), '18.2° / 17.8°', mosques, half],
    ['OM', d('Oman', 'عُمان'), d('Oman', 'عُمان'), '18° / 18°', mosques, d('Within a minute and a half (each wilaya has its own point)', 'في حدود دقيقة ونصف (لكل ولاية نقطتها)')],
    ['IQ', d('Iraq', 'العراق'), d('Iraq', 'العراق'), '18° / 17°', mosques, min1],
    ['SY', d('Syria', 'سوريا'), d('Syria', 'سوريا'), '18° / 17°', mosques, min1],
    ['JO', d('Jordan', 'الأردن'), d('Jordan', 'الأردن'), '18° / 18°', d('Jordan\'s Iftaa timetable and mosques', 'تقويم دائرة الإفتاء والمساجد'), d('Within a minute in Amman and Irbid', 'في حدود دقيقة في عمّان وإربد')],
    ['PS', d('Palestine', 'فلسطين'), d('Palestine', 'فلسطين'), '18° / 18°', mosques, min1],
    ['LB', d('Lebanon', 'لبنان'), d('Lebanon', 'لبنان'), '19.5° / 17.5°', mosques, d('Up to 4 minutes at Maghrib (it changes with a mosque\'s height)', 'حتى 4 دقائق في المغرب (يتغير بارتفاع المسجد)')],
    ['LY', d('Libya', 'ليبيا'), d('Libya', 'ليبيا'), '18.5° / 18.5°', mosques, half],
    ['TN', d('Tunisia', 'تونس'), d('Tunisia', 'تونس'), '18° / 18°', mosques, half],
    ['DZ', d('Algeria', 'الجزائر'), d('Algeria', 'الجزائر'), '18° / 17°', mosques, min1],
    ['MA', d('Morocco', 'المغرب'), d('Morocco', 'المغرب'), '19° / 17°', mosques, half],
    ['TR', d('Türkiye', 'تركيا'), 'Diyanet', '18° / 17°', d('Diyanet\'s timetable', 'تقويم رئاسة الشؤون الدينية'), min1],
    ['MY', d('Malaysia', 'ماليزيا'), 'JAKIM', '18° / 18°', d('JAKIM\'s timetable', 'تقويم JAKIM'), min1],
    ['SG', d('Singapore', 'سنغافورة'), 'MUIS', '20° / 18°', d('MUIS\'s timetable', 'تقويم MUIS'), min1],
    ['ID', d('Indonesia', 'إندونيسيا'), 'Kemenag', '20° / 18°', d('Kemenag\'s timetable', 'تقويم Kemenag'), d('Within a minute (high cities: Maghrib up to 5 minutes early)', 'في حدود دقيقة (المدن المرتفعة: المغرب حتى 5 دقائق مبكرًا)')],
    ['US', d('USA and Canada', 'أمريكا وكندا'), 'ISNA', '15° / 15°', d('Mosques in New York, Dearborn, Montreal', 'مساجد نيويورك وديربورن ومونتريال'), d('The same as most mosques', 'مثل أغلب المساجد')],
  ];
  const select = box.querySelector('select');
  rows.forEach((r) => { const o = document.createElement('option'); o.value = r[0]; o.textContent = r[1]; select.appendChild(o); });
  const out = box.querySelectorAll('dd');
  function pick() {
    const r = rows.find((x) => x[0] === select.value) || rows[0];
    out[0].textContent = r[2];
    // "Fajr 19.5° · Isha 17.5°": each angle named, so it reads the same way round in Arabic.
    const [fajr, isha] = r[3].split(' / ');
    out[1].innerHTML = d('Fajr ', 'الفجر ') + '<bdi>' + fajr + '</bdi> · ' + d('Isha ', 'العشاء ') + '<bdi>' + isha + '</bdi>';
    out[2].textContent = r[4];
    out[3].textContent = r[5];
  }
  select.addEventListener('change', pick);
  pick();
})();
