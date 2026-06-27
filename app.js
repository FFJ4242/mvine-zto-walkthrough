// ZTO animations — runs an animation per section when its play button is clicked.

const wait = (ms) => new Promise(r => setTimeout(r, ms));

// helper — animate an element by setting attributes in sequence using CSS transitions
function setStep(stepEl, txt) {
  if (stepEl) stepEl.textContent = txt;
}

// ====== OVERVIEW ======
async function playOverview() {
  const step = document.getElementById('overview-step');
  const device = document.getElementById('overview-device');
  const pulse = document.getElementById('pulse');
  const pulse2 = document.getElementById('pulse2');

  // reset
  device.setAttribute('transform', 'translate(115,180)');
  device.style.transition = 'none';
  pulse.setAttribute('r', 0); pulse.style.opacity = 0;
  pulse2.setAttribute('r', 0); pulse2.style.opacity = 0;
  await wait(50);
  device.style.transition = 'transform 1.4s cubic-bezier(.4,0,.2,1)';

  const stages = [
    { x: 115, label: 'Stage 0 — Radio link establishing', color: 'var(--c-radio)' },
    { x: 307, label: 'Stage 1 — Attestation (IDevID)',   color: 'var(--c-zta)'   },
    { x: 507, label: 'Stage 2 — Channel lock-down',      color: 'var(--c-ztc)'   },
    { x: 707, label: 'Stage 3 — Credential bootstrap',    color: 'var(--c-ztb)'   },
    { x: 892, label: 'Stage 4 — Ongoing MoT',             color: 'var(--c-ztd)'   },
  ];

  for (let i = 0; i < stages.length; i++) {
    const s = stages[i];
    setStep(step, s.label);

    // move device toward target stage (settle just above the dot)
    device.setAttribute('transform', `translate(${s.x},220)`);

    // emit a pulse at the stage when device arrives
    await wait(700);
    pulse.setAttribute('cx', s.x);
    pulse.setAttribute('cy', 260);
    pulse.setAttribute('r', 0);
    pulse.style.stroke = s.color;
    pulse.style.opacity = 1;
    pulse.style.transition = 'r 1s ease-out, opacity 1s ease-out';
    requestAnimationFrame(() => {
      pulse.setAttribute('r', 50);
      pulse.style.opacity = 0;
    });

    await wait(900);
  }

  // settle back at start? No — leave at end
  setStep(step, 'Sequence complete — device live and managed');
}

// ====== ZTA ======
async function playZTA() {
  const step = document.getElementById('zta-step');
  const led = document.getElementById('zta-led');
  const ok = document.getElementById('zta-ok');

  // reset all
  document.querySelectorAll('#zta-flow .pkt, #zta-flow .pkt-text').forEach(el => {
    el.style.transition = 'none';
    el.style.opacity = 0;
    el.style.transform = '';
  });
  ok.style.transition = 'none';
  ok.style.opacity = 0;
  led.classList.remove('on');
  await wait(50);

  // 1. HELLO from device → verifier
  setStep(step, 'Step 1 — Hello');
  const hello = document.querySelector('.pkt-hello');
  const helloT = document.querySelector('.pkt-hello-t');
  hello.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  helloT.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  hello.style.opacity = 1; helloT.style.opacity = 1;
  await wait(50);
  hello.style.transform = 'translate(310px,80px)';
  helloT.style.transform = 'translate(310px,80px)';
  await wait(1200);
  hello.style.opacity = 0; helloT.style.opacity = 0;

  // 2. NONCE back
  setStep(step, 'Step 2 — Challenge (nonce)');
  const nonce = document.querySelector('.pkt-nonce');
  const nonceT = document.querySelector('.pkt-nonce-t');
  nonce.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  nonceT.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  nonce.style.opacity = 1; nonceT.style.opacity = 1;
  await wait(50);
  nonce.style.transform = 'translate(-310px,40px)';
  nonceT.style.transform = 'translate(-310px,40px)';
  await wait(1200);
  nonce.style.opacity = 0; nonceT.style.opacity = 0;

  // 3. SIG(N) back
  setStep(step, 'Step 3 — Signed proof');
  const proof = document.querySelector('.pkt-proof');
  const proofT = document.querySelector('.pkt-proof-t');
  proof.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  proofT.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  proof.style.opacity = 1; proofT.style.opacity = 1;
  await wait(50);
  proof.style.transform = 'translate(310px,-40px)';
  proofT.style.transform = 'translate(310px,-40px)';
  await wait(1200);
  proof.style.opacity = 0; proofT.style.opacity = 0;

  // 4. ledger check
  setStep(step, 'Step 4 — Ledger verification');
  const chk = document.querySelector('.pkt-check');
  const chkT = document.querySelector('.pkt-check-t');
  chk.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  chkT.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  chk.style.opacity = 1; chkT.style.opacity = 1;
  await wait(50);
  chk.style.transform = 'translate(0,30px)';
  chkT.style.transform = 'translate(0,30px)';
  await wait(800);
  chk.style.opacity = 0; chkT.style.opacity = 0;

  // 5. OK stamp
  setStep(step, 'Verified — device attested');
  ok.style.transition = 'opacity .4s, transform .4s cubic-bezier(.3,1.5,.5,1)';
  ok.style.transformOrigin = '280px 180px';
  ok.style.transform = 'scale(.5)';
  ok.style.opacity = 1;
  await wait(50);
  ok.style.transform = 'scale(1)';
  led.classList.add('on');
}

