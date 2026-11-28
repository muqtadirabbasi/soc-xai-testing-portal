const passkeyRegistry = {
  'cohort-1': '12034',
  'cohort-2': '21043',
  'cohort-3': '34012',
  'cohort-4': '43021'
};

// Live Qualtrics form endpoint (non-preview)
const SURVEY_URLS = {
  STUDENT: 'https://uwaterloo.ca1.qualtrics.com/jfe/form/SV_es8HRdyIVOMqW6q',
  ANALYST: 'https://uwaterloo.ca1.qualtrics.com/jfe/form/SV_es8HRdyIVOMqW6q'
};

// S1 (ALT1465: 3 trials), S3 (CRD0272: 2 trials) -> 5 trials
// S2 (CIF1430: 3 trials), S4 (AMC1883: 2 trials) -> 5 trials
// AAB1302 (BENIGN: 2 trials) -> separate non-primary check (excluded from primary S1-S4 speed/accuracy)
const ALLOWED_TESTING_DATES = {
  'ALT1465': ['2010-08-20', '2010-08-11', '2010-08-13'],
  'CRD0272': ['2010-07-15', '2010-07-17'],
  'CIF1430': ['2010-08-02', '2010-08-30', '2010-07-26'],
  'AMC1883': ['2011-02-11', '2011-01-22']
};

const BENIGN_CHECK_CERT_ID = 'AAB1302';
const MAX_BENIGN_CHECK_TRIALS = 2;

const COHORT_MATRIX = {
  // Cohort 1 (P01-P10): Block Order A -> B | Design A: {S1, S3} (5 trials) | Design B: {S2, S4} (5 trials) | Benign Check: AAB1302 (2 trials)
  'cohort-1': {
    title: 'Testing Cohort Group 1',
    shortCode: 'C1',
    blockOrder: 'A_to_B',
    orderCode: 'A_S1_S3__B_S2_S4__BENIGN',
    composition: 'P01–P10 (P01–P05 STU • P06–P10 SOC) • A -> B: A={S1,S3} (5), B={S2,S4} (5) + Benign Check AAB1302 (2)',
    slots: [
      { cert_id: 'ALT1465', scenario: 'S1', label: 'User Profile ALT1465', design: 'A', isBenignCheck: false },
      { cert_id: 'CRD0272', scenario: 'S3', label: 'User Profile CRD0272', design: 'A', isBenignCheck: false },
      { cert_id: 'CIF1430', scenario: 'S2', label: 'User Profile CIF1430', design: 'B', isBenignCheck: false },
      { cert_id: 'AMC1883', scenario: 'S4', label: 'User Profile AMC1883', design: 'B', isBenignCheck: false },
      { cert_id: 'AAB1302', scenario: 'BENIGN', label: 'Benign Check AAB1302', design: 'BENIGN', isBenignCheck: true }
    ]
  },
  // Cohort 2 (P11-P20): Block Order A -> B | Design A: {S2, S4} (5 trials) | Design B: {S1, S3} (5 trials) | Benign Check: AAB1302 (2 trials)
  'cohort-2': {
    title: 'Testing Cohort Group 2',
    shortCode: 'C2',
    blockOrder: 'A_to_B',
    orderCode: 'A_S2_S4__B_S1_S3__BENIGN',
    composition: 'P11–P20 (P11–P15 STU • P16–P20 SOC) • A -> B: A={S2,S4} (5), B={S1,S3} (5) + Benign Check AAB1302 (2)',
    slots: [
      { cert_id: 'CIF1430', scenario: 'S2', label: 'User Profile CIF1430', design: 'A', isBenignCheck: false },
      { cert_id: 'AMC1883', scenario: 'S4', label: 'User Profile AMC1883', design: 'A', isBenignCheck: false },
      { cert_id: 'ALT1465', scenario: 'S1', label: 'User Profile ALT1465', design: 'B', isBenignCheck: false },
      { cert_id: 'CRD0272', scenario: 'S3', label: 'User Profile CRD0272', design: 'B', isBenignCheck: false },
      { cert_id: 'AAB1302', scenario: 'BENIGN', label: 'Benign Check AAB1302', design: 'BENIGN', isBenignCheck: true }
    ]
  },
  // Cohort 3 (P21-P30): Block Order B -> A | Design B: {S1, S3} (5 trials) | Design A: {S2, S4} (5 trials) | Benign Check: AAB1302 (2 trials)
  'cohort-3': {
    title: 'Testing Cohort Group 3',
    shortCode: 'C3',
    blockOrder: 'B_to_A',
    orderCode: 'B_S1_S3__A_S2_S4__BENIGN',
    composition: 'P21–P30 (P21–P25 STU • P26–P30 SOC) • B -> A: B={S1,S3} (5), A={S2,S4} (5) + Benign Check AAB1302 (2)',
    slots: [
      { cert_id: 'ALT1465', scenario: 'S1', label: 'User Profile ALT1465', design: 'B', isBenignCheck: false },
      { cert_id: 'CRD0272', scenario: 'S3', label: 'User Profile CRD0272', design: 'B', isBenignCheck: false },
      { cert_id: 'CIF1430', scenario: 'S2', label: 'User Profile CIF1430', design: 'A', isBenignCheck: false },
      { cert_id: 'AMC1883', scenario: 'S4', label: 'User Profile AMC1883', design: 'A', isBenignCheck: false },
      { cert_id: 'AAB1302', scenario: 'BENIGN', label: 'Benign Check AAB1302', design: 'BENIGN', isBenignCheck: true }
    ]
  },
  // Cohort 4 (P31-P40): Block Order B -> A | Design B: {S2, S4} (5 trials) | Design A: {S1, S3} (5 trials) | Benign Check: AAB1302 (2 trials)
  'cohort-4': {
    title: 'Testing Cohort Group 4',
    shortCode: 'C4',
    blockOrder: 'B_to_A',
    orderCode: 'B_S2_S4__A_S1_S3__BENIGN',
    composition: 'P31–P40 (P31–P35 STU • P36–P40 SOC) • B -> A: B={S2,S4} (5), A={S1,S3} (5) + Benign Check AAB1302 (2)',
    slots: [
      { cert_id: 'CIF1430', scenario: 'S2', label: 'User Profile CIF1430', design: 'B', isBenignCheck: false },
      { cert_id: 'AMC1883', scenario: 'S4', label: 'User Profile AMC1883', design: 'B', isBenignCheck: false },
      { cert_id: 'ALT1465', scenario: 'S1', label: 'User Profile ALT1465', design: 'A', isBenignCheck: false },
      { cert_id: 'CRD0272', scenario: 'S3', label: 'User Profile CRD0272', design: 'A', isBenignCheck: false },
      { cert_id: 'AAB1302', scenario: 'BENIGN', label: 'Benign Check AAB1302', design: 'BENIGN', isBenignCheck: true }
    ]
  }
};

