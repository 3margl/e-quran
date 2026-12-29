/* =====================================================================
   قلم Qalm - صانع ريلز القرآن الكريم (الإصدار المصلح والمستقر)
   كل المحتوى يُجلب من الإنترنت: الآيات، أصوات القراء، الخطوط.
   ===================================================================== */

(function () {
  'use strict';

  // ==================== مصادر الإنترنت ====================
  const QURAN_API = 'https://api.alquran.cloud/v1';
  const SURAH_NAMES_AR = [
    'الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس',
    'هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه',
    'الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم',
    'لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر',
    'فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق',
    'الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة',
    'الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج',
    'نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس',
    'التكوير','الإنفطار','المطففين','الإنشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد',
    'الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات',
    'القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر',
    'المسد','الإخلاص','الفلق','الناس'
  ];

  let RECITERS = [];

  const ARABIC_RECITER_NAMES = {
    'Abdul Basit Murattal': 'عبد الباسط عبد الصمد - مرتل',
    'Abdul Basit Mujawwad': 'عبد الباسط عبد الصمد - مجود',
    'Abdullah Basfar': 'عبد الله بصفر',
    'Abdurrahmaan As-Sudais': 'عبد الرحمن السديس',
    'AbdulSamad QuranExplorer.Com': 'عبد الباسط عبد الصمد',
    'Abu Bakr Ash-Shaatree': 'أبو بكر الشاطري',
    'Ahmed ibn Ali al-Ajamy QuranExplorer.Com': 'أحمد بن علي العجمي',
    'Ahmed ibn Ali al-Ajamy KetabAllah.Net': 'أحمد بن علي العجمي',
    'Alafasy': 'مشاري راشد العفاسي',
    'Ghamadi': 'سعد الغامدي',
    'Hani Rifai': 'هاني الرفاعي',
    'Husary': 'محمود خليل الحصري',
    'Husary Mujawwad': 'محمود خليل الحصري - مجود',
    'Hudhaify': 'علي الحذيفي',
    'Ibrahim Akhdar': 'إبراهيم الأخضر',
    'Maher Al Muaiqly': 'ماهر المعيقلي',
    'Menshawi': 'محمد صديق المنشاوي',
    'Minshawy Mujawwad': 'محمد صديق المنشاوي - مجود',
    'Minshawy Murattal': 'محمد صديق المنشاوي - مرتل',
    'Mohammad al Tablaway': 'محمد الطبلاوي',
    'Muhammad Ayyoub': 'محمد أيوب',
    'Muhammad Jibreel': 'محمد جبريل',
    'Mustafa Ismail': 'مصطفى إسماعيل',
    'Saood bin Ibraaheem Ash-Shuraym': 'سعود الشريم',
    'Saood ash-Shuraym': 'سعود الشريم',
    'Mahmoud Ali Al-Banna': 'محمود علي البنا',
    'Salah Al Budair': 'صلاح البدير',
    'Muhammad AbdulKareem': 'محمد عبد الكريم',
    'Yasser Ad-Dussary': 'ياسر الدوسري',
    'Nasser Alqatami': 'ناصر القطامي',
    'Ali Jaber': 'علي جابر',
    'Fares Abbad': 'فارس عباد',
    'Yaser Salamah': 'ياسر سلامة'
  };

  const RECITATION_CATALOG = [
    ['Abdul_Basit_Murattal_64kbps','Abdul Basit Murattal','64kbps'],
    ['Abdul_Basit_Murattal_192kbps','Abdul Basit Murattal','192kbps'],
    ['Abdul_Basit_Mujawwad_128kbps','Abdul Basit Mujawwad','128kbps'],
    ['Abdullah_Basfar_32kbps','Abdullah Basfar','32kbps'],
    ['Abdullah_Basfar_64kbps','Abdullah Basfar','64kbps'],
    ['Abdullah_Basfar_192kbps','Abdullah Basfar','192kbps'],
    ['Abdurrahmaan_As-Sudais_64kbps','Abdurrahmaan As-Sudais','64kbps'],
    ['Abdurrahmaan_As-Sudais_192kbps','Abdurrahmaan As-Sudais','192kbps'],
    ['AbdulSamad_64kbps_QuranExplorer.Com','AbdulSamad QuranExplorer.Com','64kbps'],
    ['Abu_Bakr_Ash-Shaatree_64kbps','Abu Bakr Ash-Shaatree','64kbps'],
    ['Abu_Bakr_Ash-Shaatree_128kbps','Abu Bakr Ash-Shaatree','128kbps'],
    ['Ahmed_ibn_Ali_al-Ajamy_64kbps_QuranExplorer.Com','Ahmed ibn Ali al-Ajamy QuranExplorer.Com','64kbps'],
    ['Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net','Ahmed ibn Ali al-Ajamy KetabAllah.Net','128kbps'],
    ['Alafasy_64kbps','Alafasy','64kbps'],
    ['Alafasy_128kbps','Alafasy','128kbps'],
    ['Ghamadi_40kbps','Ghamadi','40kbps'],
    ['Hani_Rifai_64kbps','Hani Rifai','64kbps'],
    ['Hani_Rifai_192kbps','Hani Rifai','192kbps'],
    ['Husary_64kbps','Husary','64kbps'],
    ['Husary_128kbps','Husary','128kbps'],
    ['Husary_Mujawwad_64kbps','Husary Mujawwad','64kbps'],
    ['Husary_128kbps_Mujawwad','Husary Mujawwad','128kbps'],
    ['Hudhaify_32kbps','Hudhaify','32kbps'],
    ['Hudhaify_64kbps','Hudhaify','64kbps'],
    ['Hudhaify_128kbps','Hudhaify','128kbps'],
    ['Ibrahim_Akhdar_32kbps','Ibrahim Akhdar','32kbps'],
    ['Ibrahim_Akhdar_64kbps','Ibrahim Akhdar','64kbps'],
    ['Maher_AlMuaiqly_64kbps','Maher Al Muaiqly','64kbps'],
    ['MaherAlMuaiqly128kbps','Maher Al Muaiqly','128kbps'],
    ['Menshawi_16kbps','Menshawi','16kbps'],
    ['Menshawi_32kbps','Menshawi','32kbps'],
    ['Minshawy_Mujawwad_64kbps','Minshawy Mujawwad','64kbps'],
    ['Minshawy_Mujawwad_192kbps','Minshawy Mujawwad','192kbps'],
    ['Minshawy_Murattal_128kbps','Minshawy Murattal','128kbps'],
    ['Mohammad_al_Tablaway_64kbps','Mohammad al Tablaway','64kbps'],
    ['Mohammad_al_Tablaway_128kbps','Mohammad al Tablaway','128kbps'],
    ['Muhammad_Ayyoub_128kbps','Muhammad Ayyoub','128kbps'],
    ['Muhammad_Ayyoub_64kbps','Muhammad Ayyoub','64kbps'],
    ['Muhammad_Ayyoub_32kbps','Muhammad Ayyoub','32kbps'],
    ['Muhammad_Jibreel_64kbps','Muhammad Jibreel','64kbps'],
    ['Muhammad_Jibreel_128kbps','Muhammad Jibreel','128kbps'],
    ['Mustafa_Ismail_48kbps','Mustafa Ismail','48kbps'],
    ['Saood_ash-Shuraym_64kbps','Saood bin Ibraaheem Ash-Shuraym','64kbps'],
    ['Saood_ash-Shuraym_128kbps','Saood bin Ibraaheem Ash-Shuraym','128kbps'],
    ['English/Sahih_Intnl_Ibrahim_Walk_192kbps','English - Ibrahim Walk','192kbps'],
    ['MultiLanguage/Basfar_Walk_192kbps','Basfar Walk','192kbps'],
    ['translations/Makarem_Kabiri_16Kbps','Persian - Makarem Kabiri','16kbps'],
    ['translations/Fooladvand_Hedayatfar_40Kbps','Persian - Fooladvand Hedayatfar','40kbps'],
    ['Parhizgar_48kbps','Parhizgar','48kbps'],
    ['translations/azerbaijani/balayev','Balayev','64kbps'],
    ['Salaah_AbdulRahman_Bukhatir_128kbps','Salaah AbdulRahman Bukhatir','128kbps'],
    ['Muhsin_Al_Qasim_192kbps','Muhsin Al Qasim','192kbps'],
    ['Abdullaah_3awwaad_Al-Juhaynee_128kbps','Abdullaah Al-Juhaynee','128kbps'],
    ['Salah_Al_Budair_128kbps','Salah Al Budair','128kbps'],
    ['Abdullah_Matroud_128kbps','Abdullah Matroud','128kbps'],
    ['Ahmed_Neana_128kbps','Ahmed Neana','128kbps'],
    ['Muhammad_AbdulKareem_128kbps','Muhammad AbdulKareem','128kbps'],
    ['khalefa_al_tunaiji_64kbps','Khalefa Al-Tunaiji','64kbps'],
    ['mahmoud_ali_al_banna_32kbps','Mahmoud Ali Al-Banna','32kbps'],
    ['warsh/warsh_ibrahim_aldosary_128kbps','Warsh - Ibrahim Al-Dosary','128kbps'],
    ['warsh/warsh_yassin_al_jazaery_64kbps','Warsh - Yassin Al-Jazaery','64kbps'],
    ['warsh/warsh_Abdul_Basit_128kbps','Warsh - Abdul Basit','128kbps'],
    ['translations/urdu_shamshad_ali_khan_46kbps','Urdu - Shamshad Ali Khan','46kbps'],
    ['Karim_Mansoori_40kbps','Karim Mansoori','40kbps'],
    ['Husary_Muallim_128kbps','Husary Muallim','128kbps'],
    ['Khaalid_Abdullaah_al-Qahtaanee_192kbps','Khalid Abdullah al-Qahtanee','192kbps'],
    ['Yasser_Ad-Dussary_128kbps','Yasser Ad-Dussary','128kbps'],
    ['Nasser_Alqatami_128kbps','Nasser Alqatami','128kbps'],
    ['Ali_Hajjaj_AlSuesy_128kbps','Ali Hajjaj AlSuesy','128kbps'],
    ['Sahl_Yassin_128kbps','Sahl Yassin','128kbps'],
    ['ahmed_ibn_ali_al_ajamy_128kbps','Ahmed Ibn Ali Al-Ajamy','128kbps'],
    ['translations/besim_korkut_ajet_po_ajet','Besim Korkut','128kbps'],
    ['aziz_alili_128kbps','Aziz Alili','128kbps'],
    ['Yaser_Salamah_128kbps','Yaser Salamah','128kbps'],
    ['Akram_AlAlaqimy_128kbps','Akram Al Alaqimy','128kbps'],
    ['Ali_Jaber_64kbps','Ali Jaber','64kbps'],
    ['Fares_Abbad_64kbps','Fares Abbad','64kbps'],
    ['translations/urdu_farhat_hashmi','Farhat Hashmi','32kbps'],
    ['Ayman_Sowaid_64kbps','Ayman Sowaid','64kbps']
  ];

  // ==================== عناصر الواجهة ====================
  const els = {
    surahSelect: document.getElementById('surahSelect'),
    fromAyah: document.getElementById('fromAyah'),
    toAyah: document.getElementById('toAyah'),
    loadAyahs: document.getElementById('loadAyahs'),
    ayahsList: document.getElementById('ayahsList'),
    recitersGrid: document.getElementById('recitersGrid'),
    reciterSearch: document.getElementById('reciterSearch'),
    mediaFile: document.getElementById('mediaFile'),
    mediaPreview: document.getElementById('mediaPreview'),
    fontGrid: document.getElementById('fontGrid'),
    bgVideo: document.getElementById('bgVideo'),
    bgImage: document.getElementById('bgImage'),
    overlayText: document.getElementById('overlayText'),
    playPause: document.getElementById('playPause'),
    restartPreview: document.getElementById('restartPreview'),
    previewTime: document.getElementById('previewTime'),
    exportBtn: document.getElementById('exportBtn'),
    cancelExport: document.getElementById('cancelExport'),
    exportSpinner: document.getElementById('exportSpinner'),
    exportProgress: document.getElementById('exportProgress'),
    progressFill: document.getElementById('progressFill'),
    progressPercent: document.getElementById('progressPercent'),
    exportLog: document.getElementById('exportLog'),
    downloadArea: document.getElementById('downloadArea'),
    status: document.getElementById('status')
  };

  // ==================== حالة التطبيق ====================
  const state = {
    surahs: [],
    surahId: null,
    from: 1,
    to: 5,
    ayahs: [],
    scenes: [],
    reciter: RECITERS[0],
    mediaBlobUrl: null,
    mediaType: null,
    bgImageLoaded: false,
    fontName: 'Noto Naskh Arabic',
    aspect: 'portrait',
    exportStopped: false,
    exportRecorder: null,
    exportSources: [],
    fonts: {},
    duration: 0,
    currentAyahIndex: 0,
    isPlaying: false,
    rafId: null,
    isImageBackground: false,
    exportProgress: 0
  };

  // ==================== دوال مساعدة ====================
  const $log = (msg) => { els.exportLog.textContent = msg; console.log('[Qalm]', msg); };
  const $status = (msg) => { els.status.textContent = msg; };

  const formatTime = (s) => {
    if (!isFinite(s)) return '00:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  };

  // ==================== تحميل السور ====================
  async function loadSurahs() {
    $status('جارٍ تحميل قائمة السور من الإنترنت...');
    try {
      const res = await fetch(`${QURAN_API}/surah`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !data.data) throw new Error('استجابة غير صحيحة');
      state.surahs = data.data;
      els.surahSelect.innerHTML = state.surahs.map(s => {
        const name = SURAH_NAMES_AR[s.number - 1] || s.nameAr || s.name || `سورة ${s.number}`;
        return `<option value="${s.number}">سورة ${name}</option>`;
      }).join('');
      $status('تم تحميل السور');
    } catch (e) {
      console.error(e);
      $status('فشل تحميل السور — تحقق من اتصال الإنترنت');
    }
  }

  // ==================== تحميل الآيات ====================
  async function loadAyahs() {
    const surahId = parseInt(els.surahSelect.value, 10);
    const from = parseInt(els.fromAyah.value, 10) || 1;
    const to = parseInt(els.toAyah.value, 10) || from;
    if (to < from) { alert('الآية النهائية يجب أن تكون أكبر من أو تساوي الآية البداية'); return; }

    state.surahId = surahId;
    state.from = from;
    state.to = to;

    $status(`جارٍ تحميل الآيات من ${from} إلى ${to} من الإنترنت...`);
    try {
      const res = await fetch(`${QURAN_API}/surah/${surahId}/quran-uthmani`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !data.data || !data.data.ayahs) throw new Error('بيانات غير متوفرة');

      const allAyahs = data.data.ayahs;
      state.ayahs = allAyahs
        .filter(a => a.numberInSurah >= from && a.numberInSurah <= to)
        .map(a => {
              let text = a.text;
              if (surahId !== 1 && a.numberInSurah === 1) {
                const words = text.trim().split(/\s+/);
                text = words.slice(4).join(' ').trim();
              }
              return {
                number: a.numberInSurah,
                text,
                audio: ayahAudioUrl(surahId, a.numberInSurah)
              };
        })
        .filter(a => a.text.length > 0);
      state.scenes = [];
      previewAudio = [];
      previewOffsets = [];
      previewRunning = false;
      previewActiveIndex = -1;

      if (state.ayahs.length === 0) { $status('لا توجد آيات في هذا النطاق'); return; }

      renderAyahs();
      $status(`تم تحميل ${state.ayahs.length} آية`);
    } catch (e) {
      console.error(e);
      $status('فشل تحميل الآيات — تحقق من اتصالك بالإنترنت');
    }
  }

  function renderAyahs() {
    els.ayahsList.innerHTML = '';
    state.ayahs.forEach((a, i) => {
      const div = document.createElement('div');
      div.className = 'ayah-item' + (i === 0 ? ' selected' : '');
      div.dir = 'rtl';
      div.innerHTML = `<div style="font-weight:900;color:var(--primary);font-size:12px;">آية ${toArabicIndic(a.number)}</div>`;
      const textDiv = document.createElement('div');
      textDiv.textContent = a.text;
      textDiv.style.fontFamily = 'Noto Naskh Arabic, serif';
      textDiv.style.unicodeBidi = 'plaintext';
      div.appendChild(textDiv);
      div.onclick = () => {
        document.querySelectorAll('.ayah-item').forEach(x => x.classList.remove('selected'));
        div.classList.add('selected');
      };
      els.ayahsList.appendChild(div);
    });
    updateOverlayText(0);
  }

  function updateOverlayText(index) {
    if (!state.ayahs.length) return;
    state.currentAyahIndex = index;
    const a = state.ayahs[index];
    updateOverlayScene({ ayahIndex: index, ayahNumber: a.number, text: a.text });
  }

  function splitAyahIntoScenes(ayah) {
    const words = ayah.text.trim().split(/\s+/).filter(Boolean);
    const scenes = [];
    let current = [];
    let charCount = 0;

    for (const word of words) {
      const nextCount = charCount + word.length + (current.length ? 1 : 0);
      if (current.length && nextCount > 26) {
        scenes.push(current.join(' '));
        current = [word];
        charCount = word.length;
      } else {
        current.push(word);
        charCount = nextCount;
      }
    }
    if (current.length) scenes.push(current.join(' '));

    const weights = scenes.map(text => Math.max(text.length, 8));
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    let elapsed = 0;
    return scenes.map((text, index) => {
      const scene = {
        ayahIndex: state.ayahs.indexOf(ayah),
        ayahNumber: ayah.number,
        text,
        isLastScene: index === scenes.length - 1,
        start: elapsed,
        weight: weights[index] / total
      };
      elapsed += scene.weight;
      return scene;
    });
  }

  function buildSceneTimeline(durations) {
    const timeline = [];
    for (let ayahIndex = 0; ayahIndex < state.ayahs.length; ayahIndex++) {
      const ayahDuration = durations[ayahIndex] || 10;
      const scenes = splitAyahIntoScenes(state.ayahs[ayahIndex]);
      scenes.forEach(scene => {
        scene.start = timeline.length ? timeline[timeline.length - 1].end : 0;
        let ayahStart = 0;
        for (let i = 0; i < ayahIndex; i++) ayahStart += durations[i] || 10;
        const sceneStartInAyah = ayahDuration * scenes.slice(0, scenes.indexOf(scene)).reduce((sum, item) => sum + item.weight, 0);
        scene.start = ayahStart + sceneStartInAyah;
        scene.duration = ayahDuration * scene.weight;
        scene.end = scene.start + scene.duration;
        timeline.push(scene);
      });
    }
    state.scenes = timeline;
    return timeline;
  }

  function updateOverlayScene(scene) {
    if (!scene) return;
    const markerNumber = toArabicIndic(scene.ayahNumber);
    const sceneText = scene.text + (scene.isLastScene ? ` ﴿${markerNumber}﴾` : '');
    const existingText = els.overlayText.querySelector('.overlay-ayah-text');
    if (existingText && existingText.textContent === sceneText) return;
    els.overlayText.replaceChildren();
    const textSpan = document.createElement('span');
    textSpan.className = 'overlay-ayah-text';
    textSpan.textContent = sceneText;
    textSpan.style.unicodeBidi = 'plaintext';
    textSpan.style.fontFamily = 'Noto Naskh Arabic, serif';
    els.overlayText.appendChild(textSpan);
    els.overlayText.className = '';
    void els.overlayText.offsetWidth;
    els.overlayText.className = 'verse-highlight';
    els.overlayText.style.fontFamily = state.fontName || 'Noto Naskh Arabic';
    const items = els.ayahsList.querySelectorAll('.ayah-item');
    items.forEach((x, i) => x.classList.toggle('selected', i === scene.ayahIndex));
  }

  // ==================== القراء ====================
  function ayahAudioUrl(surahId, ayahNumber) {
    if (!state.reciter || !state.reciter.subfolder) return '';
    const folder = state.reciter.subfolder.split('/').map(encodeURIComponent).join('/');
    return `https://everyayah.com/data/${folder}/${String(surahId).padStart(3,'0')}${String(ayahNumber).padStart(3,'0')}.mp3`;
  }

  async function loadReciters() {
    try {
      RECITERS = RECITATION_CATALOG.map(([subfolder, originalName, bitrate], index) => ({
        id: String(index + 1),
        subfolder,
        name: ARABIC_RECITER_NAMES[originalName] || originalName,
        originalName,
        bitrate,
        avatar: (ARABIC_RECITER_NAMES[originalName] || originalName).trim().charAt(0)
      }));
      state.reciter = RECITERS[0];
      renderReciters();
    } catch (error) {
      console.error(error);
      $status('تعذر تحميل قائمة القراء من everyayah.com');
      els.recitersGrid.innerHTML = '<div class="muted small">تعذر تحميل قائمة القراء. تحقق من اتصال الإنترنت.</div>';
    }
  }

  function renderReciters() {
    els.recitersGrid.innerHTML = '';
    const query = (els.reciterSearch?.value || '').trim().toLocaleLowerCase();
    const visibleReciters = RECITERS.filter(r =>
      !query ||
      r.name.toLocaleLowerCase().includes(query) ||
      r.originalName.toLocaleLowerCase().includes(query) ||
      r.bitrate.toLocaleLowerCase().includes(query)
    );
    if (!visibleReciters.length) {
      els.recitersGrid.innerHTML = '<div class="muted small reciters-empty">لا توجد أسماء مطابقة لبحثك.</div>';
      return;
    }
    visibleReciters.forEach((r) => {
      const i = RECITERS.indexOf(r);
      const div = document.createElement('div');
      div.className = 'reciter-card' + (state.reciter && r.id === state.reciter.id ? ' selected' : '');
      div.innerHTML = `
        <div class="reciter-avatar">${r.avatar}</div>
        <div class="reciter-name">${r.name}</div>
        ${r.bitrate ? `<div class="small muted">${r.bitrate}</div>` : ''}
      `;
      div.onclick = () => {
        document.querySelectorAll('.reciter-card').forEach(x => x.classList.remove('selected'));
        div.classList.add('selected');
        state.reciter = r;
        if (state.ayahs.length && state.surahId) {
          state.ayahs = state.ayahs.map(a => ({
            ...a,
            audio: ayahAudioUrl(state.surahId, a.number)
          }));
          previewAudio = [];
          previewOffsets = [];
          state.scenes = [];
          previewRunning = false;
          previewActiveIndex = -1;
        }
      };
      els.recitersGrid.appendChild(div);
    });
  }

  // ==================== الخلفية: صورة أو فيديو من الجهاز فقط ====================
  function previewMedia(src, type) {
    els.mediaPreview.innerHTML = '';
    els.bgVideo.style.display = 'none';
    els.bgImage.style.display = 'none';
    els.bgVideo.pause();

    if (!src) {
      els.mediaPreview.innerHTML = '<p class="muted">لم يتم اختيار خلفية بعد</p>';
      return;
    }
    if (type === 'image') {
      const img = document.createElement('img');
      img.src = src;
      img.style.maxHeight = '240px';
      img.style.borderRadius = 'var(--radius-sm)';
      img.style.border = '1px solid var(--border)';
      img.style.display = 'block';
      img.style.margin = '0 auto';
      els.mediaPreview.appendChild(img);

      els.bgImage.src = src;
      els.bgImage.onload = () => { state.bgImageLoaded = true; };
      els.bgImage.style.display = 'block';
    } else {
      const vid = document.createElement('video');
      vid.src = src;
      vid.controls = true;
      vid.muted = true;
      vid.style.maxHeight = '240px';
      els.mediaPreview.appendChild(vid);

      setupBgVideo(src);
    }
  }

  els.mediaFile.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    state.mediaBlobUrl = URL.createObjectURL(file);
    const isImage = file.type.startsWith('image/');
    state.mediaType = isImage ? 'image' : 'video';
    state.isImageBackground = isImage;
    state.bgImageLoaded = false;
    previewMedia(state.mediaBlobUrl, state.mediaType);
    if (!isImage) setupBgVideo(state.mediaBlobUrl);
  };

  document.querySelectorAll('input[name="videoAspect"]').forEach(input => {
    input.addEventListener('change', () => {
      state.aspect = input.value;
      document.querySelectorAll('.aspect-option').forEach(label => label.classList.remove('selected'));
      input.closest('.aspect-option').classList.add('selected');
      const stage = document.getElementById('previewStage');
      if (state.aspect === 'landscape') {
        stage.classList.add('landscape');
      } else {
        stage.classList.remove('landscape');
      }
      canvas.width = state.aspect === 'portrait' ? 1080 : 1920;
      canvas.height = state.aspect === 'portrait' ? 1920 : 1080;
    });
  });

  function setupBgVideo(src) {
    if (!src) return;
    els.bgVideo.style.display = 'block';
    els.bgImage.style.display = 'none';
    els.bgVideo.src = src;
    els.bgVideo.load();
  }

  // ==================== الخطوط ====================
  async function loadFonts() {
    $status('جارٍ تحميل الخطوط العربية من الإنترنت...');
    try {
      const cssRes = await fetch('https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&display=swap');
      const cssText = await cssRes.text();
      const fontUrls = [...cssText.matchAll(/src: url\(([^)]+)\)/g)].map(m => m[1]);
      const fontFamilies = [...cssText.matchAll(/font-family: '([^']+)'/g)].map(m => m[1]);

      const loaded = {};
      for (let i = 0; i < fontUrls.length; i++) {
        const res = await fetch(fontUrls[i]);
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        loaded[fontFamilies[i] || 'ArabicFont'] = { url: objectUrl, family: fontFamilies[i] };
      }

      const style = document.createElement('style');
      document.head.appendChild(style);
      const sheet = style.sheet;
      Object.values(loaded).forEach(f => {
        sheet.insertRule(`@font-face { font-family: '${f.family}'; src: url('${f.url}'); }`, sheet.cssRules.length);
      });

      state.fonts = loaded;
      renderFonts(Object.values(loaded));
      $status('تم تحميل الخطوط');
    } catch (e) {
      console.error(e);
      $status('تم استخدام خط افتراضي');
      renderFonts([]);
    }
  }

  function renderFonts(fonts) {
    els.fontGrid.innerHTML = '';
    const names = Object.keys(state.fonts || {}).filter(n => n === 'Noto Naskh Arabic');
    if (names.length === 0) {
      els.fontGrid.innerHTML = '<div class="muted small">لم يتم تحميل خطوط</div>';
      return;
    }
    names.forEach(name => {
      const div = document.createElement('div');
      div.className = 'font-option' + (state.fontName === name ? ' selected' : '');
      div.style.fontFamily = name;
      div.innerHTML = `<span class="font-sample">بِسْمِ اللَّهِ</span><span class="font-name">${name}</span>`;
      div.onclick = () => {
        document.querySelectorAll('.font-option').forEach(x => x.classList.remove('selected'));
        div.classList.add('selected');
        state.fontName = name;
        els.overlayText.style.fontFamily = name;
      };
      els.fontGrid.appendChild(div);
    });
    if (names.length) {
      state.fontName = names[0];
      els.fontGrid.querySelector('.font-option').classList.add('selected');
      els.overlayText.style.fontFamily = names[0];
    }
  }

  // ==================== تشكيل النص العربي للكانفاس ====================
  const ARABIC_RANGE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

  const SHAPE_MAP = {
    '\u0627': { iso: 0xFE8D, init: 0xFE8D, med: 0xFE8E, fin: 0xFE8E },
    '\u0628': { iso: 0xFE8F, init: 0xFE90, med: 0xFE91, fin: 0xFE92 },
    '\u062A': { iso: 0xFE95, init: 0xFE96, med: 0xFE97, fin: 0xFE98 },
    '\u062B': { iso: 0xFE99, init: 0xFE9A, med: 0xFE9B, fin: 0xFE9C },
    '\u062C': { iso: 0xFE9D, init: 0xFE9E, med: 0xFE9F, fin: 0xFEA0 },
    '\u062D': { iso: 0xFEA1, init: 0xFEA2, med: 0xFEA3, fin: 0xFEA4 },
    '\u062E': { iso: 0xFEA5, init: 0xFEA6, med: 0xFEA7, fin: 0xFEA8 },
    '\u062F': { iso: 0xFEA9, init: 0xFEA9, med: 0xFEA9, fin: 0xFEAA },
    '\u0630': { iso: 0xFEAB, init: 0xFEAB, med: 0xFEAB, fin: 0xFEAC },
    '\u0631': { iso: 0xFEAD, init: 0xFEAD, med: 0xFEAD, fin: 0xFEAE },
    '\u0632': { iso: 0xFEAF, init: 0xFEAF, med: 0xFEAF, fin: 0xFEB0 },
    '\u0633': { iso: 0xFEB1, init: 0xFEB2, med: 0xFEB3, fin: 0xFEB4 },
    '\u0634': { iso: 0xFEB5, init: 0xFEB6, med: 0xFEB7, fin: 0xFEB8 },
    '\u0635': { iso: 0xFEB9, init: 0xFEBA, med: 0xFEBB, fin: 0xFEBC },
    '\u0636': { iso: 0xFEBD, init: 0xFEBE, med: 0xFEBF, fin: 0xFEC0 },
    '\u0637': { iso: 0xFEC1, init: 0xFEC2, med: 0xFEC3, fin: 0xFEC4 },
    '\u0638': { iso: 0xFEC5, init: 0xFEC6, med: 0xFEC7, fin: 0xFEC8 },
    '\u0639': { iso: 0xFEC9, init: 0xFECA, med: 0xFECB, fin: 0xFECC },
    '\u063A': { iso: 0xFECD, init: 0xFECE, med: 0xFECF, fin: 0xFED0 },
    '\u0641': { iso: 0xFED1, init: 0xFED2, med: 0xFED3, fin: 0xFED4 },
    '\u0642': { iso: 0xFED5, init: 0xFED6, med: 0xFED7, fin: 0xFED8 },
    '\u0643': { iso: 0xFED9, init: 0xFEDA, med: 0xFEDB, fin: 0xFEDC },
    '\u0644': { iso: 0xFEDD, init: 0xFEDE, med: 0xFEDF, fin: 0xFEE0 },
    '\u0645': { iso: 0xFEE1, init: 0xFEE2, med: 0xFEE3, fin: 0xFEE4 },
    '\u0646': { iso: 0xFEE5, init: 0xFEE6, med: 0xFEE7, fin: 0xFEE8 },
    '\u0647': { iso: 0xFEE9, init: 0xFEEA, med: 0xFEEB, fin: 0xFEEC },
    '\u0648': { iso: 0xFEED, init: 0xFEED, med: 0xFEED, fin: 0xFEEE },
    '\u064A': { iso: 0xFEF1, init: 0xFEF2, med: 0xFEF3, fin: 0xFEF4 },
    '\u0623': { iso: 0xFE83, init: 0xFE83, med: 0xFE83, fin: 0xFE84 },
    '\u0625': { iso: 0xFE87, init: 0xFE87, med: 0xFE87, fin: 0xFE88 },
    '\u0622': { iso: 0xFE81, init: 0xFE81, med: 0xFE81, fin: 0xFE82 },
    '\u0621': { iso: 0xFE80, init: 0xFE80, med: 0xFE80, fin: 0xFE80 },
    '\u0626': { iso: 0xFE89, init: 0xFE8A, med: 0xFE8B, fin: 0xFE8C },
    '\u0640': { iso: 0x0640, init: 0x0640, med: 0x0640, fin: 0x0640 }
  };

  const NO_JOIN = new Set(['\u0627','\u0622','\u0623','\u0625','\u0621','\u062F','\u0630','\u0631','\u0632','\u0648','\u0629']);

  function shapeArabic(text) {
    const tokens = text.split(/(\s+)/);
    const shapedTokens = tokens.map(tok => {
      if (/^\s+$/.test(tok)) return tok;
      const chars = [...tok];
      const out = [];
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (!ARABIC_RANGE.test(ch)) { out.push(ch); continue; }
        const map = SHAPE_MAP[ch];
        if (!map) { out.push(ch); continue; }
        const prev = i > 0 ? chars[i-1] : null;
        const next = i < chars.length - 1 ? chars[i+1] : null;
        const prevJoins = prev && SHAPE_MAP[prev] && !NO_JOIN.has(prev);
        const nextJoins = next && SHAPE_MAP[next] && !NO_JOIN.has(next);
        let code;
        if (!prevJoins && !nextJoins) code = map.iso;
        else if (!prevJoins && nextJoins) code = map.init;
        else if (prevJoins && !nextJoins) code = map.fin;
        else code = map.med;
        out.push(String.fromCodePoint(code));
      }
      return out.join('');
    });
    return shapedTokens.reverse().join('');
  }

  // ==================== معاينة ومزامنة الصوتية ====================
  let previewAudio = [];
  let previewOffsets = [];
  let previewActiveIndex = -1;
  let previewRunning = false;

  async function preparePreviewAudio() {
    previewAudio = state.ayahs.map(a => {
      const audio = new Audio(a.audio);
      audio.crossOrigin = 'anonymous';
      audio.preload = 'metadata';
      return audio;
    });
    previewOffsets = [];
    previewOffsets[0] = 0;
    let offset = 0;
    const durations = [];
    for (let i = 0; i < previewAudio.length; i++) {
      previewOffsets[i] = offset;
      await new Promise(resolve => {
        const audio = previewAudio[i];
        audio.onloadedmetadata = () => {
          const duration = isFinite(audio.duration) ? audio.duration : 10;
          durations[i] = duration;
          offset += duration;
          resolve();
        };
        audio.onerror = () => {
          durations[i] = 10;
          offset += 10;
          resolve();
        };
        audio.load();
      });
    }
    buildSceneTimeline(durations);
    state.duration = offset;
  }

  async function playPausePreview() {
    if (!state.ayahs.length) {
      alert('يرجى تحميل الآيات أولاً');
      return;
    }
    if (previewRunning) {
      previewRunning = false;
      previewAudio.forEach(a => a.pause());
      if (!state.isImageBackground) els.bgVideo.pause();
      els.playPause.textContent = 'تشغيل المعاينة';
      stopPreviewLoop();
      return;
    }

    if (!previewAudio.length || previewAudio.length !== state.ayahs.length) {
      $status('جارٍ تحميل أصوات الآيات للمعاينة...');
      await preparePreviewAudio();
    }
    previewRunning = true;
    previewActiveIndex = -1;
    els.playPause.textContent = 'إيقاف المعاينة';
    if (!state.isImageBackground) {
      els.bgVideo.loop = true;
      els.bgVideo.currentTime = 0;
      els.bgVideo.play().catch(() => {});
    }
    startPreviewLoop();
    playPreviewAudioIndex(0);
  }
  els.playPause.onclick = playPausePreview;

  function playPreviewAudioIndex(index) {
    if (!previewRunning || index >= previewAudio.length) {
      previewRunning = false;
      els.playPause.textContent = 'تشغيل المعاينة';
      stopPreviewLoop();
      return;
    }
    previewAudio.forEach((a, i) => {
      if (i !== index) {
        a.pause();
        a.currentTime = 0;
      }
    });
    previewActiveIndex = index;
    const scene = state.scenes.find(item => item.ayahIndex === index);
    updateOverlayScene(scene);
    const audio = previewAudio[index];
    audio.onended = () => playPreviewAudioIndex(index + 1);
    audio.play().catch(error => {
      console.error(error);
      $status('تعذر تشغيل الصوت في المعاينة');
    });
  }

  els.restartPreview.onclick = async () => {
    previewRunning = false;
    previewAudio.forEach(a => a.pause());
    if (!previewAudio.length || previewAudio.length !== state.ayahs.length) await preparePreviewAudio();
    if (state.isImageBackground) {
      updateOverlayText(0);
      els.previewTime.textContent = `00:00 / ${formatTime(state.duration || 0)}`;
      return;
    }
    els.bgVideo.currentTime = 0;
    updateOverlayText(0);
    els.previewTime.textContent = `00:00 / ${formatTime(state.duration || 0)}`;
  };

  function startPreviewLoop() {
    stopPreviewLoop();
    state.rafId = requestAnimationFrame(function loop() {
      if (!previewRunning) return;
      const active = previewAudio[previewActiveIndex];
      const t = previewActiveIndex >= 0
        ? previewOffsets[previewActiveIndex] + (active?.currentTime || 0)
        : 0;
      const dur = state.duration || 30;
      els.previewTime.textContent = `${formatTime(t)} / ${formatTime(dur)}`;
      const scene = state.scenes.find(item => t >= item.start && t < item.end);
      if (scene) updateOverlayScene(scene);
      state.rafId = requestAnimationFrame(loop);
    });
  }
  function stopPreviewLoop() {
    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }

  els.bgVideo.onloadedmetadata = () => {
    state.duration = els.bgVideo.duration;
    els.previewTime.textContent = `00:00 / ${formatTime(state.duration)}`;
  };
  els.bgVideo.onended = () => {
    els.playPause.textContent = 'تشغيل المعاينة';
    stopPreviewLoop();
    if (state.ayahs.length) updateOverlayText(state.ayahs.length - 1);
  };

  // ==================== تصدير الفيديو (تسجيل كانفاس + دمج الصوت لاحقًا) ====================
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  async function startExport() {
    if (!state.mediaBlobUrl) {
      alert('يرجى اختيار خلفية (فيديو أو صورة) من جهازك أولاً');
      return;
    }
    if (!state.ayahs.length) {
      alert('يرجى تحميل الآيات أولاً');
      return;
    }
    canvas.width = state.aspect === 'portrait' ? 1080 : 1920;
    canvas.height = state.aspect === 'portrait' ? 1920 : 1080;

    els.exportBtn.disabled = true;
    els.exportSpinner.style.display = 'inline-block';
    els.downloadArea.style.display = 'none';
    els.exportProgress.style.display = 'block';
    els.cancelExport.style.display = 'inline-block';
    els.exportBtn.textContent = 'جاري الإنتاج...';
    state.exportStopped = false;
    state.exportProgress = 0;
    els.progressFill.style.width = '0%';
    els.progressPercent.textContent = '0%';

    let audioContext = null;
    let exportSources = [];
    state.exportSources = exportSources;

    try {
      $status('تحميل ودمج أصوات الآيات...');

      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') await audioContext.resume();
      const destination = audioContext.createMediaStreamDestination();
      const decoded = [];
      let offset = 0;

      for (let i = 0; i < state.ayahs.length; i++) {
        $status(`تحميل صوت الآية ${i + 1} من ${state.ayahs.length}...`);
        const arrayBuffer = await fetchFile(state.ayahs[i].audio);
        const buffer = await audioContext.decodeAudioData(arrayBuffer.slice(0));
        decoded.push({ buffer, offset });
        offset += buffer.duration;
      }

      if (!offset || !isFinite(offset)) throw new Error('تعذر قراءة مدة ملفات الصوت');
      buildSceneTimeline(decoded.map(item => item.buffer.duration));
      state.duration = offset;
      els.previewTime.textContent = `00:00 / ${formatTime(offset)}`;

      if (!state.isImageBackground) {
        els.bgVideo.style.display = 'block';
        els.bgImage.style.display = 'none';
        els.bgVideo.src = state.mediaBlobUrl;
        els.bgVideo.muted = true;
        els.bgVideo.loop = true;
        els.bgVideo.load();
        await new Promise(resolve => {
          els.bgVideo.onloadeddata = resolve;
          els.bgVideo.onerror = resolve;
        });
        els.bgVideo.play().catch(() => {});
      } else {
        els.bgVideo.style.display = 'none';
        els.bgImage.style.display = 'block';
        els.bgImage.src = state.mediaBlobUrl;
        await new Promise(resolve => {
          els.bgImage.onload = resolve;
          els.bgImage.onerror = resolve;
        });
        state.bgImageLoaded = true;
      }

      const canvasStream = canvas.captureStream(30);
      const tracks = [canvasStream.getVideoTracks()[0], ...destination.stream.getAudioTracks()];
      const combined = new MediaStream(tracks);
      const mimeCandidates = [
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm',
        'video/mp4;codecs=h264,aac',
        'video/mp4'
      ];
      const mimeType = mimeCandidates.find(type => MediaRecorder.isTypeSupported(type));
      if (!mimeType) throw new Error('المتصفح لا يدعم MediaRecorder لإنتاج الفيديو');

      const recorder = new MediaRecorder(combined, {
        mimeType,
        videoBitsPerSecond: 8_000_000,
        audioBitsPerSecond: 192_000
      });
      state.exportRecorder = recorder;
      const recordedChunks = [];
      recorder.ondataavailable = event => {
        if (event.data && event.data.size) recordedChunks.push(event.data);
      };

      const recordingDone = new Promise(resolve => {
        recorder.onstop = () => resolve();
      });

      let exportTime = audioContext.currentTime + 0.15;
      decoded.forEach((item) => {
        const source = audioContext.createBufferSource();
        source.buffer = item.buffer;
        source.connect(destination);
        source.start(exportTime);
        exportSources.push(source);
        exportTime += item.buffer.duration;
      });

      recorder.start(1000);
      $status('جاري إنتاج الرييل بصوت القارئ...');

      const startTime = performance.now();
      let stopped = false;
      let activeIndex = -1;

      function drawExportFrame() {
        if (stopped || state.exportStopped) return;
        const elapsed = Math.max(0, (performance.now() - startTime) / 1000 - 0.15);
        const t = Math.min(elapsed, offset);
        const pct = Math.min(Math.round((t / offset) * 100), 100);
        els.progressFill.style.width = pct + '%';
        els.progressPercent.textContent = pct + '%';

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (state.isImageBackground && els.bgImage.complete) {
          drawImageCover(ctx, els.bgImage);
        } else if (!state.isImageBackground && els.bgVideo.readyState >= 2) {
          drawVideoCover(ctx, els.bgVideo);
        }

        const scene = state.scenes.find(item => t >= item.start && t < item.end) || state.scenes[state.scenes.length - 1];
        if (!scene) return;
        const ayahIndex = scene.ayahIndex;
        if (ayahIndex !== activeIndex) {
          activeIndex = ayahIndex;
          updateOverlayScene(scene);
        } else {
          updateOverlayScene(scene);
        }

        ctx.font = 'bold 72px ' + (state.fontName || 'Noto Naskh Arabic');
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        drawAyahScene(ctx, scene, t);

        if (t < offset) {
          requestAnimationFrame(drawExportFrame);
        } else {
          stopped = true;
          els.progressFill.style.width = '100%';
          els.progressPercent.textContent = '100%';
          if (recorder.state !== 'inactive') recorder.stop();
        }
      }
      drawExportFrame();

      await new Promise(resolve => {
        const timeout = setTimeout(resolve, Math.ceil((offset + 0.6) * 1000));
        const poll = setInterval(() => {
          if (state.exportStopped) {
            clearTimeout(timeout);
            clearInterval(poll);
            resolve();
          }
        }, 50);
      });
      if (!stopped) {
        stopped = true;
        els.progressFill.style.width = '100%';
        els.progressPercent.textContent = '100%';
        if (recorder.state !== 'inactive') recorder.stop();
      }
      await recordingDone;

      if (state.exportStopped) return;

      const isMp4 = mimeType.startsWith('video/mp4');
      const extension = isMp4 ? 'mp4' : 'webm';
      const blob = new Blob(recordedChunks, { type: mimeType });
      const finalUrl = URL.createObjectURL(blob);
      showDownload(finalUrl, `E-Quran-Reel.${extension}`);
      $status('تم إنتاج الرييل بنجاح');
    } catch (error) {
      console.error(error);
      $status('حدث خطأ أثناء الإنتاج: ' + error.message);
    } finally {
      exportSources.forEach(source => {
        try { source.stop(); } catch {}
      });
      if (audioContext && audioContext.state !== 'closed') await audioContext.close();
      try { els.bgVideo.pause(); } catch {}
      els.exportBtn.disabled = false;
      els.exportBtn.textContent = 'إنتاج الرييل وتحميله';
      els.exportSpinner.style.display = 'none';
      els.exportProgress.style.display = 'none';
      els.cancelExport.style.display = 'none';
      els.cancelExport.disabled = false;
    }
  }

  function fetchFile(url) {
    return fetch(url).then(r => r.arrayBuffer());
  }

  function toArabicIndic(number) {
    return String(number).replace(/[0-9]/g, digit => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let line = '';
    for (const word of words) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    const visibleLines = lines.slice(0, 2);
    const startY = y - ((visibleLines.length - 1) * lineHeight) / 2;
    visibleLines.forEach((item, index) => ctx.fillText(item, x, startY + index * lineHeight));
  }

  function drawAyahScene(ctx, scene, timelineTime) {
    if (!scene) return;
    const localTime = timelineTime - scene.start;
    const fadeIn = Math.min(1, localTime / 0.28);
    const fadeOut = Math.min(1, (scene.duration - localTime) / 0.28);
    const fade = Math.max(0, Math.min(fadeIn, fadeOut));
    const scale = 0.96 + fade * 0.04;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 72px ' + (state.fontName || 'Noto Naskh Arabic');
    ctx.fillStyle = '#fff';

    const markerNumber = toArabicIndic(scene.ayahNumber);
    const canvasText = scene.text + (scene.isLastScene ? ` ﴿${markerNumber}﴾` : '');
    wrapCanvasText(ctx, canvasText, canvas.width / 2, canvas.height / 2 + 90, canvas.width - 150, 100);
    ctx.restore();
  }

  function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.arcTo(x, y, x + width, y, radius);
    ctx.closePath();
  }

  function drawVideoCover(ctx, video) {
    const vw = video.videoWidth || 1080;
    const vh = video.videoHeight || 1920;
    const canvasRatio = canvas.width / canvas.height;
    const videoRatio = vw / vh;
    let sx, sy, sw, sh;
    if (videoRatio > canvasRatio) {
      sw = vh * canvasRatio; sh = vh;
      sx = (vw - sw) / 2; sy = 0;
    } else {
      sw = vw; sh = vw / canvasRatio;
      sx = 0; sy = (vh - sh) / 2;
    }
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  }

  function drawImageCover(ctx, img) {
    const vw = img.naturalWidth || canvas.width;
    const vh = img.naturalHeight || canvas.height;
    const canvasRatio = canvas.width / canvas.height;
    const videoRatio = vw / vh;
    let sx, sy, sw, sh;
    if (videoRatio > canvasRatio) {
      sw = vh * canvasRatio; sh = vh;
      sx = (vw - sw) / 2; sy = 0;
    } else {
      sw = vw; sh = vw / canvasRatio;
      sx = 0; sy = (vh - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  }

  function showDownload(url, name) {
    els.downloadArea.style.display = 'block';
    els.downloadArea.innerHTML = `
      <div style="margin-bottom:10px;"><strong>الملف الناتج:</strong> ${name}</div>
      <a href="${url}" download="${name}" class="btn btn-success btn-large">تحميل الفيديو</a>
    `;
    $status('تم إنتاج الرييل وأصبح جاهزاً للتحميل');
  }

  els.exportBtn.onclick = startExport;

  els.cancelExport.onclick = () => {
    state.exportStopped = true;
    state.exportSources.forEach(source => {
      try { source.stop(); } catch {}
    });
    if (state.exportRecorder && state.exportRecorder.state !== 'inactive') {
      state.exportRecorder.stop();
    }
    els.cancelExport.disabled = true;
    $status('تم إيقاف الإنتاج');
  };

  // ==================== التهيئة ====================
  els.reciterSearch.addEventListener('input', renderReciters);
  loadSurahs();
  loadFonts();
  loadReciters();
  els.loadAyahs.onclick = loadAyahs;

})();