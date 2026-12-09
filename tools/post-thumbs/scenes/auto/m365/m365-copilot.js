/* m365/m365-copilot (v3) — Copilot answers "학년말 업무 계획" only from files the teacher can open (sources list). */
(() => {
  scene('m365/m365-copilot', (K) => {
    const ref = (icon, name, cls = '') => `<div class="rf ${cls}"><span class="ri">${K.ico(icon, { s: 3 })}</span><b>${name}</b></div>`;
    return K.win({
      x: 4, y: 11, w: 60, h: 50, z: 2, icon: false, title: 'Copilot', sub: ' · 윤 선생님',
      body: `<div class="ch">
        ${K.bubble('학년말 업무 계획 알려줘', { me: true, cls: 'q' })}
        <div class="an">
          <span class="ca">${K.app('copilot', { s: 4.2 })}</span>
          <div class="grow">${K.skel('88%')}${K.skel('64%')}</div>
        </div>
        <p class="lb">참고 자료</p>
        ${ref('document_lock', '2026 부장협의회 회의록', 'on')}
        ${ref('document_text', '2학년부 학년말 계획')}
      </div>`,
    })
      + K.card({
        right: 4, y: 25.5, w: 34.5, cls: 'oth',
        body: `<div class="oh">${K.avatar('정', { s: 4.8, c: '#7b61c9' })}<b>정 선생님 답변</b></div>
          <div class="no">${K.ico('lock_closed', { s: 3 })}<span>부장협의회 자료 없음</span></div>`,
      })
      + K.tile({ x: 1.4, y: 4.2, s: 10.5 })
      + K.float({ right: 12, bottom: 6, icon: 'shield_lock', far: true })
      + K.pill({ right: 4, y: 5, icon: 'shield_checkmark', text: '내 권한 안에서만 답해요' });
  }, {
    deco: { big: 'ribbon', v: 0 },
    css: `
      .win__bar { padding-left: 10.5cqw; }
      .ch { display: flex; flex-direction: column; gap: 1.8cqw; height: 100%; padding: 3cqw 3.2cqw 0; }
      .q { align-self: flex-end; font-size: 2.8cqw; font-weight: 700; padding: 1.4cqw 2.4cqw; white-space: nowrap; }
      .an { display: flex; gap: 1.6cqw; align-items: center; }
      .an .grow { display: flex; flex-direction: column; gap: 1.3cqw; }
      .an .skel { margin: 0; }
      .ca { display: grid; }
      .lb { margin-top: .4cqw; font-size: 2.2cqw; font-weight: 700; color: var(--ink-3); }
      .rf { display: flex; align-items: center; gap: 1.4cqw; padding: 1.2cqw 1.6cqw; border-radius: 1.4cqw; background: rgba(255, 255, 255, .8); box-shadow: inset 0 0 0 .2cqw #e6e8ec; }
      .rf b { font-size: 2.6cqw; font-weight: 700; letter-spacing: -0.02em; white-space: nowrap; color: var(--ink-2); }
      .ri { display: grid; place-items: center; width: 4.6cqw; height: 4.6cqw; border-radius: 1.1cqw; background: #eef1f6; color: var(--ink-3); }
      .rf.on { background: #fff; box-shadow: inset 0 0 0 .35cqw rgb(var(--tint)), 0 0 0 .9cqw color-mix(in srgb, rgb(var(--tint)) 14%, transparent); }
      .rf.on b { font-size: 2.9cqw; color: var(--ink); }
      .rf.on .ri { background: var(--grad); color: #fff; }
      .oth { z-index: 3; display: flex; flex-direction: column; gap: 1.8cqw; padding: 2.6cqw; }
      .oh { display: flex; align-items: center; gap: 1.4cqw; }
      .oh b { font-size: 2.6cqw; font-weight: 750; white-space: nowrap; }
      .no { display: flex; align-items: center; gap: 1.2cqw; padding: 1.2cqw 1.6cqw; border-radius: 1.3cqw; background: #f3f4f7; color: var(--ink-3); }
      .no span { font-size: 2.4cqw; font-weight: 700; white-space: nowrap; }
    `,
  });
})();