let manifestTrials = [];
let pendingCohortId = '';
let unlockedCohortId = '';
let activeTrialContext = null;
let currentZoomPct = 100;
let sessionSequenceCounter = 0;
const triageResponses = {};

let trialTelemetry = {
  trial_order: 0,
  case_load_ts: 0,
  first_interaction_ts: null,
  verdict_changes: 0,
  max_scroll_depth_pct: 0,
  chart_interaction_count: 0,
  chart_dwell_ms: 0,
  chart_hover_enter_ts: null,
  playbook_opened_count: 0,
  confusion_matrix_opened_count: 0,
  beeswarm_opened_count: 0
};

function basename(pathStr) {
  return String(pathStr || '').split(/[\\/]/).pop();
}

function getEffectiveDesign(slot, trial) {
  if (slot.isBenignCheck || String(trial?.scenario || '').toUpperCase() === 'BENIGN') {
    return 'A';
  }
  return slot.design === 'B' ? 'B' : 'A';
}

function markFirstInteraction() {
  if (trialTelemetry.first_interaction_ts === null && trialTelemetry.case_load_ts > 0) {
    trialTelemetry.first_interaction_ts = performance.now();
  }
}

function updateScrollDepth() {
  const vp = document.getElementById('triageImgViewport');
  if (!vp) return;
  const scrollable = vp.scrollHeight - vp.clientHeight;
  let pct = 100;
  if (scrollable > 4) {
    pct = Math.min(100, Math.max(0, ((vp.scrollTop + vp.clientHeight) / vp.scrollHeight) * 100));
  }
  if (pct > trialTelemetry.max_scroll_depth_pct) {
    trialTelemetry.max_scroll_depth_pct = Number(pct.toFixed(1));
  }
}

function flushChartDwell() {
  if (trialTelemetry.chart_hover_enter_ts !== null) {
    trialTelemetry.chart_dwell_ms += (performance.now() - trialTelemetry.chart_hover_enter_ts);
    trialTelemetry.chart_hover_enter_ts = null;
  }
}

function openLightboxPlot(src, title) {
  if (!src) return;
  document.getElementById('lightboxTitle').textContent = title || 'Plot View';
  document.getElementById('modalTargetImg').src = src;
  document.getElementById('matrixModal').style.display = 'flex';
}

function resolveShapBoundValue(trial, primaryKeys, fallbackKeys) {
  for (const k of [...primaryKeys, ...fallbackKeys]) {
    if (trial && trial[k] !== undefined && trial[k] !== null && trial[k] !== '') {
      const num = Number(trial[k]);
      return Number.isFinite(num) ? num : String(trial[k]);
    }
  }
  return 'missing_in_manifest';
}

function resolveParticipantAssignment(globalId) {
  const idNum = parseInt(globalId, 10);
  if (!idNum || idNum < 1 || idNum > 40) {
    return null;
  }
  const cohortIndex = Math.floor((idNum - 1) / 10) + 1;
  const withinCohortSlot = ((idNum - 1) % 10) + 1;
  const isStudent = withinCohortSlot <= 5;
  const cohortId = `cohort-${cohortIndex}`;
  const cohortCfg = COHORT_MATRIX[cohortId];
  const paddedId = `P${String(idNum).padStart(2, '0')}`;
  const compositeId = `${paddedId}_${cohortCfg.shortCode}_${isStudent ? 'STU' : 'SOC'}`;

  return {
    globalId: idNum,
    paddedId,
    compositeId,
    withinCohortSlot,
    cohortIndex,
    cohortId,
    cohortTitle: cohortCfg.title,
    blockOrder: cohortCfg.blockOrder,
    orderCode: cohortCfg.orderCode,
    isStudent,
    roleCode: isStudent ? 'Student_Staff' : 'SOC_Analyst',
    roleDisplay: isStudent ? 'University Student / Staff' : 'Professional SOC Analyst'
  };
}

function populateParticipantDropdown() {
  const sel = document.getElementById('participantIdSelect');
  for (let c = 1; c <= 4; c++) {
    const og = document.createElement('optgroup');
    const startId = (c - 1) * 10 + 1;
    const endId = c * 10;
    og.label = `Cohort ${c} (P${String(startId).padStart(2, '0')}–P${String(endId).padStart(2, '0')})`;
    for (let i = startId; i <= endId; i++) {
      const info = resolveParticipantAssignment(i);
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = `${info.paddedId} — ${info.roleDisplay} (${info.cohortTitle})`;
      og.appendChild(opt);
    }
    sel.appendChild(og);
  }
}

