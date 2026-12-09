(() => {
  scene('github/github-copilot-app', (K) => {
    const iss = (n, text, on) => `<div class="is${on ? ' on' : ''}">${K.ico('record:r', { s: 2.6 })}<b>${text}</b><span class="no">#${n}</span></div>`;
    return K.win({
      x: 4, y: 10, w: 60, h: 50, z: 2, icon: false, title: 'school-festival',
      barRight: `<span class="pl">${K.ico('play', { s: 2.4 })}</span>${K.btn('Create PR', { primary: true, icon: 'branch_fork' })}`,
      body: `<div class="cols">
        <div class="side">
          <p class="sh">${K.ico('record', { s: 2.4 })}Issue</p>
          ${iss(1, '시간표')}${iss(2, '부스 안내', true)}${iss(3, '회차 시간표')}${iss(4, '오시는 길')}
        </div>
        <div class="chat">
          <div class="me"><span class="cmd">/issue-fix #2</span></div>
          <div class="bot">${K.ico('bot_sparkle', { s: 3, cls: 'bi' })}${K.skel('70%')}${K.skel('52%')}</div>
          <div class="done hl">${K.ico('checkmark_circle', { s: 3.2, cls: 'ck' })}<b>부스 안내 완성</b></div>
          <div class="mg">${K.ico('merge', { s: 2.5 })}Merged</div>
        </div>
      </div>`,
    })
      + K.tile({ x: 1.4, y: 3.6, s: 10.5, z: 4 })
      + K.mascot('ducky-front', { x: 63, y: 2, w: 25, z: 1 })
      + K.pill({ right: 4, bottom: 4.6, icon: 'merge', text: '이슈마다 세션으로 PR' });
  }, {
    deco: { big: 'ribbon', small: 'sphere', v: 0 },
    css: `
      .win__bar { padding-left: 12cqw; }
      .win__bar .btn { padding: .9cqw 1.7cqw; font-size: 2.3cqw; }
      .pl { display: grid; place-items: center; width: 4.4cqw; height: 4.4cqw; margin-right: 1cqw; border-radius: 1.1cqw; background: var(--fill); color: var(--green); }
      .cols { display: flex; height: 100%; }
      .side { flex: none; width: 23cqw; display: flex; flex-direction: column; gap: .9cqw; padding: 2.4cqw 1.6cqw; border-right: .2cqw solid var(--line); }
      .sh { display: flex; align-items: center; gap: .8cqw; margin-bottom: .4cqw; font-size: 2.3cqw; font-weight: 700; color: var(--ink-3); }
      .is { display: flex; align-items: center; gap: .9cqw; padding: 1cqw 1.2cqw; border-radius: 1.1cqw; color: var(--green); }
      .is b { flex: 1; font-size: 2.3cqw; font-weight: 600; color: var(--ink-2); white-space: nowrap; }
      .is .no { font-size: 2cqw; font-weight: 600; color: var(--ink-4); }
      .is.on { background: color-mix(in srgb, rgb(var(--tint)) 11%, #fff); box-shadow: inset .45cqw 0 0 rgb(var(--tint)); }
      .is.on b { font-size: 2.6cqw; font-weight: 750; color: var(--ink); }
      .chat { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2.2cqw; padding: 2.8cqw 3cqw 0; }
      .me { align-self: flex-end; padding: 1.3cqw 2cqw; border-radius: 2.4cqw 2.4cqw .7cqw 2.4cqw; background: var(--grad); box-shadow: 0 1.2cqw 2.6cqw -1.4cqw rgba(var(--tint), .6); }
      .cmd { font-family: var(--mono); font-size: 2.5cqw; font-weight: 700; color: #fff; white-space: nowrap; }
      .bot { display: flex; flex-direction: column; gap: 1.2cqw; }
      .bot .bi { color: rgb(var(--tint)); margin-bottom: .2cqw; }
      .done { display: flex; align-items: center; gap: 1.2cqw; padding: 1.5cqw 1.8cqw; border-radius: 1.6cqw; background: #fff; }
      .done .ck { color: var(--green); }
      .done b { font-size: 2.8cqw; font-weight: 750; letter-spacing: -0.02em; white-space: nowrap; }
      .mg { align-self: flex-start; display: inline-flex; align-items: center; gap: .8cqw; padding: .9cqw 1.6cqw; border-radius: 99px; background: #8250df; color: #fff; font-size: 2.3cqw; font-weight: 700; }
    `,
  });
})();