// ====== ZTB ======
async function playZTB() {
  const step = document.getElementById('ztb-step');

  // reset
  document.querySelectorAll('#ztb-flow .pkt, #ztb-flow .pkt-text').forEach(el => {
    el.style.transition = 'none'; el.style.opacity = 0; el.style.transform = '';
  });
  const bundle = document.querySelector('.pkt-bundle');
  bundle.style.transition = 'none'; bundle.style.opacity = 0; bundle.style.transform = '';
  const keyIcon = document.getElementById('ztb-key');
  keyIcon.style.transition = 'none'; keyIcon.style.opacity = 0;
  await wait(50);

  // 1. REQUEST
  setStep(step, 'Step 1 — Credential request');
  const req = document.querySelector('.pkt-req');
  const reqT = document.querySelector('.pkt-req-t');
  req.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  reqT.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  req.style.opacity = 1; reqT.style.opacity = 1;
  await wait(50);
  req.style.transform = 'translate(280px,20px)';
  reqT.style.transform = 'translate(280px,20px)';
  await wait(1200);
  req.style.opacity = 0; reqT.style.opacity = 0;

  // 2. bundle delivery from server (with cert/keys/cfg)
  setStep(step, 'Step 2 — Credential bundle delivered');
  bundle.style.transition = 'transform 1.4s cubic-bezier(.4,0,.2,1), opacity .4s';
  bundle.style.opacity = 1;
  await wait(50);
  bundle.style.transform = 'translate(-350px,-50px)';
  await wait(1400);
  bundle.style.opacity = 0;

  // key icon appears on device
  setStep(step, 'Step 3 — Keys installed in secure element');
  keyIcon.style.transition = 'opacity .5s';
  keyIcon.style.opacity = 1;
  await wait(700);

  // 3. ack
  setStep(step, 'Step 4 — Acknowledge');
  const ack = document.querySelector('.pkt-ack');
  const ackT = document.querySelector('.pkt-ack-t');
  ack.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  ackT.style.transition = 'transform 1.1s cubic-bezier(.4,0,.2,1), opacity .3s';
  ack.style.opacity = 1; ackT.style.opacity = 1;
  await wait(50);
  ack.style.transform = 'translate(310px,-100px)';
  ackT.style.transform = 'translate(310px,-100px)';
  await wait(1100);
  ack.style.opacity = 0; ackT.style.opacity = 0;

  setStep(step, 'Provisioning complete');
}

// ====== ZTC ======
async function playZTC() {
  const step = document.getElementById('ztc-step');
  const wave = document.getElementById('ztc-wave');
  const slots = ['a','b','c','d'].map(k => document.getElementById('ssid-slot-' + k));
  const sensors = document.querySelectorAll('#ztc-svg .sensors > g');

  // reset
  slots.forEach(s => s.classList.remove('active'));
  sensors.forEach(s => {
    const rect = s.querySelector('.device');
    const slotText = s.querySelector('.sensor-slot');
    rect.style.transition = 'none';
    rect.style.fill = 'white';
    rect.style.transform = '';
    if (slotText) {
      slotText.style.transition = 'none';
      slotText.style.fill = '';
    }
  });
  wave.setAttribute('r', 0); wave.style.opacity = 0;
  await wait(50);

  // step 1 — broadcast wave
  setStep(step, 'WAP broadcasts SSID with embedded slots');
  wave.style.transition = 'r 1.4s ease-out, opacity 1.4s ease-out';
  wave.setAttribute('cx', 280);
  wave.setAttribute('cy', 70);
  wave.setAttribute('r', 0);
  wave.style.opacity = 1;
  await wait(50);
  wave.setAttribute('r', 280);
  wave.style.opacity = 0;

  await wait(1200);

  // step 2 — each sensor reads its slot in turn
  const labels = [
    'Sensor S1 reads slot a3',
    'Sensor S2 reads slot 7f',
    'Sensor S3 reads slot e1',
    'Sensor S4 reads slot c2',
  ];
  for (let i = 0; i < slots.length; i++) {
    setStep(step, labels[i]);
    slots[i].classList.add('active');
    const rect = sensors[i].querySelector('.device');
    const slotText = sensors[i].querySelector('.sensor-slot');
    rect.style.transition = 'fill .3s ease, transform .25s cubic-bezier(.3,1.4,.5,1)';
    rect.style.fill = 'var(--c-ztc)';
    if (slotText) {
      slotText.style.transition = 'fill .3s ease';
      slotText.style.fill = 'white';
    }
    rect.style.transformOrigin = `${[110,220,340,450][i]}px 290px`;
    rect.style.transform = 'scale(1.08)';
    await wait(450);
    rect.style.transform = 'scale(1)';
    await wait(450);
  }

  setStep(step, 'All sensors received targeted commands without associating');
}