function applyZoom(pct) {
  const img = document.getElementById('triageTargetImg');
  const viewport = document.getElementById('triageImgViewport');
  const label = document.getElementById('zoomLevelLabel');

  currentZoomPct = Math.min(250, Math.max(70, pct));
  img.style.width = `${currentZoomPct}%`;
  img.style.height = 'auto';
  img.style.cursor = currentZoomPct > 100 ? 'zoom-out' : 'zoom-in';
  label.textContent = `${currentZoomPct}%`;

  if (currentZoomPct === 100) {
    viewport.scrollTop = 0;
    viewport.scrollLeft = 0;
  }
  requestAnimationFrame(updateScrollDepth);
}

function syncSecondaryExclusions() {
  const selectedPrimary = document.getElementById('primaryCue').value;
  document.querySelectorAll('input[name="secondaryCue"]').forEach(cb => {
    const isSame = selectedPrimary && selectedPrimary !== 'prefer_not_to_answer' && cb.value === selectedPrimary;
    if (isSame) {
      cb.checked = false;
      cb.disabled = true;
      cb.parentElement.style.opacity = '0.42';
      cb.parentElement.title = 'Already selected as Primary Indicator';
    } else {
      cb.disabled = false;
      cb.parentElement.style.opacity = '1';
      cb.parentElement.title = '';
    }
  });
}

function getTrialsForUser(certId, isBenignCheck = false) {
  const upperCert = String(certId || '').toUpperCase();
  const matches = manifestTrials.filter(t => String(t.cert_id || '').toUpperCase() === upperCert);

  if (isBenignCheck || upperCert === BENIGN_CHECK_CERT_ID) {
    return matches.slice(0, MAX_BENIGN_CHECK_TRIALS);
  }

  const allowedDates = ALLOWED_TESTING_DATES[upperCert];
  if (!allowedDates) {
    return matches;
  }
  return matches
    .filter(t => allowedDates.includes(t.date))
    .sort((a, b) => allowedDates.indexOf(a.date) - allowedDates.indexOf(b.date));
}

function getCohortTrialSequence(cohortId) {
  const cfg = COHORT_MATRIX[cohortId];
  if (!cfg) return [];
  const seq = [];
  cfg.slots.forEach((slot, sIdx) => {
    const userTrials = getTrialsForUser(slot.cert_id, Boolean(slot.isBenignCheck));
    userTrials.forEach((tr, tIdx) => {
      const key = `${cohortId}__${slot.cert_id}__${slot.design}__${tr.trial_id}`;
      const isPrimaryScenario = !slot.isBenignCheck && ['S1', 'S2', 'S3', 'S4'].includes(String(tr.scenario || '').toUpperCase());
      seq.push({
        key,
        cohortId,
        sIdx,
        tIdx,
        slot,
        trial: tr,
        isPrimaryScenario,
        isDone: Boolean(triageResponses[key])
      });
    });
  });
  return seq;
}

