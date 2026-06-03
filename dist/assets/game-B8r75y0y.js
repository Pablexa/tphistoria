(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.getElementById(`app`),t=new URLSearchParams(window.location.search).get(`mode`)||`player`,n=window.io?io():null,r=null,i=null,a=null,o=0,s=null,c=null;try{c=JSON.parse(sessionStorage.getItem(`historia_session`))}catch{}n?(c&&t===`player`&&n.emit(`rejoinRoom`,c,e=>{e.success?(s=e.player,l()):(sessionStorage.removeItem(`historia_session`),l())}),n.on(`roomUpdate`,e=>{if(r=e,s&&e.players){let t=e.players[s.sessionId];if(t){let n=s.fiftyFiftyMask;s=t,e.state===`PREPARE_QUESTION`?s.fiftyFiftyMask=null:s.fiftyFiftyMask=n}}l()}),n.on(`questionData`,e=>{i=e,a=null,l()}),n.on(`revealData`,e=>{a=e,l()}),n.on(`timerUpdate`,e=>{o=e;let t=document.getElementById(`host-timer-num`);t&&(t.innerText=e);let n=document.getElementById(`mob-timer-num`);n&&(n.innerText=e)}),n.on(`roomClosed`,()=>{sessionStorage.removeItem(`historia_session`),alert(`La sala ha sido cerrada.`),window.location.href=`/`}),t===`host`?n.emit(`createRoom`,{},e=>{e.success,l()}):l()):e.innerHTML=`<h1 style="color:white;text-align:center;margin-top:50px;">Error: Servidor no conectado.</h1>`;function l(){t===`host`?u():v()}function u(){if(!r){e.innerHTML=`<div class="host-container"><h2 class="text-center" style="color:white;margin:auto;">Creando Sala...</h2></div>`;return}switch(r.state){case`LOBBY`:return d();case`PREPARE_QUESTION`:return f();case`QUESTION`:return p();case`REVEAL`:return m();case`LEADERBOARD`:return h();case`PHASE2_TRANSITION`:return g();case`END`:return _();default:return d()}}function d(){let t=Object.keys(r.players).length,n=r.groups.map(e=>{let t=Object.values(r.players).filter(t=>Number(t.groupId)===e.id),n=t.map(e=>`<div>${e.avatar} ${e.name}</div>`).join(``);return`<div class="group-card">
                  <div class="group-title">${e.name} (${t.length}/6)</div>
                  <div class="player-list">${n}</div>
                </div>`}).join(``);e.innerHTML=`
      <div class="host-container slide-up">
        <div class="top-bar">
            <h2>La Gran Guerra</h2>
            <div class="badge speaker-badge" style="margin:0; font-size:1.5rem;">Jugadores: ${t}</div>
        </div>
        <div class="room-pin-text">PIN DE LA SALA</div>
        <div class="room-code-huge">${r.id}</div>
        
        <div class="lobby-groups">
            ${n}
        </div>
        
        <div class="host-controls">
            <button class="btn-primary btn-large" onclick="startGame()" ${t===0?`disabled`:``}>
                INICIAR JUEGO
            </button>
        </div>
      </div>
    `}function f(){i&&(e.innerHTML=`
      <div class="host-container slide-up" style="justify-content:center; align-items:center;">
        <div class="category-badge">Pregunta ${r?r.currentQuestion+1:`?`} — ${i.category}</div>
        <h1 class="question-title" style="margin-top:2rem;">${i.text}</h1>
        <p style="color:var(--text-muted); font-size:2rem; margin-top:2rem;">Prepárense para responder...</p>
        <div class="host-timer" id="host-timer-num">${o}</div>
      </div>
    `)}function p(){if(!i||!i.options)return;let t=``;t=i.tipo===`imagen`?i.options.map((e,t)=>`
            <div class="answer-box color-${t}" style="padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:center; position:relative;">
                <div style="position:absolute; top:15px; left:15px; background:rgba(0,0,0,0.8); padding:5px 15px; border-radius:8px; z-index:2; font-size:1.8rem;">${[`▲`,`◆`,`●`,`■`][t]}</div>
                <img src="${e}" style="width:100%; height:250px; object-fit:cover;" />
            </div>
        `).join(``):`
            <div class="answer-box color-0">▲ ${i.options[0]}</div>
            <div class="answer-box color-1">◆ ${i.options[1]}</div>
            <div class="answer-box color-2">● ${i.options[2]}</div>
            <div class="answer-box color-3">■ ${i.options[3]}</div>
        `,e.innerHTML=`
      <div class="host-container">
        <h1 class="question-title">${i.text}</h1>
        <div class="host-timer" id="host-timer-num">${o}</div>
        <div class="answer-grid">
            ${t}
        </div>
      </div>
    `}function m(){if(!i||!a)return;let t=r?Object.values(r.players).filter(e=>!e.isEliminated):[],n=t.filter(e=>e.currentAnswer===a.correctIndex).length,o=t.filter(e=>e.currentAnswer!==null).length,s=``;s=i.tipo===`imagen`?i.options.map((e,t)=>`
            <div class="answer-box color-${t} ${t===a.correctIndex?``:`dimmed`}" style="padding:0; overflow:hidden; display:flex; flex-direction:column; justify-content:center; position:relative;">
                <div style="position:absolute; top:15px; left:15px; background:rgba(0,0,0,0.8); padding:5px 15px; border-radius:8px; z-index:2; font-size:1.8rem;">${[`▲`,`◆`,`●`,`■`][t]}</div>
                <img src="${e}" style="width:100%; height:250px; object-fit:cover;" />
            </div>
        `).join(``):i.options.map((e,t)=>`
            <div class="answer-box color-${t} ${t===a.correctIndex?``:`dimmed`}">
                ${[`▲`,`◆`,`●`,`■`][t]} ${e}
            </div>
        `).join(``),e.innerHTML=`
      <div class="host-container slide-up">
        <h1 class="question-title">${i.text}</h1>
        <div style="text-align:center; margin-bottom: 1rem;">
            <div class="badge speaker-badge">✅ ${n}/${o} acertaron</div>
        </div>
        <div class="answer-grid">
            ${s}
        </div>
        <div class="box-glass p-3 explain-box" style="max-width:1000px; margin: 0 auto; text-align:center; cursor:pointer;" onclick="expandExplanation()">
            <h3>Explicación Teórica <span style="font-size:0.8rem; color:var(--text-muted);">(click para expandir)</span></h3>
            <p>${a.explicacion}</p>
        </div>
        <div id="explain-overlay" class="explain-overlay hidden" onclick="closeExplanation(event)">
            <div class="explain-modal" onclick="event.stopPropagation()">
                <button class="explain-close" onclick="closeExplanation(event)">✕</button>
                <h2 style="color:var(--primary); margin-bottom:1.5rem;">Explicación Teórica</h2>
                <p style="font-size:1.4rem; line-height:1.8;">${a.explicacion}</p>
            </div>
        </div>
        <div class="host-controls">
            <button class="btn-primary" onclick="nextPhase()">Siguiente ›</button>
        </div>
      </div>
    `}function h(){let t=Object.values(r.players),n=[...t].sort((e,t)=>t.score-e.score).slice(0,10),i=r.groups.map(e=>{let n=t.filter(t=>!t.isEliminated&&Number(t.groupId)===e.id);return n.length===0?null:n.sort((e,t)=>t.score-e.score)[0]}).filter(e=>e!==null),a=[`#e63946`,`#f4a261`,`#2a9d8f`,`#e9c46a`,`#8338ec`,`#ff006e`];e.innerHTML=`
      <div class="host-container slide-up" style="overflow-y:auto; padding: 2rem 0;">
        <h2 class="section-title text-center" style="margin-bottom:1rem; font-size:2rem;">Líderes de Bloque</h2>
        <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap; margin-bottom: 2rem; max-width: 1200px; margin-left:auto; margin-right:auto;">
            ${i.map(e=>`
                <div class="box-glass text-center" style="padding:1rem; border-bottom: 4px solid ${a[(Number(e.groupId)-1)%6]}; min-width: 160px;">
                    <div style="font-size:2.5rem;">${e.avatar}</div>
                    <div style="font-weight:bold; margin:0.5rem 0; font-size: 1.2rem;">${e.name}</div>
                    <div style="color:var(--text-muted); font-size: 1.1rem;">${e.score} Pts</div>
                </div>
            `).join(``)}
        </div>

        <h2 class="section-title text-center" style="margin-bottom:1rem; font-size:2rem;">Ranking Global</h2>
        <div class="box-glass" style="max-width:800px; margin:0 auto; width:100%; padding:2rem;">
            ${n.map((e,t)=>`
                <div class="rank-item ${e.isEliminated?`eliminated`:``}" style="border-left: 6px solid ${a[(Number(e.groupId)-1)%6]}; padding-left: 1rem;">
                    <div style="display:flex; align-items:center; gap:1rem;">
                        <span style="font-size:1.5rem; font-weight:bold; color:var(--primary)">#${t+1}</span>
                        <span style="font-size:1.5rem;">${e.avatar} ${e.name} 
                            ${e.isEliminated?`<small><i>(Eliminado)</i></small>`:``}
                        </span>
                    </div>
                    <div style="font-size:1.5rem; font-weight:bold;">${e.score} Pts ${e.streak>=2?` <span style="color:#d89e00">🔥x${e.streak}</span>`:``}</div>
                </div>
            `).join(``)}
        </div>
        <div class="host-controls" style="margin-top:2rem;">
            <button class="btn-primary" onclick="nextPhase()">Siguiente ›</button>
        </div>
      </div>
    `}function g(){e.innerHTML=`
      <div class="host-container slide-up" style="justify-content:center; align-items:center;">
        <h1 class="room-code-huge" style="font-size:4rem; color:#d89e00;">CRISIS Y RESOLUCIÓN FINAL</h1>
        <p style="font-size:2rem; margin-top:2rem;color:white;text-align:center;">Sólo han sobrevivido las potencias líderes de cada imperio.</p>
        <p style="font-size:1.5rem; color:var(--text-muted); margin-top:1rem;">Prepárense para la última fase...</p>
      </div>
    `}function _(){let t=Object.values(r.players),n=t.filter(e=>!e.isEliminated);n.length===0&&(n=t);let i=n.sort((e,t)=>t.score-e.score)[0],a=[...n].sort((e,t)=>t.score-e.score).slice(0,3);e.innerHTML=`
      <div class="host-container slide-up" style="justify-content:center; align-items:center;">
        <h2 class="section-title">La Gran Guerra ha finalizado</h2>
        ${i?`
            <div class="box-glass text-center" style="padding: 3rem; margin-top:2rem; border-color:var(--primary);">
                <div style="font-size:5rem;">🏆</div>
                <h1 style="font-size:3rem; margin: 1rem 0;">${i.avatar} ${i.name}</h1>
                <p style="font-size:1.5rem; color:var(--text-muted);">Victoria absoluta con ${i.score} Puntos</p>
            </div>
            ${a.length>1?`
            <div style="display:flex; gap:1rem; margin-top:2rem; justify-content:center; flex-wrap:wrap;">
                ${a.map((e,t)=>`
                    <div class="box-glass text-center" style="padding:1.5rem; min-width:150px;">
                        <div style="font-size:2rem;">${[`🥇`,`🥈`,`🥉`][t]}</div>
                        <div style="font-weight:bold; margin:0.5rem 0;">${e.avatar} ${e.name}</div>
                        <div style="color:var(--text-muted);">${e.score} Pts</div>
                    </div>
                `).join(``)}
            </div>
            `:``}
        `:`
            <div class="box-glass text-center" style="padding: 4rem; margin-top:2rem;">
                <h1 style="font-size:2rem;">Ningún imperio logró la victoria.</h1>
            </div>
        `}
      </div>
    `}window.startGame=()=>{n.emit(`startGame`,r.id)},window.nextPhase=()=>{n.emit(`nextPhase`,r.id)},window.expandExplanation=()=>{let e=document.getElementById(`explain-overlay`);e&&e.classList.remove(`hidden`)},window.closeExplanation=e=>{e.stopPropagation();let t=document.getElementById(`explain-overlay`);t&&t.classList.add(`hidden`)};function v(){if(!s)return y();if(s.isEliminated&&r&&r.state!==`END`){e.innerHTML=`<div class="mobile-container"><div class="result-screen lose"><h1>💀 Tratado de Paz forzado</h1><p>Tu imperio ha sido vencido y quedaste fuera de la fase final.</p><p style="margin-top:1rem; color:var(--text-muted);">Observa la pantalla principal.</p></div></div>`;return}if(!r)return b(`Sincronizando pantalla...`);switch(r.state){case`LOBBY`:return x();case`PREPARE_QUESTION`:return b(`¡Prepárate! Mira la pantalla del frente...`);case`QUESTION`:return S();case`REVEAL`:return C();case`LEADERBOARD`:return w();case`PHASE2_TRANSITION`:return b(`¡Los campeones avanzan a la Final!`);case`END`:return T();default:return y()}}function y(){e.innerHTML=`
      <div class="mobile-container slide-up">
        <div class="mobile-form box-glass p-3">
            <h2 class="text-center" style="color:var(--primary)">Unirse al Juego</h2>
            <input type="text" id="j-code" class="mobile-input" placeholder="PIN de la Sala" style="text-transform:uppercase; text-align:center; font-weight:bold; letter-spacing:3px;" maxlength="5" oninput="checkJoinFields()">
            <input type="text" id="j-name" class="mobile-input" placeholder="Tu Nombre" maxlength="15" oninput="checkJoinFields()">
            <select id="j-avatar" class="mobile-select">
                <option value="🦊">🦊 Zorro</option>
                <option value="🦁">🦁 León</option>
                <option value="🦉">🦉 Búho</option>
                <option value="🔨">🔨 Martillo</option>
                <option value="📚">📚 Libro</option>
                <option value="✊">✊ Lucha</option>
                <option value="🕊️">🕊️ Paz</option>
                <option value="🎭">🎭 Máscara</option>
                <option value="🧠">🧠 Intelecto</option>
                <option value="⚡">⚡ Rayo</option>
            </select>
            <select id="j-group" class="mobile-select">
                <option value="1">Reino Unido</option>
                <option value="2">Imperio Alemán</option>
                <option value="3">Francia</option>
                <option value="4">Imperio Austro-Húngaro</option>
                <option value="5">Imperio Ruso</option>
                <option value="6">Imperio Otomano</option>
            </select>
            <button class="btn-primary" id="btn-entrar" onclick="joinRoom()" style="margin-top:1rem; transition: all 0.3s;">Entrar</button>
        </div>
      </div>
    `}window.checkJoinFields=()=>{let e=document.getElementById(`j-code`).value.trim(),t=document.getElementById(`j-name`).value.trim(),n=document.getElementById(`btn-entrar`);e.length===5&&t.length>0?n.classList.add(`ready-glow`):n.classList.remove(`ready-glow`)};function b(t){e.innerHTML=`
        <div class="mobile-container slide-up">
            <div class="status-wait">
                <div style="font-size:3rem; margin-bottom:1rem;">⏳</div>
                <div>${t}</div>
            </div>
            <div style="margin-top:1.5rem; text-align:center; color:var(--primary); font-weight:bold;">
                 Tu Puntaje: ${s?s.score:0} Pts
                 ${s&&s.streak>=2?`<br><span style="color:#d89e00">🔥 Racha x${s.streak}</span>`:``}
            </div>
        </div>
    `}function x(){b(`¡Estás dentro!<p>Aguardando confirmación del Host...</p>`)}function S(){if(!s)return;if(s.currentAnswer!==null)return b(`¡Respuesta registrada!<br>Aguardando...`);let t=s,n=t.abilities&&t.abilities.protector,r=t.abilities&&t.abilities.fiftyfifty,a=t.abilities&&t.abilities.double,c=t.roundAbilities&&t.roundAbilities.protector,l=t.roundAbilities&&t.roundAbilities.fiftyfifty,u=t.roundAbilities&&t.roundAbilities.double,d=`<button class="ability-btn ${!n&&!c?`consumed`:``} ${c?`active-power`:``}" onclick="useAbility('protector')" ${n?``:`disabled`}>🛡️ Racha</button>`,f=`<button class="ability-btn ${!r&&!l?`consumed`:``} ${l?`active-power`:``}" onclick="useAbility('fiftyfifty')" ${r?``:`disabled`}>⚖️ 50/50</button>`,p=`<button class="ability-btn ${!a&&!u?`consumed`:``} ${u?`active-power`:``}" onclick="useAbility('double')" ${a?``:`disabled`}>⚔️ x2</button>`,m=s.fiftyFiftyMask||[],h=``;h=i.tipo===`imagen`&&i.options?[0,1,2,3].map(e=>`
            <button class="mobile-answer-btn color-${e} ${m.includes(e)?`erased`:``}" onclick="submitAnswer(${e})" ${m.includes(e)?`disabled`:``} style="padding:0; overflow:hidden; position:relative;">
                <img src="${i.options[e]}" style="width:100%; height:100%; object-fit:cover;" />
                <div style="position:absolute; top:5px; left:5px; background:rgba(0,0,0,0.5); padding:2px 5px; border-radius:5px; color:white; font-size:1.2rem;">${[`▲`,`◆`,`●`,`■`][e]}</div>
            </button>
        `).join(``):[0,1,2,3].map(e=>`
            <button class="mobile-answer-btn color-${e} ${m.includes(e)?`erased`:``}" onclick="submitAnswer(${e})" ${m.includes(e)?`disabled`:``}></button>
        `).join(``),e.innerHTML=`
      <div class="mobile-container">
        
        <div style="display:flex; justify-content:space-between; gap:0.5rem; margin-bottom:1rem;">
            ${d}
            ${f}
            ${p}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
           <span style="color:var(--primary); font-weight:bold;">${s.score} Pts</span>
           <div style="font-weight:bold; font-size:1.5rem;" id="mob-timer-num">${o}</div>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem; height:65vh;">
            ${h}
        </div>
      </div>
    `}function C(){if(!a||!s)return;let t=a.correctIndex===s.currentAnswer,n=s.lastScoreChange>=0;e.innerHTML=`
        <div class="mobile-container slide-up">
            <div class="result-screen ${t?`win`:`lose`}">
                <h1 style="font-size:3rem; margin-bottom:1rem;">${t?`¡Exacto!`:`¡Error!`}</h1>
                <p style="font-size:1.5rem;">Total: ${s.score} Puntos</p>
                <div style="margin-top:2rem; font-size:1.2rem; background: rgba(0,0,0,0.3); padding:1rem; border-radius:10px;">
                    ${n?`+`:``}${s.lastScoreChange} Puntos
                </div>
                ${s.streak>=2?`<div style="margin-top:1rem; color:#d89e00; font-size:1.3rem;">🔥 Racha x${s.streak}</div>`:``}
            </div>
        </div>
    `}function w(){if(!r||!s)return b(`Cargando ranking...`);e.innerHTML=`
        <div class="mobile-container slide-up">
            <div class="status-wait">
                <div style="font-size:3rem; margin-bottom:1rem;">📊</div>
                <div>Tu Posición: <span style="color:var(--primary); font-size:2rem;">#${[...Object.values(r.players)].sort((e,t)=>t.score-e.score).findIndex(e=>e.sessionId===s.sessionId)+1}</span></div>
                <div style="margin-top:1rem; font-size:2rem; color:var(--primary); font-weight:bold;">${s.score} Pts</div>
                ${s.streak>=2?`<div style="margin-top:0.5rem; color:#d89e00;">🔥 Racha x${s.streak}</div>`:``}
                <p>Mira la pantalla del frente para ver el ranking completo.</p>
            </div>
        </div>
    `}function T(){sessionStorage.removeItem(`historia_session`),e.innerHTML=`
        <div class="mobile-container slide-up">
            <div class="status-wait">
                <div style="font-size:4rem; margin-bottom:1rem;">🏁</div>
                <div>Fin de la Gran Guerra</div>
                <p style="margin-top:1rem; font-size:1.3rem;">Tu puntaje final: <strong style="color:var(--primary);">${s?s.score:0} Pts</strong></p>
                <p>Observa la pantalla principal para ver al imperio vencedor de la Gran Guerra.</p>
            </div>
        </div>
    `}window.joinRoom=()=>{let e=document.getElementById(`j-code`).value.toUpperCase().trim(),t=document.getElementById(`j-name`).value.trim(),r=document.getElementById(`j-avatar`).value,i=document.getElementById(`j-group`).value;if(!e||!t)return alert(`Completa todos los campos.`);if(e.length<5)return alert(`El PIN debe tener 5 letras.`);let a=Math.random().toString(36).substr(2,9);n.emit(`joinRoom`,{roomId:e,name:t,avatar:r,groupId:i,sessionId:a},t=>{t.success?(s=t.player,sessionStorage.setItem(`historia_session`,JSON.stringify({roomId:e,sessionId:a})),l()):alert(t.message||`Error al unirse.`)})},window.useAbility=e=>{!r||!s||s.currentAnswer===null&&(!s.abilities||!s.abilities[e]||n.emit(`activateAbility`,{roomId:r.id,sessionId:s.sessionId,abilityName:e},t=>{t&&t.success&&(s.abilities[e]=!1,s.roundAbilities||={},s.roundAbilities[e]=!0,t.disable&&(s.fiftyFiftyMask=t.disable),l())}))},window.submitAnswer=e=>{!r||!s||s.currentAnswer===null&&((s.fiftyFiftyMask||[]).includes(e)||n.emit(`submitAnswer`,{roomId:r.id,sessionId:s.sessionId,answerIndex:e,timeRemaining:o},t=>{t&&t.success&&(s.currentAnswer=e,l())}))};