// ====== ZTD ======
async function playZTD() {
  const step = document.getElementById('ztd-step');
  const ticket = document.getElementById('ztd-ticket');
  const ticketRect = ticket.querySelector('rect');
  const ticketTexts = ticket.querySelectorAll('text');
  const cycleLabel = document.getElementById('ticket-cycle');
  const history = document.getElementById('history-row');
  const pathOut = document.getElementById('path-out');
  const pathBack = document.getElementById('path-back');

  // reset
  ticketRect.style.transition = 'none'; ticketRect.style.opacity = 0;
  ticketTexts.forEach(t => { t.style.transition = 'none'; t.style.opacity = 0; });
  history.innerHTML = '';
  pathOut.style.transition = 'none'; pathOut.style.opacity = 0;
  pathBack.style.transition = 'none'; pathBack.style.opacity = 0;
  ticket.setAttribute('transform', 'translate(280,100)');
  await wait(50);

  const mutations = ['a3f7', 'b8e2', 'c1d9', 'e4f6'];

  for (let cycle = 1; cycle <= 4; cycle++) {
    setStep(step, `Cycle ${cycle} — ticket issued`);
    cycleLabel.textContent = `cycle #${cycle} · ${mutations[cycle-1]}`;

    // ticket appears at center top
    ticket.setAttribute('transform', 'translate(280,100)');
    ticketRect.style.transition = 'opacity .3s';
    ticketTexts.forEach(t => t.style.transition = 'opacity .3s');
    ticketRect.style.opacity = 1;
    ticketTexts.forEach(t => t.style.opacity = 1);

    // show flow path out
    pathOut.style.transition = 'opacity .3s'; pathOut.style.opacity = 1;
    await wait(400);

    // ticket flies to device (left)
    ticket.style.transition = 'transform 1s cubic-bezier(.4,0,.2,1)';
    ticket.setAttribute('transform', 'translate(110,180)');
    await wait(1000);

    // device checks (LED flash hint via fade out and back)
    setStep(step, `Cycle ${cycle} — device performs compliance check`);
    pathOut.style.opacity = 0;
    pathBack.style.transition = 'opacity .3s'; pathBack.style.opacity = 1;
    await wait(500);

    // ticket flies back to MoT authority (right)
    setStep(step, `Cycle ${cycle} — signed check returned`);
    ticket.setAttribute('transform', 'translate(450,180)');
    await wait(1000);

    // mutate — add to history bar
    const tx = (cycle - 1) * 95 - 142;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${tx},0)`);
    g.innerHTML = `
      <rect x="0" y="-12" width="85" height="24" rx="3" fill="var(--c-ztd-bg)" stroke="var(--c-ztd)" stroke-width="1"/>
      <text x="42" y="4" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--c-ztd)" font-weight="600">${mutations[cycle-1]}</text>
    `;
    history.appendChild(g);

    pathBack.style.opacity = 0;

    if (cycle < 4) {
      // hide ticket and prepare for next
      ticketRect.style.opacity = 0;
      ticketTexts.forEach(t => t.style.opacity = 0);
      ticket.style.transition = 'none';
      await wait(300);
    }
  }

  setStep(step, 'Mutation chain intact — device compliant');
}

// ====== wire up ======
const playFns = {
  'overview-svg': playOverview,
  'zta-svg': playZTA,
  'ztb-svg': playZTB,
  'ztc-svg': playZTC,
  'ztd-svg': playZTD,
};

document.querySelectorAll('.play-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const target = btn.dataset.target;
    const fn = playFns[target];
    if (!fn) return;
    btn.disabled = true;
    btn.textContent = 'Playing…';
    try { await fn(); } catch(e) { console.error(e); }
    btn.disabled = false;
    btn.textContent = 'Replay';
  });
});

// auto-play overview when it scrolls into view (once)
const seen = new Set();
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      if (seen.has(id)) return;
      seen.add(id);
      const fn = playFns[id];
      if (fn) {
        const btn = document.querySelector(`.play-btn[data-target="${id}"]`);
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Playing…';
          fn().finally(() => { btn.disabled = false; btn.textContent = 'Replay'; });
        }
      }
    }
  });
}, { threshold: 0.5 });

['overview-svg','zta-svg','ztb-svg','ztc-svg','ztd-svg'].forEach(id => {
  const el = document.getElementById(id);
  if (el) io.observe(el);
});