function syncAssignmentAndSurvey() {
  const rawVal = document.getElementById('participantIdSelect').value;
  const info = resolveParticipantAssignment(rawVal);

  const roleChip = document.getElementById('roleStatusChip');
  const cohortChip = document.getElementById('cohortStatusChip');
  const unlockBtn = document.getElementById('btnUnlockAssignedCohort');
  const titleEl = document.getElementById('surveyRoleTitle');
  const btnEl = document.getElementById('btnDynamicSurvey');
  const labelEl = document.getElementById('surveyBtnLabel');
  const previewEl = document.getElementById('surveyParamPreview');

  if (!info) {
    roleChip.className = 'role-chip';
    roleChip.textContent = 'Role: Waiting for Participant ID (1–40)';
    cohortChip.className = 'role-chip';
    cohortChip.textContent = 'Assigned Cohort: —';
    unlockBtn.disabled = true;
    unlockBtn.textContent = 'Unlock Assigned Cohort';

    titleEl.className = 'survey-role-title';
    titleEl.textContent = 'Select Participant ID (P01–P40) Above';
    btnEl.className = 'survey-btn disabled-survey';
    btnEl.href = '#';
    labelEl.textContent = 'Select Participant ID to Activate Survey';
    previewEl.innerHTML =
      'Embedded Qualtrics Metadata: <code>ParticipantID=UNSPECIFIED</code> &bull; <code>Cohort=NONE</code> &bull; <code>Role=UNASSIGNED</code>';
    return;
  }

  roleChip.className = `role-chip ${info.isStudent ? 'student' : 'analyst'}`;
  roleChip.textContent = `Role: ${info.roleDisplay} (Slot ${info.withinCohortSlot}/10)`;

  const isAlreadyUnlocked = unlockedCohortId === info.cohortId;
  cohortChip.className = 'role-chip cohort-pill';
  cohortChip.textContent = `Assigned: ${info.cohortTitle} (${info.blockOrder.replace(/_/g, ' ')}) ${isAlreadyUnlocked ? '(Unlocked ✓)' : '(Locked)'}`;

  unlockBtn.disabled = false;
  unlockBtn.textContent = isAlreadyUnlocked
    ? `${info.cohortTitle} Unlocked ✓`
    : `Unlock ${info.cohortTitle}`;

  const cohortSeq = getCohortTrialSequence(info.cohortId);
  const totalRequired = cohortSeq.length;
  const completedInCohort = cohortSeq.filter(x => x.isDone).length;
  const allAssessmentsDone = isAlreadyUnlocked && totalRequired > 0 && completedInCohort === totalRequired;

  const allCompletedRows = cohortSeq.filter(x => x.isDone).map(x => triageResponses[x.key]);
  const primaryRows = allCompletedRows.filter(r => r.is_primary_scenario_trial === 1);

  const escalatedCount = allCompletedRows.filter(r => r.triage_verdict === 'THREAT').length;
  const dismissedCount = allCompletedRows.filter(r => r.triage_verdict === 'BENIGN').length;
  const preferNotCount = allCompletedRows.filter(r => r.triage_verdict === 'PREFER_NOT_TO_ANSWER').length;

  const meanPrimaryTriageSec = primaryRows.length > 0
    ? (primaryRows.reduce((sum, r) => sum + Number(r.total_triage_time_sec || 0), 0) / primaryRows.length).toFixed(2)
    : '0.00';

  const baseUrl = info.isStudent ? SURVEY_URLS.STUDENT : SURVEY_URLS.ANALYST;
  const urlObj = new URL(baseUrl);
  urlObj.searchParams.set('ParticipantID', info.compositeId);
  urlObj.searchParams.set('GlobalParticipantNumber', String(info.globalId));
  urlObj.searchParams.set('WithinCohortSlot', String(info.withinCohortSlot));
  urlObj.searchParams.set('Cohort', info.cohortId);
  urlObj.searchParams.set('Role', info.roleCode);
  urlObj.searchParams.set('BlockOrder', info.blockOrder);
  urlObj.searchParams.set('ConditionOrder', info.orderCode);
  urlObj.searchParams.set('TrialsCompleted', String(completedInCohort));
  urlObj.searchParams.set('TotalTrialsRequired', String(totalRequired));
  urlObj.searchParams.set('PrimaryTrialsCompleted', String(primaryRows.length));
  urlObj.searchParams.set('EscalatedCount', String(escalatedCount));
  urlObj.searchParams.set('DismissedCount', String(dismissedCount));
  urlObj.searchParams.set('PreferNotCount', String(preferNotCount));
  urlObj.searchParams.set('MeanTriageTimeSec', String(meanPrimaryTriageSec));

  titleEl.className = `survey-role-title ${info.isStudent ? 'student-theme' : 'analyst-theme'}`;
  titleEl.textContent = info.isStudent
    ? `University Student / Staff Exit Survey (${info.paddedId})`
    : `Professional SOC Analyst Exit Survey (${info.paddedId})`;

  if (allAssessmentsDone) {
    btnEl.className = 'survey-btn';
    btnEl.href = urlObj.toString();
    labelEl.textContent = info.isStudent
      ? 'All 12 Alerts Complete — Open Student / Staff Exit Survey'
      : 'All 12 Alerts Complete — Open Professional SOC Analyst Survey';
  } else {
    btnEl.className = 'survey-btn disabled-survey';
    btnEl.href = '#';
    labelEl.textContent = !isAlreadyUnlocked
      ? `Unlock ${info.cohortTitle} First (${completedInCohort}/${totalRequired})`
      : `Survey Locked (${completedInCohort} / ${totalRequired} Alerts Completed)`;
  }

  previewEl.innerHTML =
    `Progress: <strong>${completedInCohort} / ${totalRequired}</strong> (Primary S1–S4: <strong>${primaryRows.length}/10</strong>) &bull; ` +
    `<code>ParticipantID=${info.compositeId}</code> &bull; <code>Cohort=${info.cohortId}</code> &bull; <code>BlockOrder=${info.blockOrder}</code>`;
}

function triggerCohortUnlockFlow(targetCohortId) {
  if (!targetCohortId) return;
  if (unlockedCohortId === targetCohortId) {
    showOnlyCohort(targetCohortId);
    return;
  }
  pendingCohortId = targetCohortId;
  document.getElementById('passkeyModalDesc').textContent =
    `Please enter the 5-digit passkey assigned to ${COHORT_MATRIX[targetCohortId].title}.`;
  const pField = document.getElementById('passkeyField');
  pField.value = '';
  pField.classList.remove('error-shake');
  document.getElementById('passkeyModal').style.display = 'flex';
  pField.focus();
}

function showOnlyCohort(targetCohortId) {
  document.querySelectorAll('.cohort-group-block').forEach(group => {
    if (group.id === targetCohortId) {
      group.classList.add('visible');
    } else {
      group.classList.remove('visible');
    }
  });
}

