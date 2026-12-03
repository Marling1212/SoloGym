(() => {
  'use strict';

  const INITIAL_PODS = [
    {
      id: 'A02',
      category: 'upper',
      categoryLabel: '上肢推拉艙',
      targetMuscles: '胸 / 背 / 肩臂塑形',
      equipment: ['可調式啞鈴 (2–24kg)', '多功能訓練椅', '滑輪下拉組', '落地全身鏡'],
      status: 'available',
      remainingMins: 0,
      occupant: null,
      temp: 22,
      light: '標準訓練光',
      guideSteps: [
        { title: '調整啞鈴重量旋鈕', desc: '將兩側紅色安全卡榫轉至目標公斤數，確認喀擦到位後再垂直提起。' },
        { title: '設定多功能訓練椅角度', desc: '拉起椅背下方插銷，上斜推胸建議設為 30°（第 2 格），放手聽見鎖定聲。' },
        { title: '滑輪下拉安全扣確認', desc: '使用前輕拉握把測試插銷重量片，膝蓋固定於海綿擋墊下方即可開始。' }
      ],
      mistakes: [
        '推舉或划船時避免過度聳肩借力，保持肩胛骨下沉穩定。',
        '手腕保持中立直線，勿過度向後折腕造成關節壓力。'
      ]
    },
    {
      id: 'B01',
      category: 'lower',
      categoryLabel: '下肢臀腿艙',
      targetMuscles: '股四頭 / 臀大肌 / 核心穩定',
      equipment: ['史密斯半框深蹲架', '壺鈴組 (8–20kg)', '翹臀彈力帶', '落地全身鏡'],
      status: 'available',
      remainingMins: 0,
      occupant: null,
      temp: 21,
      light: '標準訓練光',
      guideSteps: [
        { title: '設定史密斯安全擋塊', desc: '將左右兩側安全銷調至略低於蹲到底時槓鈴的高度，確保零風險。' },
        { title: '雙腳站距與槓鈴位置', desc: '雙腳與肩同寬或略寬，腳尖微朝外 15°，旋轉手腕解鎖槓鈴鉤。' },
        { title: '壺鈴硬舉啟動', desc: '雙手握緊壺鈴提把，臀部向後推同時保持背部平直不圓背。' }
      ],
      mistakes: [
        '深蹲時膝蓋對準第二腳趾方向，避免膝蓋內扣（Knee Valgus）。',
        '下蹲過程切勿過度彎腰拱背，核心先微收緊再啟動動作。'
      ]
    },
    {
      id: 'C01',
      category: 'core',
      categoryLabel: '核心伸展艙',
      targetMuscles: '腹肌核心 / 筋膜放鬆 / 瑜珈伸展',
      equipment: ['加厚止滑瑜珈墊', 'TRX 懸吊訓練組', '筋膜滾筒與花生球', '落地全身鏡'],
      status: 'in-use',
      remainingMins: 12,
      occupant: '林同學',
      temp: 23,
      light: '鏡面自拍補光模式',
      guideSteps: [
        { title: '調整 TRX 懸吊帶長度', desc: '按壓金屬調節扣即可順暢拉長或縮短，雙側長度需對齊同一刻度。' },
        { title: '鋪設止滑瑜珈墊', desc: '已預先完成酒精清消，建議赤腳或著防滑襪進行核心棒式與伸展。' },
        { title: '滾筒放鬆節奏', desc: '針對大腿前後側與上背緩慢滾動，每個痠痛點停留深呼吸 15 秒。' }
      ],
      mistakes: [
        '進行棒式或 TRX 動作時勿塌腰頂肚子，保持肋骨微收與骨盆中立。',
        '使用滾筒時避開腰椎骨頭正上方，僅滾動肌肉組織部位。'
      ]
    },
    {
      id: 'A01',
      category: 'upper',
      categoryLabel: '上肢推拉艙',
      targetMuscles: '背肌雕塑 / 二三頭肌快充',
      equipment: ['可調式啞鈴 (2–24kg)', '多功能訓練椅', '阻力彈力繩組', '落地全身鏡'],
      status: 'cleaning',
      remainingMins: 3,
      occupant: null,
      temp: 22,
      light: '標準訓練光',
      guideSteps: [
        { title: '檢查啞鈴底座鎖定', desc: '未旋轉至整數刻度時請勿強行抽起啞鈴，避免配重片卡住。' },
        { title: '彈力繩門扣錨點確認', desc: '使用前輕拉測試阻力繩連接環，確認無磨損再進行划船或飛鳥動作。' },
        { title: '訓練椅坐墊角度', desc: '坐姿肩推建議將靠背調至 75°–80°，雙腳踩穩地面保持穩定。' }
      ],
      mistakes: [
        '啞鈴二頭彎舉時手肘固定在身體兩側，勿大幅度前後甩動身體。',
        '下放重量時控制離心速度約 2 秒，不要自由落體放回。'
      ]
    }
  ];

  const MOOD_PRESETS = {
    1: { emoji: '😌', title: '筋骨伸展放鬆', sub: '活力指數 55%・肩頸僵硬明顯舒緩' },
    2: { emoji: '⚡', title: '精神恢復', sub: '活力指數 70%・告別午後昏沉感' },
    3: { emoji: '🔥', title: '課業壓力釋放', sub: '活力指數 85%・下堂課專注力滿格' },
    4: { emoji: '🚀', title: '成就感爆棚', sub: '活力指數 100%・多巴胺與狀態雙滿分' }
  };

  let state = createInitialState();
  let bookingDraft = { podId: 'A02', duration: 30, payMethod: 'LINE Pay' };
  let countdownInterval = null;
  let cameraTimer = null;
  let toastTimer = null;
  let sheetRedirectTimer = null;

  function createInitialState() {
    return {
      role: 'vip',
      vipCredits: 4,
      points: 120,
      activeTab: 'booking',
      activeFilter: 'all',
      pods: JSON.parse(JSON.stringify(INITIAL_PODS)),
      myPod: {
        podId: 'A02',
        durationMins: 30,
        remainingSeconds: 30 * 60,
        unlocked: false,
        lighting: 'standard',
        temperature: 22
      },
      coachRequest: null,
      selfieCaptured: false,
      feedbackSubmitted: false,
      moodLevel: 3
    };
  }

  // DOM References
  const el = {
    btnRoleVip: document.getElementById('btnRoleVip'),
    btnRoleRegular: document.getElementById('btnRoleRegular'),
    demoVipCount: document.getElementById('demoVipCount'),
    btnResetDemo: document.getElementById('btnResetDemo'),
    topbarRolePill: document.getElementById('topbarRolePill'),
    topbarPointsPill: document.getElementById('topbarPointsPill'),
    appContent: document.getElementById('appContent'),

    // Tabs & Nav
    navItems: document.querySelectorAll('.nav-item'),
    tabViews: document.querySelectorAll('.tab-view'),
    navDotMyPod: document.getElementById('navDotMyPod'),
    navBadgeCoach: document.getElementById('navBadgeCoach'),

    // Tab 1
    muscleFilters: document.getElementById('muscleFilters'),
    podList: document.getElementById('podList'),

    // Tab 2
    accessCard: document.getElementById('accessCard'),
    myPodName: document.getElementById('myPodName'),
    accessStatusText: document.getElementById('accessStatusText'),
    myPodDurationLabel: document.getElementById('myPodDurationLabel'),
    myPodTimer: document.getElementById('myPodTimer'),
    btnUnlockPod: document.getElementById('btnUnlockPod'),
    btnUnlockText: document.getElementById('btnUnlockText'),
    envPanelCard: document.getElementById('envPanelCard'),
    envLightHint: document.getElementById('envLightHint'),
    lightModeBadge: document.getElementById('lightModeBadge'),
    lightingToggle: document.getElementById('lightingToggle'),
    btnTempDown: document.getElementById('btnTempDown'),
    btnTempUp: document.getElementById('btnTempUp'),
    tempValue: document.getElementById('tempValue'),
    acComfortLabel: document.getElementById('acComfortLabel'),
    guideBannerSub: document.getElementById('guideBannerSub'),
    btnOpenGuide: document.getElementById('btnOpenGuide'),
    coachRequestButtons: document.getElementById('coachRequestButtons'),
    coachLiveStatus: document.getElementById('coachLiveStatus'),
    coachStatusTitle: document.getElementById('coachStatusTitle'),
    coachStatusMeta: document.getElementById('coachStatusMeta'),

    // Tab 3
    selfieLightBadge: document.getElementById('selfieLightBadge'),
    mirrorStage: document.getElementById('mirrorStage'),
    mirrorViewfinder: document.getElementById('mirrorViewfinder'),
    vfPodTag: document.getElementById('vfPodTag'),
    cameraCountdownOverlay: document.getElementById('cameraCountdownOverlay'),
    cameraCountdownNum: document.getElementById('cameraCountdownNum'),
    shutterFlash: document.getElementById('shutterFlash'),
    btnSimulateCapture: document.getElementById('btnSimulateCapture'),
    sharePreviewWrap: document.getElementById('sharePreviewWrap'),
    shareMuscleVal: document.getElementById('shareMuscleVal'),
    shareDurationVal: document.getElementById('shareDurationVal'),
    btnRetakePhoto: document.getElementById('btnRetakePhoto'),
    btnShareSocial: document.getElementById('btnShareSocial'),
    moodPreview: document.getElementById('moodPreview'),
    moodEmoji: document.getElementById('moodEmoji'),
    moodTitle: document.getElementById('moodTitle'),
    moodSub: document.getElementById('moodSub'),
    moodSlider: document.getElementById('moodSlider'),
    moodTags: document.getElementById('moodTags'),
    btnSubmitFeedback: document.getElementById('btnSubmitFeedback'),
    pointsRewardBanner: document.getElementById('pointsRewardBanner'),
    rewardTotalPts: document.getElementById('rewardTotalPts'),

    // Tab 4
    coachKpiRow: document.getElementById('coachKpiRow'),
    coachDispatchContainer: document.getElementById('coachDispatchContainer'),
    coachPodGrid: document.getElementById('coachPodGrid'),

    // Bottom Sheet
    bookingSheetBackdrop: document.getElementById('bookingSheetBackdrop'),
    sheetFormState: document.getElementById('sheetFormState'),
    sheetSuccessState: document.getElementById('sheetSuccessState'),
    sheetPodCat: document.getElementById('sheetPodCat'),
    sheetPodTitle: document.getElementById('sheetPodTitle'),
    sheetEquipSummary: document.getElementById('sheetEquipSummary'),
    durationSelector: document.getElementById('durationSelector'),
    sheetCheckoutBox: document.getElementById('sheetCheckoutBox'),
    sheetSuccessDesc: document.getElementById('sheetSuccessDesc'),
    btnCloseSheet: document.getElementById('btnCloseSheet'),
    btnConfirmBooking: document.getElementById('btnConfirmBooking'),

    // Guide Modal
    guideModalBackdrop: document.getElementById('guideModalBackdrop'),
    guideModalTitle: document.getElementById('guideModalTitle'),
    guideStepsList: document.getElementById('guideStepsList'),
    guideMistakesBox: document.getElementById('guideMistakesBox'),
    btnCloseGuide: document.getElementById('btnCloseGuide'),
    btnGotItGuide: document.getElementById('btnGotItGuide'),

    // Toast
    appToast: document.getElementById('appToast')
  };

  function getPod(podId) {
    return state.pods.find((p) => p.id === podId) || state.pods[0];
  }

  function formatTimer(totalSecs) {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function showToast(msg) {
    clearTimeout(toastTimer);
    el.appToast.textContent = msg;
    el.appToast.classList.remove('is-hidden');
    toastTimer = setTimeout(() => {
      el.appToast.classList.add('is-hidden');
    }, 2400);
  }

  // =========================================================
  // Render Functions
  // =========================================================
  function renderDemoBarAndTopbar() {
    el.demoVipCount.textContent = state.vipCredits;
    el.btnRoleVip.classList.toggle('is-active', state.role === 'vip');
    el.btnRoleRegular.classList.toggle('is-active', state.role === 'regular');

    if (state.role === 'vip') {
      el.topbarRolePill.textContent = `VIP 剩餘 ${state.vipCredits} 次`;
      el.topbarRolePill.classList.remove('is-regular');
    } else {
      el.topbarRolePill.textContent = '一般會員・單次制';
      el.topbarRolePill.classList.add('is-regular');
    }
    el.topbarPointsPill.textContent = `${state.points} pts`;

    // Nav indicators
    el.navDotMyPod.classList.toggle('is-hidden', !state.myPod.unlocked);
    const hasPendingDispatch = state.coachRequest && state.coachRequest.status === 'pending';
    el.navBadgeCoach.classList.toggle('is-hidden', !hasPendingDispatch);
  }

  function renderTab1Booking() {
    const chips = el.muscleFilters.querySelectorAll('.chip');
    chips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.filter === state.activeFilter);
    });

    const filtered = state.pods.filter(
      (pod) => state.activeFilter === 'all' || pod.category === state.activeFilter
    );

    el.podList.innerHTML = filtered
      .map((pod) => {
        let statusClass = 'available';
        let statusLabel = '空閒中｜可立即進場';
        let btnHtml = `<button type="button" class="book-btn" data-book-pod="${pod.id}">立即預約</button>`;

        if (pod.status === 'in-use') {
          statusClass = 'in-use';
          statusLabel = `使用中｜剩餘 ${pod.remainingMins} 分鐘`;
          btnHtml = `<button type="button" class="book-btn is-secondary" data-book-pod="${pod.id}">預約接續時段</button>`;
        } else if (pod.status === 'cleaning') {
          statusClass = 'cleaning';
          statusLabel = '待清消｜預計 3 分鐘後';
          btnHtml = `<button type="button" class="book-btn is-secondary" disabled>清消作業中</button>`;
        }

        const equipHtml = pod.equipment
          .map((item) => `<span class="equip-tag">${item}</span>`)
          .join('');

        return `
          <article class="pod-card">
            <div class="pod-card-top">
              <div>
                <div class="pod-code-row">
                  <span class="pod-code">${pod.id}</span>
                  <span class="pod-muscle-label">${pod.targetMuscles}</span>
                </div>
                <h2 class="pod-title">${pod.id} ${pod.categoryLabel}</h2>
              </div>
              <span class="status-pill ${statusClass}">${statusLabel}</span>
            </div>
            <div class="pod-equip-list">${equipHtml}</div>
            <div class="pod-card-foot">
              <span class="pod-meta-info">獨立空調・全身鏡・免排隊</span>
              ${btnHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderTab2MyPod() {
    const pod = getPod(state.myPod.podId);
    el.myPodName.textContent = `${pod.id} ${pod.categoryLabel}`;
    el.myPodDurationLabel.textContent = `${state.myPod.durationMins} 分鐘`;
    el.myPodTimer.textContent = formatTimer(state.myPod.remainingSeconds);
    el.guideBannerSub.textContent = `含 ${pod.id} 專屬調整步驟與錯誤姿勢提醒`;

    // Access Card Unlocked State
    el.accessCard.classList.toggle('is-unlocked', state.myPod.unlocked);
    el.accessCard.classList.toggle('is-selfie-glow', state.myPod.lighting === 'selfie');
    el.btnUnlockPod.classList.toggle('is-unlocked', state.myPod.unlocked);

    if (state.myPod.unlocked) {
      el.accessStatusText.textContent = '已解鎖・訓練進行中';
      el.btnUnlockText.textContent = '門禁已解鎖・訓練中（點擊鎖門離場）';
    } else {
      el.accessStatusText.textContent = '待解鎖進場';
      el.btnUnlockText.textContent = '掃碼 / 一鍵智慧解鎖';
    }

    // Environment Lighting State
    const isSelfieLight = state.myPod.lighting === 'selfie';
    el.envPanelCard.classList.toggle('is-selfie-active', isSelfieLight);
    el.lightModeBadge.textContent = isSelfieLight ? '鏡面自拍補光 ON' : '標準訓練光';
    el.envLightHint.textContent = isSelfieLight
      ? '柔光環形補光已啟動，包廂內可合法安心拍攝紀錄'
      : '私密獨立空間，自由調整光線與溫度';

    el.lightingToggle.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.light === state.myPod.lighting);
    });

    // AC Temperature
    const t = state.myPod.temperature;
    el.tempValue.textContent = t;
    el.btnTempDown.disabled = t <= 20;
    el.btnTempUp.disabled = t >= 24;
    if (t <= 20) el.acComfortLabel.textContent = '強力降溫';
    else if (t <= 22) el.acComfortLabel.textContent = '涼爽舒適';
    else el.acComfortLabel.textContent = '溫和微涼';

    // Coach Micro-Consultation Status
    if (!state.coachRequest) {
      el.coachLiveStatus.classList.add('is-hidden');
    } else {
      el.coachLiveStatus.classList.remove('is-hidden');
      const isAccepted = state.coachRequest.status === 'accepted';
      el.coachLiveStatus.classList.toggle('is-accepted', isAccepted);
      if (isAccepted) {
        el.coachStatusTitle.textContent = '教練已接單・正在前往中（預計 30 秒抵達）';
        el.coachStatusMeta.textContent = `值班林教練已接收「${state.coachRequest.helpLabel}」請求`;
      } else {
        el.coachStatusTitle.textContent = '已通知值班教練（林教練），預計 2 分鐘內抵達包廂門口';
        el.coachStatusMeta.textContent = `請求項目：${state.coachRequest.helpLabel}（${state.coachRequest.detailLabel}）`;
      }
    }
  }

  function renderTab3Records() {
    const pod = getPod(state.myPod.podId);
    const isSelfieLight = state.myPod.lighting === 'selfie';

    el.vfPodTag.textContent = `${pod.id} ${pod.categoryLabel}`;
    el.mirrorViewfinder.classList.toggle('has-fill-light', isSelfieLight);
    el.selfieLightBadge.textContent = isSelfieLight ? '補光模式：已開啟' : '補光模式：待開啟';
    el.selfieLightBadge.classList.toggle('is-on', isSelfieLight);

    el.mirrorStage.classList.toggle('is-hidden', state.selfieCaptured);
    el.sharePreviewWrap.classList.toggle('is-hidden', !state.selfieCaptured);

    el.shareMuscleVal.textContent = `${pod.id} ${pod.categoryLabel}`;
    el.shareDurationVal.textContent = `${state.myPod.durationMins} mins`;

    // Mood Slider & Tags
    const mood = MOOD_PRESETS[state.moodLevel];
    el.moodEmoji.textContent = mood.emoji;
    el.moodTitle.textContent = mood.title;
    el.moodSub.textContent = mood.sub;
    el.moodSlider.value = state.moodLevel;

    el.moodTags.querySelectorAll('.mood-tag-btn').forEach((btn) => {
      btn.classList.toggle('is-selected', Number(btn.dataset.mood) === state.moodLevel);
    });

    if (state.feedbackSubmitted) {
      el.btnSubmitFeedback.disabled = true;
      el.btnSubmitFeedback.innerHTML = '<span>✓ 已完成今日完訓情緒紀錄</span>';
      el.pointsRewardBanner.classList.remove('is-hidden');
      el.rewardTotalPts.textContent = state.points;
    } else {
      el.btnSubmitFeedback.disabled = false;
      el.btnSubmitFeedback.innerHTML = '<span>送出完訓回饋（領取 +50 點數）</span>';
      el.pointsRewardBanner.classList.add('is-hidden');
    }
  }

  function renderTab4Coach() {
    const inUseCount = state.pods.filter((p) => p.status === 'in-use').length;
    const availCount = state.pods.filter((p) => p.status === 'available').length;
    const cleanCount = state.pods.filter((p) => p.status === 'cleaning').length;

    el.coachKpiRow.innerHTML = `
      <div class="kpi-box"><span class="kpi-num">${inUseCount}</span><span class="kpi-label">使用中</span></div>
      <div class="kpi-box"><span class="kpi-num">${availCount}</span><span class="kpi-label">空閒中</span></div>
      <div class="kpi-box"><span class="kpi-num">${cleanCount}</span><span class="kpi-label">待清消</span></div>
    `;

    // Dispatch Card
    if (state.coachRequest) {
      const req = state.coachRequest;
      const isAccepted = req.status === 'accepted';
      el.coachDispatchContainer.innerHTML = `
        <div class="dispatch-card ${isAccepted ? 'is-accepted' : ''}">
          <div class="dispatch-head">
            <span class="dispatch-tag">${isAccepted ? '支援進行中' : '即時微諮詢請求'}</span>
            <span class="dispatch-time">${req.createdAt}</span>
          </div>
          <div class="dispatch-title">
            【即時微諮詢請求】${req.podId} ${req.podTitle}｜新手會員請求${req.helpLabel}
            <div style="font-size:11.5px;font-weight:500;color:#475569;margin-top:3px;">方式：${req.detailLabel}</div>
          </div>
          ${
            isAccepted
              ? `<button type="button" class="dispatch-accept-btn is-done" id="btnCompleteDispatch">✓ 已接單前往中（點擊完成指導）</button>`
              : `<button type="button" class="dispatch-accept-btn" id="btnAcceptDispatch">接受並前往協助</button>`
          }
        </div>
      `;
    } else {
      el.coachDispatchContainer.innerHTML = `
        <div class="dispatch-empty">
          <span style="font-size:16px;">🛡️</span>
          <span>目前無待處理的會員微諮詢請求（在「我的包廂」點擊呼叫教練將即時推播至此）</span>
        </div>
      `;
    }

    // 4-Pod Monitoring Board
    el.coachPodGrid.innerHTML = state.pods
      .map((pod) => {
        let statusClass = 'available';
        let statusText = '空閒中';
        let footerHtml = `<div class="coach-pod-note">器材定位與消毒狀態正常・可立即預約</div>`;

        if (pod.status === 'in-use') {
          statusClass = 'in-use';
          statusText = `使用中（剩 ${pod.remainingMins} 分）`;
          footerHtml = `<div class="coach-pod-note">目前會員：${pod.occupant || '會員'}｜進場狀態穩定</div>`;
        } else if (pod.status === 'cleaning') {
          statusClass = 'cleaning';
          statusText = '待清消';
          footerHtml = `<button type="button" class="clean-btn" data-clean-pod="${pod.id}">一鍵標記清消完成</button>`;
        }

        const isMyBookedPod = pod.id === state.myPod.podId;
        const liveTemp = isMyBookedPod ? state.myPod.temperature : pod.temp;
        const liveLight = isMyBookedPod
          ? state.myPod.lighting === 'selfie'
            ? '鏡面補光'
            : '標準光'
          : pod.light;

        return `
          <div class="coach-pod-card">
            <div class="coach-pod-top">
              <span class="coach-pod-id">${pod.id} ${pod.categoryLabel}</span>
              <span class="status-pill ${statusClass}">${statusText}</span>
            </div>
            <div class="coach-pod-telemetry">
              <span>🌡️ 空調 ${liveTemp}°C</span>
              <span>•</span>
              <span>💡 ${liveLight}</span>
            </div>
            ${footerHtml}
          </div>
        `;
      })
      .join('');
  }

  function renderAll() {
    renderDemoBarAndTopbar();
    renderTab1Booking();
    renderTab2MyPod();
    renderTab3Records();
    renderTab4Coach();
  }

  // =========================================================
  // Tab Switching
  // =========================================================
  function switchTab(tabName) {
    state.activeTab = tabName;
    el.navItems.forEach((item) => {
      item.classList.toggle('is-active', item.dataset.tab === tabName);
    });
    el.tabViews.forEach((view) => {
      view.classList.toggle('is-active', view.id === `tab-${tabName}`);
    });
    el.appContent.scrollTop = 0;
  }

  // =========================================================
  // Bottom Sheet (Booking Flow)
  // =========================================================
  function openBookingSheet(podId) {
    const pod = getPod(podId);
    bookingDraft = { podId: pod.id, duration: 30, payMethod: bookingDraft.payMethod || 'LINE Pay' };

    el.sheetFormState.classList.remove('is-hidden');
    el.sheetSuccessState.classList.add('is-hidden');

    el.sheetPodCat.textContent = pod.categoryLabel;
    el.sheetPodTitle.textContent = `${pod.id} ${pod.categoryLabel}`;
    el.sheetEquipSummary.innerHTML = pod.equipment
      .map((item) => `<span class="equip-tag">${item}</span>`)
      .join('');

    renderSheetCheckout();
    el.bookingSheetBackdrop.classList.remove('is-hidden');
  }

  function closeBookingSheet() {
    clearTimeout(sheetRedirectTimer);
    el.bookingSheetBackdrop.classList.add('is-hidden');
  }

  function renderSheetCheckout() {
    el.durationSelector.querySelectorAll('.dur-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.duration) === bookingDraft.duration);
    });

    if (state.role === 'vip' && state.vipCredits > 0) {
      const afterCredits = state.vipCredits - 1;
      el.sheetCheckoutBox.innerHTML = `
        <div class="checkout-vip-row">
          <div>
            <div class="checkout-main">使用 VIP 免費額度（剩餘 ${state.vipCredits} -> ${afterCredits} 次）</div>
            <div class="checkout-sub">專屬會員禮遇・免額外付費立即保留包廂</div>
          </div>
          <div class="checkout-price">NT$ 0</div>
        </div>
      `;
    } else {
      const extraNote = state.role === 'vip' ? 'VIP 免費額度已用畢，切換單次加購' : '無月費壓力・用多少付多少';
      el.sheetCheckoutBox.innerHTML = `
        <div class="checkout-vip-row">
          <div>
            <div class="checkout-main">單次加購 NT$ 60（${bookingDraft.payMethod} 一鍵支付）</div>
            <div class="checkout-sub">${extraNote}</div>
          </div>
          <div class="checkout-price">NT$ 60</div>
        </div>
        <div class="pay-methods">
          <button type="button" class="pay-chip ${bookingDraft.payMethod === 'LINE Pay' ? 'is-active' : ''}" data-pay="LINE Pay">LINE Pay</button>
          <button type="button" class="pay-chip ${bookingDraft.payMethod === 'Apple Pay' ? 'is-active' : ''}" data-pay="Apple Pay">Apple Pay</button>
        </div>
      `;
    }
  }

  function confirmBooking() {
    const pod = getPod(bookingDraft.podId);
    if (state.role === 'vip' && state.vipCredits > 0) {
      state.vipCredits -= 1;
    }

    // Release previous pod if different and marked as ours
    state.pods.forEach((p) => {
      if (p.occupant === 'Ken（你）') {
        p.status = 'available';
        p.remainingMins = 0;
        p.occupant = null;
      }
    });

    // Mark newly booked pod
    pod.status = 'in-use';
    pod.remainingMins = bookingDraft.duration;
    pod.occupant = 'Ken（你）';

    state.myPod = {
      podId: pod.id,
      durationMins: bookingDraft.duration,
      remainingSeconds: bookingDraft.duration * 60,
      unlocked: false,
      lighting: 'standard',
      temperature: pod.temp || 22
    };

    // Reset selfie state for the newly booked session
    state.selfieCaptured = false;

    el.sheetFormState.classList.add('is-hidden');
    el.sheetSuccessState.classList.remove('is-hidden');
    el.sheetSuccessDesc.textContent = `${pod.id} ${pod.categoryLabel}（${bookingDraft.duration} 分鐘）已保留，正在跳轉至「我的包廂」...`;

    renderAll();

    sheetRedirectTimer = setTimeout(() => {
      closeBookingSheet();
      switchTab('mypod');
      showToast(`已載入 ${pod.id} ${pod.categoryLabel} 門禁控制`);
    }, 1250);
  }

  // =========================================================
  // 15-Second Equipment Guide Modal
  // =========================================================
  function openGuideModal() {
    const pod = getPod(state.myPod.podId);
    el.guideModalTitle.textContent = `${pod.id} ${pod.categoryLabel}｜15 秒器材教學`;
    el.guideStepsList.innerHTML = pod.guideSteps
      .map(
        (step, idx) => `
        <div class="guide-step-item">
          <span class="guide-step-num">0${idx + 1}</span>
          <div>
            <strong>${step.title}</strong>
            <p>${step.desc}</p>
          </div>
        </div>
      `
      )
      .join('');

    el.guideMistakesBox.innerHTML = `
      <h4>⚠️ 常見錯誤姿勢提醒</h4>
      <ul>${pod.mistakes.map((m) => `<li>${m}</li>`).join('')}</ul>
    `;

    el.guideModalBackdrop.classList.remove('is-hidden');
  }

  function closeGuideModal() {
    el.guideModalBackdrop.classList.add('is-hidden');
  }

  // =========================================================
  // Timers & Camera Simulation
  // =========================================================
  function startLiveCountdown() {
    clearInterval(countdownInterval);
    countdownInterval = setInterval(() => {
      if (state.myPod.unlocked && state.myPod.remainingSeconds > 0) {
        state.myPod.remainingSeconds -= 1;
        el.myPodTimer.textContent = formatTimer(state.myPod.remainingSeconds);

        const activePod = getPod(state.myPod.podId);
        activePod.remainingMins = Math.max(1, Math.ceil(state.myPod.remainingSeconds / 60));
      }
    }, 1000);
  }

  function runSelfieSimulation() {
    if (cameraTimer) return;
    let count = 3;
    el.cameraCountdownOverlay.classList.remove('is-hidden');
    el.cameraCountdownNum.textContent = count;
    el.btnSimulateCapture.disabled = true;

    cameraTimer = setInterval(() => {
      count -= 1;
      if (count > 0) {
        el.cameraCountdownNum.textContent = count;
      } else {
        clearInterval(cameraTimer);
        cameraTimer = null;
        el.cameraCountdownOverlay.classList.add('is-hidden');
        el.shutterFlash.classList.add('is-flashing');
        setTimeout(() => {
          el.shutterFlash.classList.remove('is-flashing');
          state.selfieCaptured = true;
          el.btnSimulateCapture.disabled = false;
          renderTab3Records();
          showToast('已產生專屬完訓自拍打卡卡！');
        }, 280);
      }
    }, 650);
  }

  // =========================================================
  // Event Listeners
  // =========================================================
  function bindEvents() {
    // Demo Control Bar
    el.btnRoleVip.addEventListener('click', () => {
      state.role = 'vip';
      renderDemoBarAndTopbar();
      if (!el.bookingSheetBackdrop.classList.contains('is-hidden')) {
        renderSheetCheckout();
      }
      showToast('已切換為：VIP 會員模式');
    });

    el.btnRoleRegular.addEventListener('click', () => {
      state.role = 'regular';
      renderDemoBarAndTopbar();
      if (!el.bookingSheetBackdrop.classList.contains('is-hidden')) {
        renderSheetCheckout();
      }
      showToast('已切換為：一般會員（單次加購制）');
    });

    el.btnResetDemo.addEventListener('click', () => {
      clearInterval(cameraTimer);
      cameraTimer = null;
      clearTimeout(sheetRedirectTimer);
      state = createInitialState();
      el.btnSimulateCapture.disabled = false;
      el.cameraCountdownOverlay.classList.add('is-hidden');
      closeBookingSheet();
      closeGuideModal();
      switchTab('booking');
      renderAll();
      showToast('已一鍵重置為初始演示狀態');
    });

    // Bottom Navigation
    el.navItems.forEach((item) => {
      item.addEventListener('click', () => {
        switchTab(item.dataset.tab);
      });
    });

    // Tab 1: Muscle Filter & Book Click
    el.muscleFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      state.activeFilter = chip.dataset.filter;
      renderTab1Booking();
    });

    el.podList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-book-pod]');
      if (!btn || btn.disabled) return;
      openBookingSheet(btn.dataset.bookPod);
    });

    // Bottom Sheet Events
    el.btnCloseSheet.addEventListener('click', closeBookingSheet);
    el.bookingSheetBackdrop.addEventListener('click', (e) => {
      if (e.target === el.bookingSheetBackdrop) closeBookingSheet();
    });

    el.durationSelector.addEventListener('click', (e) => {
      const btn = e.target.closest('.dur-btn');
      if (!btn) return;
      bookingDraft.duration = Number(btn.dataset.duration);
      renderSheetCheckout();
    });

    el.sheetCheckoutBox.addEventListener('click', (e) => {
      const payChip = e.target.closest('[data-pay]');
      if (!payChip) return;
      bookingDraft.payMethod = payChip.dataset.pay;
      renderSheetCheckout();
    });

    el.btnConfirmBooking.addEventListener('click', confirmBooking);

    // Tab 2: Smart Unlock, Lighting, Temp, Guide, Coach Call
    el.btnUnlockPod.addEventListener('click', () => {
      state.myPod.unlocked = !state.myPod.unlocked;
      const pod = getPod(state.myPod.podId);
      if (state.myPod.unlocked) {
        pod.status = 'in-use';
        pod.remainingMins = Math.ceil(state.myPod.remainingSeconds / 60);
        pod.occupant = 'Ken（你）';
        showToast(`${pod.id} 門禁已解鎖，祝你訓練順利！`);
      } else {
        pod.status = 'cleaning';
        pod.occupant = null;
        showToast(`${pod.id} 已上鎖離場，包廂轉為「待清消」`);
      }
      renderAll();
    });

    el.lightingToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.myPod.lighting = btn.dataset.light;
      renderTab2MyPod();
      renderTab3Records();
      renderTab4Coach();
      if (state.myPod.lighting === 'selfie') {
        showToast('已開啟鏡面自拍補光模式 ✨');
      }
    });

    el.btnTempDown.addEventListener('click', () => {
      if (state.myPod.temperature > 20) {
        state.myPod.temperature -= 1;
        renderTab2MyPod();
        renderTab4Coach();
      }
    });

    el.btnTempUp.addEventListener('click', () => {
      if (state.myPod.temperature < 24) {
        state.myPod.temperature += 1;
        renderTab2MyPod();
        renderTab4Coach();
      }
    });

    el.btnOpenGuide.addEventListener('click', openGuideModal);
    el.btnCloseGuide.addEventListener('click', closeGuideModal);
    el.btnGotItGuide.addEventListener('click', closeGuideModal);
    el.guideModalBackdrop.addEventListener('click', (e) => {
      if (e.target === el.guideModalBackdrop) closeGuideModal();
    });

    el.coachRequestButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-help-type]');
      if (!btn) return;
      const pod = getPod(state.myPod.podId);
      const isPosture = btn.dataset.helpType === 'posture';

      state.coachRequest = {
        id: Date.now(),
        podId: pod.id,
        podTitle: pod.categoryLabel,
        helpType: btn.dataset.helpType,
        helpLabel: isPosture ? '動作姿勢確認' : '器材使用疑問',
        detailLabel: isPosture ? '希望教練進來指導' : '僅門口簡短詢問',
        status: 'pending',
        createdAt: '剛剛'
      };

      renderAll();
      showToast('已發送即時請求至駐點林教練！');
    });

    // Tab 3: Selfie & Feedback
    el.btnSimulateCapture.addEventListener('click', runSelfieSimulation);
    el.btnRetakePhoto.addEventListener('click', () => {
      state.selfieCaptured = false;
      renderTab3Records();
    });
    el.btnShareSocial.addEventListener('click', () => {
      showToast('已儲存完訓打卡卡，可立即分享至 IG 限動！');
    });

    el.moodSlider.addEventListener('input', (e) => {
      state.moodLevel = Number(e.target.value);
      renderTab3Records();
    });

    el.moodTags.addEventListener('click', (e) => {
      const btn = e.target.closest('.mood-tag-btn');
      if (!btn) return;
      state.moodLevel = Number(btn.dataset.mood);
      renderTab3Records();
    });

    el.btnSubmitFeedback.addEventListener('click', () => {
      if (state.feedbackSubmitted) return;
      state.feedbackSubmitted = true;
      state.points += 50;
      renderAll();
      showToast('獲得 +50 空堂運動點數！');
    });

    // Tab 4: Coach Dispatch Accept & Pod Clean
    el.coachDispatchContainer.addEventListener('click', (e) => {
      if (e.target.closest('#btnAcceptDispatch')) {
        if (!state.coachRequest) return;
        state.coachRequest.status = 'accepted';
        renderAll();
        showToast('已接單！會員端同步顯示「教練正在前往中」');
      } else if (e.target.closest('#btnCompleteDispatch')) {
        state.coachRequest = null;
        renderAll();
        showToast('微諮詢指導已完成並結案');
      }
    });

    el.coachPodGrid.addEventListener('click', (e) => {
      const cleanBtn = e.target.closest('[data-clean-pod]');
      if (!cleanBtn) return;
      const pod = getPod(cleanBtn.dataset.cleanPod);
      pod.status = 'available';
      pod.remainingMins = 0;
      pod.occupant = null;
      renderAll();
      showToast(`${pod.id} 已標記清消完成，預約端同步開放！`);
    });
  }

  // Boot
  bindEvents();
  renderAll();
  startLiveCountdown();
})();
