/* copilot/m365-copilot-2 — STEP 3: an automation that turns an absence mail into three filled forms. */
(() => {
  scene('copilot/m365-copilot-2', (K) => {
    const doc = (name) => `<div class="fr">${K.ico('document_checkmark', { s: 2.8, c: 'var(--blue)' })}<span>${name}</span></div>`;
    return K.win({
      x: 4, y: 9.6, w: 62, h: 50, title: '자동화', icon: false,
      barRight: K.btn('자동화 활성화', { primary: true, icon: 'flash' }),
      body: `<div class="au">
        <div class="hd"><span class="hi">${K.ico('flash', { s: 3 })}</span><b>결석 서류 자동 작성</b><span class="toggle on"></span></div>
        <div class="st">
          <em>시작 조건</em>
          <div class="bx">${K.ico('mail_inbox', { s: 3, c: 'rgb(var(--tint))' })}<span>제목에 <mark>[결석]</mark> 메일</span></div>
        </div>
        <div class="st">
          <em>동작</em>
          <div class="bx col">
            <div class="ln">${K.ico('folder', { s: 3, c: 'var(--amber)' })}<span class="tx">서류 3종 채워 저장</span></div>
            <div class="ln">${K.app('teams', { s: 3 })}<span class="tx">Teams로 나에게 알림</span>${K.chip('허용', { dot: 'var(--green)', cls: 'ok' })}</div>
          </div>
        </div>
      </div>`,
    })
      + K.card({
        right: 4, y: 23, w: 32, cls: 'nt',
        body: `<div class="nh">${K.app('teams', { s: 3.6 })}<b>결석 서류 작성 완료</b></div>
          ${doc('학부모의견서')}${doc('담임 의견서')}${doc('결석 신고서')}`,
      })
      + K.tile({ x: 1.2, y: 3, s: 11 })
      + K.float({ x: 69, y: 13, s: 6.4, icon: 'mail_alert' })
      + K.pill({ right: 4, y: 4.4, icon: 'flash', text: '메일 한 통에 서류 3종' });
  }, {
    deco: { big: 'ribbon', small: 'sphere', v: 2 },
    css: `
      .win__bar { padding-left: 12.6cqw; }
      .win__bar .btn { padding: 1cqw 1.9cqw; font-size: 2.3cqw; }
      .au { display: flex; flex-direction: column; gap: 2cqw; padding: 2.8cqw 3.4cqw; }
      .hd { display: flex; align-items: center; gap: 1.6cqw; }
      .hi { flex: none; display: grid; place-items: center; width: 5.4cqw; height: 5.4cqw; border-radius: 1.5cqw; background: var(--grad); color: #fff; }
      .hd b { flex: 1; font-size: 3.1cqw; font-weight: 750; letter-spacing: -0.03em; white-space: nowrap; }
      .hd .toggle { width: 6.4cqw; height: 3.6cqw; }
      .hd .toggle::after { width: 2.9cqw; height: 2.9cqw; }
      .st { display: flex; flex-direction: column; gap: 1cqw; }
      .st em { font-style: normal; font-size: 2.1cqw; font-weight: 700; color: var(--ink-3); }
      .bx { display: flex; align-items: center; gap: 1.4cqw; padding: 1.8cqw 2.2cqw; border-radius: 1.6cqw; background: rgba(255, 255, 255, .85); box-shadow: inset 0 0 0 .2cqw var(--line-2); font-size: 2.6cqw; font-weight: 650; white-space: nowrap; }
      .bx.col { flex-direction: column; align-items: stretch; gap: 1.4cqw; padding: 1.6cqw 2.2cqw; }
      .ln { display: flex; align-items: center; gap: 1.4cqw; }
      .ln > .tx { flex: 1; }
      .ln .app { --s: 3cqw; }
      .ok { background: color-mix(in srgb, var(--green) 14%, #fff); color: #157a3c; font-size: 2.2cqw; font-weight: 700; }
      mark { padding: .2cqw .7cqw; border-radius: .6cqw; background: color-mix(in srgb, rgb(var(--tint)) 16%, #fff); color: rgb(var(--tint)); font-weight: 800; }
      .nt { z-index: 4; display: flex; flex-direction: column; gap: 1.5cqw; padding: 2.6cqw 2.8cqw; }
      .nh { display: flex; align-items: center; gap: 1.2cqw; margin-bottom: .4cqw; }
      .nh b { font-size: 2.7cqw; font-weight: 750; letter-spacing: -0.03em; white-space: nowrap; }
      .fr { display: flex; align-items: center; gap: 1.1cqw; padding: 1.1cqw 1.4cqw; border-radius: 1.2cqw; background: rgba(255, 255, 255, .8); box-shadow: inset 0 0 0 .2cqw var(--line-2); font-size: 2.3cqw; font-weight: 650; color: var(--ink-2); white-space: nowrap; }
    `,
  });
})();