async function initManifest() {
  const statusEl = document.getElementById('manifestStatus');
  try {
    const res = await fetch('./data/testing_manifest.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    manifestTrials = (data.trials || [])
      .filter(t => {
        const cert = String(t.cert_id || '').toUpperCase();
        if (cert === BENIGN_CHECK_CERT_ID) return true;
        const allowedDates = ALLOWED_TESTING_DATES[cert];
        return !allowedDates || allowedDates.includes(t.date);
      })
      .map(t => ({
        ...t,
        imgA: `./data/testing/design_A_zscore/${basename(t.design_A_path)}`,
        imgB: `./data/testing/design_B_shap/${basename(t.design_B_path)}`
      }));

    const activeCount = Object.values(COHORT_MATRIX['cohort-1'].slots)
      .reduce((acc, s) => acc + getTrialsForUser(s.cert_id, Boolean(s.isBenignCheck)).length, 0);

    statusEl.textContent = `Ready: 5 Profiles / ${activeCount} Alerts per Cohort (${manifestTrials.length} Manifest Entries)`;
    renderAllCohorts();
  } catch (err) {
    statusEl.style.color = '#f87171';
    statusEl.textContent = `Error loading ./data/testing_manifest.json (${err.message})`;
  }
}

function renderAllCohorts() {
  Object.entries(COHORT_MATRIX).forEach(([cohortId, cfg]) => {
    const container = document.getElementById(cohortId);
    const seq = getCohortTrialSequence(cohortId);
    const firstIncompleteIdx = seq.findIndex(item => !item.isDone);
    const allDone = seq.length > 0 && firstIncompleteIdx === -1;

    let cardsHtml = '';

    cfg.slots.forEach((slot, sIdx) => {
      const slotItems = seq.filter(item => item.sIdx === sIdx);
      const isBenignCheck = Boolean(slot.isBenignCheck);
      const isA = slot.design === 'A';

      const borderClass = isBenignCheck ? 'border-benign' : (isA ? 'border-a' : 'border-b');
      const subtitleClass = isBenignCheck ? 'design-benign' : (isA ? 'design-a' : 'design-b');
      const designLabel = isBenignCheck
        ? 'Non-Primary Benign Check (Excluded from S1–S4 Metrics)'
        : (isA ? 'System Evaluation - Design A (Z-Score)' : 'System Evaluation - Design B (SHAP)');

      const slotAllDone = slotItems.length > 0 && slotItems.every(item => item.isDone);
      const slotHasActive = !allDone && slotItems.some(item => {
        const globalIdx = seq.findIndex(x => x.key === item.key);
        return globalIdx === firstIncompleteIdx;
      });

      const cardStateClass = slotAllDone
        ? 'completed-card'
        : (slotHasActive ? '' : 'locked-card');

      const badgeText = isBenignCheck
        ? (slotAllDone ? 'Benign Check • Done ✓' : (slotHasActive ? 'Benign Check • Active' : 'Benign Check • Locked'))
        : (slotAllDone ? `Case ${sIdx + 1} • Done ✓` : (slotHasActive ? `Case ${sIdx + 1} • Active` : `Case ${sIdx + 1} • Locked`));

      const badgeClass = isBenignCheck ? 'scen-badge benign-check' : 'scen-badge';

      let trialBtnsHtml = '';
      slotItems.forEach((item) => {
        const globalIdx = seq.findIndex(x => x.key === item.key);
        const isCurrentNext = !allDone && globalIdx === firstIncompleteIdx;
        const isEnabled = isCurrentNext;
        const statusText = item.isDone
          ? `Saved ✓ (${triageResponses[item.key].total_triage_time_sec}s)`
          : (isCurrentNext ? 'Start Next →' : 'Locked');

        const btnStyleClass = isBenignCheck
          ? 'benign-check-btn'
          : (isA ? '' : 'design-b-btn');

        trialBtnsHtml += `
          <button type="button"
            class="dashboard-btn ${btnStyleClass} ${item.isDone ? 'completed' : ''}"
            data-cohort="${cohortId}"
            data-slot="${sIdx}"
            data-trial-id="${item.trial.trial_id}"
            ${isEnabled ? '' : 'disabled'}>
            <span>Alert ${item.tIdx + 1}: ${item.trial.date}</span>
            <span class="trial-status-dot">${statusText}</span>
          </button>
        `;
      });

      cardsHtml += `
        <div class="user-card ${borderClass} ${cardStateClass}">
          <div>
            <div class="user-title">
              <span>${isBenignCheck ? 'Check' : 'User'} ${slot.cert_id}</span>
              <span class="${badgeClass}">${badgeText}</span>
            </div>
            <div class="user-subtitle ${subtitleClass}">${designLabel}</div>
            <div class="trial-btn-list">
              ${trialBtnsHtml || '<span style="font-size:0.75rem;color:#64748b;">No trials found</span>'}
            </div>
          </div>
        </div>
      `;
    });

    const completedCount = seq.filter(x => x.isDone).length;
    container.innerHTML = `
      <div class="group-header-title">
        <span>Active Environment: ${cfg.title} (${completedCount} / ${seq.length} Alerts Completed • 5 Profiles)</span>
        <span class="cohort-meta-pill">${cfg.composition}</span>
      </div>
      <div class="users-grid">${cardsHtml}</div>
    `;
  });

  bindDynamicEvents();
  syncAssignmentAndSurvey();
}

function bindDynamicEvents() {
  document.querySelectorAll('.dashboard-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      if (this.disabled) return;
      const cohortId = this.getAttribute('data-cohort');
      const slotIdx = parseInt(this.getAttribute('data-slot'), 10);
      const trialId = this.getAttribute('data-trial-id');
      const slot = COHORT_MATRIX[cohortId].slots[slotIdx];
      const trial = manifestTrials.find(t => t.trial_id === trialId);
      if (!trial) return;

      const key = `${cohortId}__${slot.cert_id}__${slot.design}__${trial.trial_id}`;
      if (triageResponses[key]) {
        return;
      }

      sessionSequenceCounter += 1;
      activeTrialContext = { cohortId, slot, trial };

      trialTelemetry = {
        trial_order: sessionSequenceCounter,
        case_load_ts: performance.now(),
        first_interaction_ts: null,
        verdict_changes: 0,
        max_scroll_depth_pct: 0,
        chart_interaction_count: 0,
        chart_dwell_ms: 0,
        chart_hover_enter_ts: null,
        playbook_opened_count: 0,
        confusion_matrix_opened_count: 0,
        beeswarm_opened_count: 0
      };

      document.getElementById('refTableContainer').style.display = 'none';
      document.getElementById('btnToggleRefTable').textContent = 'Show Playbook';

      const effectiveDesign = getEffectiveDesign(slot, trial);
      const isA = effectiveDesign === 'A';
      const isBenignCheck = Boolean(slot.isBenignCheck);
      const scoreVal = Number(trial.anomaly_score);
      const threshVal = Number(trial.threshold);
      const flagged = scoreVal >= threshVal;

      const cmBtn = document.getElementById('btnModalConfusionMatrix');
      const bsBtn = document.getElementById('btnModalBeeswarm');
      cmBtn.setAttribute('data-src', `./data/confusion_matrices/confusion_matrix_${slot.scenario}_${slot.cert_id}.png`);
      bsBtn.setAttribute('data-src', `./data/beeswarms/beeswarm_${slot.scenario}_${slot.cert_id}.png`);
      bsBtn.style.display = 'inline-block';

      document.getElementById('triageModalTitle').textContent =
        `${slot.label} • Alert Date: ${trial.date} (${trial.day_of_week})${isBenignCheck ? ' [Benign Check]' : ''}`;

      const badge = document.getElementById('triageDesignBadge');
      if (isBenignCheck) {
        badge.textContent = 'Benign Check — Baseline Deviation (Z-Score • Non-Primary)';
        badge.style.color = '#34d399';
        badge.style.borderColor = '#10b981';
      } else {
        badge.textContent = isA
          ? 'Design A — Standardized Baseline Deviation (Z-Score)'
          : 'Design B — SHAP Feature Attribution Waterfall';
        badge.style.color = isA ? '#38bdf8' : '#f43f5e';
        badge.style.borderColor = isA ? '#38bdf8' : '#f43f5e';
      }

      const guideBar = document.getElementById('designGuideBar');
      const stripEl = document.getElementById('scoreStripContainer');

      const resolvedFx = resolveShapBoundValue(trial, ['shap_output_value'], ['f_x', 'fx', 'shap_fx']);
      const resolvedEfx = resolveShapBoundValue(trial, ['shap_expected_value'], ['base_value', 'expected_value', 'efx']);

      if (isA) {
        guideBar.className = isBenignCheck ? 'design-guide-bar theme-benign' : 'design-guide-bar';
        guideBar.innerHTML =
          '<strong>Z-Score Criteria:</strong> <span style="color:#fca5a5;">Red (2.0&sigma; or higher)</span> = strong spike above 96-day baseline; <span style="color:#fdba74;">Orange (0 to +2.0&sigma;)</span> = mild elevation (+1.0&sigma; for rare zero-baseline events); <span style="color:#93c5fd;">Blue (0&sigma; or lower)</span> = normal or below baseline.';
        stripEl.innerHTML = `
          <div>
            <span>Reconstruction Score</span>
            <strong>${scoreVal.toFixed(6)}</strong>
          </div>
          <div>
            <span>Baseline Cutoff (MAD &tau;)</span>
            <strong>${threshVal.toFixed(6)}</strong>
          </div>
          <div>
            <span>Statistical Cutoff Status</span>
            <strong style="color:${flagged ? '#f59e0b' : '#34d399'};">
              ${flagged ? 'Above Cutoff (+' + (scoreVal - threshVal).toFixed(5) + ')' : 'Within Baseline Cutoff'}
            </strong>
          </div>
        `;
      } else {
        guideBar.className = 'design-guide-bar theme-b';
        guideBar.innerHTML =
          '<strong>SHAP Conservation Rule &mdash; <code>f(x) = E[f(X)] + &Sigma; &phi;<sub>j</sub></code>:</strong> Start at expected baseline <code>E[f(X)]</code> (bottom) and sum feature arrows to reach surrogate threat probability <code>f(x)</code> (top). <span style="color:#fca5a5;">Red (+&phi;)</span> &rarr; <em>Threat</em>; <span style="color:#93c5fd;">Blue (&minus;&phi;)</span> &rarr; <em>Benign</em> (<code>f(x) &ge; 0.50</code> = flagged).';

        const fxText = typeof resolvedFx === 'number' ? resolvedFx.toFixed(3) : 'See Top f(x)';
        const efxText = typeof resolvedEfx === 'number' ? resolvedEfx.toFixed(3) : 'See Base E[f(X)]';

        stripEl.innerHTML = `
          <div>
            <span>SHAP Output f(x)</span>
            <strong style="color:#fda4af;">${fxText}</strong>
          </div>
          <div>
            <span>Expected Baseline E[f(X)]</span>
            <strong style="color:#93c5fd;">${efxText}</strong>
          </div>
          <div>
            <span>AE Score / Cutoff (&tau;)</span>
            <strong style="color:${flagged ? '#f59e0b' : '#34d399'};">
              ${scoreVal.toFixed(4)} / ${threshVal.toFixed(4)}
            </strong>
          </div>
        `;
      }

      const imgEl = document.getElementById('triageTargetImg');
      imgEl.onload = () => {
        applyZoom(100);
      };
      imgEl.src = isA ? trial.imgA : trial.imgB;

      document.querySelectorAll('input[name="decision"]').forEach(r => r.checked = false);
      document.getElementById('primaryCue').value = '';
      document.querySelectorAll('input[name="secondaryCue"]').forEach(cb => cb.checked = false);
      syncSecondaryExclusions();
      document.getElementById('scenarioHypothesis').value = '';
      document.getElementById('confidenceRange').value = 50;
      document.getElementById('confidenceRange').disabled = false;
      document.getElementById('confidenceVal').textContent = '50%';
      document.getElementById('confPreferNot').checked = false;
      document.querySelectorAll('input[name="helpfulness"]').forEach(r => r.checked = false);
      document.getElementById('triageValidationMsg').style.display = 'none';

      document.getElementById('triageModal').style.display = 'flex';
    });
  });
}

const triageViewport = document.getElementById('triageImgViewport');
triageViewport.addEventListener('scroll', () => {
  markFirstInteraction();
  updateScrollDepth();
});
triageViewport.addEventListener('mouseenter', () => {
  trialTelemetry.chart_hover_enter_ts = performance.now();
});
triageViewport.addEventListener('mouseleave', () => {
  flushChartDwell();
});
triageViewport.addEventListener('click', () => {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
});

document.getElementById('triageModal').addEventListener('change', (e) => {
  markFirstInteraction();
  if (e.target && (e.target.name === 'decision' || e.target.id === 'scenarioHypothesis')) {
    trialTelemetry.verdict_changes += 1;
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) flushChartDwell();
});

document.getElementById('primaryCue').addEventListener('change', syncSecondaryExclusions);

document.getElementById('confidenceRange').addEventListener('input', function () {
  document.getElementById('confidenceVal').textContent = `${this.value}%`;
});
document.getElementById('confPreferNot').addEventListener('change', function () {
  const slider = document.getElementById('confidenceRange');
  const valSpan = document.getElementById('confidenceVal');
  slider.disabled = this.checked;
  valSpan.textContent = this.checked ? 'Prefer not to answer' : `${slider.value}%`;
});

document.getElementById('btnZoomIn').addEventListener('click', () => {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
  applyZoom(currentZoomPct + 25);
});
document.getElementById('btnZoomOut').addEventListener('click', () => {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
  applyZoom(currentZoomPct - 25);
});
document.getElementById('btnZoomReset').addEventListener('click', () => {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
  applyZoom(100);
});
document.getElementById('triageTargetImg').addEventListener('click', () => {
  applyZoom(currentZoomPct === 100 ? 145 : 100);
});
document.getElementById('btnFullLightbox').addEventListener('click', () => {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
  const src = document.getElementById('triageTargetImg').src;
  const title = document.getElementById('triageModalTitle').textContent;
  openLightboxPlot(src, title);
});

document.getElementById('btnModalConfusionMatrix').addEventListener('click', function () {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
  trialTelemetry.confusion_matrix_opened_count += 1;
  const src = this.getAttribute('data-src');
  const certId = activeTrialContext ? activeTrialContext.slot.cert_id : '';
  openLightboxPlot(src, `Surrogate Model Confusion Matrix — ${certId}`);
});
document.getElementById('btnModalBeeswarm').addEventListener('click', function () {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
  trialTelemetry.beeswarm_opened_count += 1;
  const src = this.getAttribute('data-src');
  const certId = activeTrialContext ? activeTrialContext.slot.cert_id : '';
  openLightboxPlot(src, `Global SHAP Beeswarm Summary — ${certId}`);
});

document.getElementById('btnToggleRefTable').addEventListener('click', function () {
  markFirstInteraction();
  trialTelemetry.chart_interaction_count += 1;
  const box = document.getElementById('refTableContainer');
  const isHidden = box.style.display === 'none';
  if (isHidden) trialTelemetry.playbook_opened_count += 1;
  box.style.display = isHidden ? 'block' : 'none';
  this.textContent = isHidden ? 'Hide Playbook' : 'Show Playbook';
});

document.getElementById('btnSaveTriage').addEventListener('click', () => {
  if (!activeTrialContext) return;
  const decision = document.querySelector('input[name="decision"]:checked')?.value;
  const primaryCue = document.getElementById('primaryCue').value;
  const secondaryCues = Array.from(document.querySelectorAll('input[name="secondaryCue"]:checked')).map(cb => cb.value);
  const scenHyp = document.getElementById('scenarioHypothesis').value;
  const confSkip = document.getElementById('confPreferNot').checked;
  const confidencePct = confSkip ? 'prefer_not_to_answer' : document.getElementById('confidenceRange').value;
  const helpfulness = document.querySelector('input[name="helpfulness"]:checked')?.value;

  if (!decision || !primaryCue || !scenHyp || !helpfulness) {
    document.getElementById('triageValidationMsg').style.display = 'block';
    return;
  }

  flushChartDwell();
  updateScrollDepth();

  const submitTs = performance.now();
  const totalTriageSec = Number(((submitTs - trialTelemetry.case_load_ts) / 1000).toFixed(3));
  const ttfiSec = trialTelemetry.first_interaction_ts !== null
    ? Number(((trialTelemetry.first_interaction_ts - trialTelemetry.case_load_ts) / 1000).toFixed(3))
    : totalTriageSec;
  const dwellSec = Number((trialTelemetry.chart_dwell_ms / 1000).toFixed(3));

  const confidence5Pt = confSkip
    ? 'prefer_not_to_answer'
    : Math.min(5, Math.max(1, Math.floor(Number(confidencePct) / 20) + (Number(confidencePct) === 100 ? 0 : 1)));

  const citedCombined = [primaryCue, ...secondaryCues].filter(Boolean).join(';');

  const { cohortId, slot, trial } = activeTrialContext;
  const info = resolveParticipantAssignment(document.getElementById('participantIdSelect').value);
  const key = `${cohortId}__${slot.cert_id}__${slot.design}__${trial.trial_id}`;

  const isBenignCheck = Boolean(slot.isBenignCheck) || String(trial.scenario || '').toUpperCase() === 'BENIGN';
  const isPrimaryScenarioTrial = !isBenignCheck && ['S1', 'S2', 'S3', 'S4'].includes(String(trial.scenario || '').toUpperCase());
  const effectiveDesign = getEffectiveDesign(slot, trial);

  const shapOutputFx = resolveShapBoundValue(trial, ['shap_output_value'], ['f_x', 'fx', 'shap_fx']);
  const shapExpectedEfx = resolveShapBoundValue(trial, ['shap_expected_value'], ['base_value', 'expected_value', 'efx']);

  triageResponses[key] = {
    participant_id: info ? info.compositeId : 'UNSPECIFIED',
    global_participant_num: info ? info.globalId : '',
    within_cohort_slot: info ? info.withinCohortSlot : '',
    participant_role: info ? info.roleCode : '',
    cohort: cohortId,
    block_order: info ? info.blockOrder : '',

    design_condition: isBenignCheck ? 'Benign_Check' : (effectiveDesign === 'A' ? 'Design_A' : 'Design_B'),
    trial_category: isBenignCheck ? 'BENIGN_CHECK' : 'PRIMARY_SCENARIO',
    is_primary_scenario_trial: isPrimaryScenarioTrial ? 1 : 0,

    case_id: trial.trial_id,
    trial_order: trialTelemetry.trial_order,
    cert_id: trial.cert_id,
    date: trial.date,
    ground_truth_scenario: trial.scenario,
    ground_truth_type: trial.alert_type,
    anomaly_score: trial.anomaly_score,
    threshold: trial.threshold,
    shap_output_fx: shapOutputFx,
    shap_expected_efx: shapExpectedEfx,

    time_to_first_interaction_sec: ttfiSec,
    total_triage_time_sec: totalTriageSec,

    triage_verdict: decision,
    scenario_classification: scenHyp,
    verdict_changes: trialTelemetry.verdict_changes,

    scroll_depth_pct: trialTelemetry.max_scroll_depth_pct,
    hover_or_click_count: trialTelemetry.chart_interaction_count,
    dwell_time_on_chart_sec: dwellSec,
    playbook_opened_count: trialTelemetry.playbook_opened_count,
    confusion_matrix_opened_count: trialTelemetry.confusion_matrix_opened_count,
    beeswarm_opened_count: trialTelemetry.beeswarm_opened_count,

    primary_indicator: primaryCue,
    secondary_indicators: secondaryCues.join(';'),
    cited_top_features: citedCombined,

    decision_confidence_pct: confidencePct,
    decision_confidence_5pt: confidence5Pt,
    explanation_helpfulness: helpfulness,

    timestamp_iso: new Date().toISOString()
  };

  activeTrialContext = null;
  document.getElementById('loggedCount').textContent = Object.keys(triageResponses).length;
  document.getElementById('triageModal').style.display = 'none';
  renderAllCohorts();
});

document.getElementById('btnExportSession').addEventListener('click', () => {
  const rows = Object.values(triageResponses);
  if (!rows.length) {
    alert('No alert triage decisions recorded yet.');
    return;
  }
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map(r => headers.map(h => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(','))
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const info = resolveParticipantAssignment(document.getElementById('participantIdSelect').value);
  a.href = url;
  a.download = `${info ? info.compositeId : 'participant'}_triage_results.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('participantIdSelect').addEventListener('change', function () {
  const info = resolveParticipantAssignment(this.value);
  syncAssignmentAndSurvey();
  if (info) {
    if (unlockedCohortId && unlockedCohortId !== info.cohortId) {
      unlockedCohortId = '';
      showOnlyCohort('');
      syncAssignmentAndSurvey();
    }
    triggerCohortUnlockFlow(info.cohortId);
  }
});

document.getElementById('btnUnlockAssignedCohort').addEventListener('click', () => {
  const info = resolveParticipantAssignment(document.getElementById('participantIdSelect').value);
  if (info) triggerCohortUnlockFlow(info.cohortId);
});

document.getElementById('btnDynamicSurvey').addEventListener('click', function (e) {
  syncAssignmentAndSurvey();
  const info = resolveParticipantAssignment(document.getElementById('participantIdSelect').value);
  if (!info) {
    e.preventDefault();
    alert('Please select your assigned Participant ID (P01–P40) in Step 1 first.');
    document.getElementById('participantIdSelect').focus();
    return;
  }
  const cohortSeq = getCohortTrialSequence(info.cohortId);
  const completedInCohort = cohortSeq.filter(x => x.isDone).length;
  if (unlockedCohortId !== info.cohortId || completedInCohort < cohortSeq.length) {
    e.preventDefault();
    alert(`Please complete all ${cohortSeq.length} alert assessments from left to right before opening the exit survey (${completedInCohort}/${cohortSeq.length} completed).`);
  }
});

const pModal = document.getElementById('passkeyModal');
const pField = document.getElementById('passkeyField');
const pCancel = document.getElementById('passkeyCancelBtn');
const pSubmit = document.getElementById('passkeySubmitBtn');

function verifyPasskey() {
  const inputKey = pField.value.trim();
  const correctKey = passkeyRegistry[pendingCohortId];

  if (inputKey === correctKey) {
    unlockedCohortId = pendingCohortId;
    pModal.style.display = 'none';
    showOnlyCohort(unlockedCohortId);
    syncAssignmentAndSurvey();
  } else {
    pField.classList.remove('error-shake');
    void pField.offsetWidth;
    pField.classList.add('error-shake');
    pField.value = '';
    pField.focus();
  }
}

pSubmit.addEventListener('click', verifyPasskey);
pField.addEventListener('keypress', (e) => { if (e.key === 'Enter') verifyPasskey(); });
pCancel.addEventListener('click', () => {
  pModal.style.display = 'none';
  pendingCohortId = '';
});

document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('matrixModal').style.display = 'none';
  document.getElementById('modalTargetImg').src = '';
});
document.getElementById('matrixModal').addEventListener('click', (e) => {
  if (e.target.id === 'matrixModal') {
    e.currentTarget.style.display = 'none';
    document.getElementById('modalTargetImg').src = '';
  }
});
document.getElementById('triageClose').addEventListener('click', () => {
  flushChartDwell();
  activeTrialContext = null;
  document.getElementById('triageModal').style.display = 'none';
});

document.addEventListener('DOMContentLoaded', () => {
  populateParticipantDropdown();
  initManifest();
  syncAssignmentAndSurvey();
});
