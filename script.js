const GATES = [
      {
        id: "and",
        name: "AND",
        inputs: 2,
        expr: "Q = A · B",
        description: "Outputs 1 only when both A and B are 1. Think of two switches in series: electricity only gets through if both are closed.",
        fn: (a, b) => (a & b),
        hasBubble: false,
        symbolPath: "M 136 42 L 170 42 A 38 38 0 0 1 170 118 L 136 118 Z",
        wireInAEnd: 136,
        wireInBEnd: 136,
        wireOutStart: 208
      },
      {
        id: "or",
        name: "OR",
        inputs: 2,
        expr: "Q = A + B",
        description: "Outputs 1 when at least one input is 1. If either A or B (or both) are turned on, the output turns on.",
        fn: (a, b) => (a | b),
        hasBubble: false,
        symbolPath: "M 132 42 Q 152 80 132 118 L 160 118 Q 194 118 212 80 Q 194 42 160 42 Z",
        wireInAEnd: 141,
        wireInBEnd: 141,
        wireOutStart: 212
      },
      {
        id: "not",
        name: "NOT",
        inputs: 1,
        expr: "Q = ¬A",
        description: "The simplest gate, also called an inverter. It takes a single input and always outputs the exact opposite value.",
        fn: (a) => (a ? 0 : 1),
        hasBubble: true,
        bubbleX: 209,
        symbolPath: "M 140 46 L 140 114 L 200 80 Z",
        wireInAEnd: 140,
        wireOutStart: 217
      },
      {
        id: "nand",
        name: "NAND",
        inputs: 2,
        expr: "Q = ¬(A · B)",
        description: "Short for NOT-AND. It outputs 1 in every case except when both inputs are 1. Modern computer memory is largely built from NAND gates.",
        fn: (a, b) => ((a & b) ? 0 : 1),
        hasBubble: true,
        bubbleX: 214,
        symbolPath: "M 134 42 L 168 42 A 38 38 0 0 1 168 118 L 134 118 Z",
        wireInAEnd: 134,
        wireInBEnd: 134,
        wireOutStart: 222
      },
      {
        id: "nor",
        name: "NOR",
        inputs: 2,
        expr: "Q = ¬(A + B)",
        description: "Short for NOT-OR. It outputs 1 only when both A and B are 0. If either input switches on, the output drops to 0.",
        fn: (a, b) => ((a | b) ? 0 : 1),
        hasBubble: true,
        bubbleX: 218,
        symbolPath: "M 130 42 Q 150 80 130 118 L 158 118 Q 192 118 210 80 Q 192 42 158 42 Z",
        wireInAEnd: 139,
        wireInBEnd: 139,
        wireOutStart: 226
      },
      {
        id: "xor",
        name: "XOR",
        inputs: 2,
        expr: "Q = A ⊕ B",
        description: "Exclusive OR. Outputs 1 only when the two inputs are different—one is 0 and the other is 1. Computers use XOR to add binary numbers.",
        fn: (a, b) => (a ^ b),
        hasBubble: false,
        extraArc: "M 122 42 Q 142 80 122 118",
        symbolPath: "M 134 42 Q 154 80 134 118 L 162 118 Q 196 118 214 80 Q 196 42 162 42 Z",
        wireInAEnd: 132,
        wireInBEnd: 132,
        wireOutStart: 214
      },
      {
        id: "xnor",
        name: "XNOR",
        inputs: 2,
        expr: "Q = ¬(A ⊕ B)",
        description: "Short for NOT-XOR. Outputs 1 when both inputs match—either both 0 or both 1. You can think of it as an equality checker.",
        fn: (a, b) => ((a ^ b) ? 0 : 1),
        hasBubble: true,
        bubbleX: 220,
        extraArc: "M 120 42 Q 140 80 120 118",
        symbolPath: "M 132 42 Q 152 80 132 118 L 160 118 Q 194 118 212 80 Q 194 42 160 42 Z",
        wireInAEnd: 130,
        wireInBEnd: 130,
        wireOutStart: 228
      }
    ];

    const GATE_MAP = Object.fromEntries(GATES.map((g) => [g.id, g]));
    const gateState = {};
    GATES.forEach((g) => {
      gateState[g.id] = { a: 0, b: 0 };
    });
    function buildCircuitSVG(gate, state, prefix) {
      const a = state.a;
      const b = state.b;
      const out = gate.inputs === 1 ? gate.fn(a) : gate.fn(a, b);
      const highClass = (val) => (val ? "is-high" : "");
      const nodeFill = (val) => (val ? "#0d261e" : "#11161d");
      const nodeStroke = (val) => (val ? "#10b981" : "#3a4554");
      const textFill = (val) => (val ? "#34d399" : "#8b949e");
      let wiresHtml = "";
      let nodesHtml = "";
      if (gate.inputs === 1) {
        wiresHtml = `
          <path d="M 68 80 L ${gate.wireInAEnd} 80" class="wire-base ${highClass(a)}" data-wire="a"></path>
          <path d="M 68 80 L ${gate.wireInAEnd} 80" class="wire-flow ${highClass(a)}" data-flow="a"></path>
        `;
        nodesHtml = `
          <g class="svg-switch-group" role="button" tabindex="0" aria-label="Toggle input A" data-prefix="${prefix}" data-input="a">
            <rect x="28" y="61" width="40" height="38" rx="6" class="svg-switch-box" fill="${nodeFill(a)}" stroke="${nodeStroke(a)}" stroke-width="1.8" data-box="a"></rect>
            <text x="48" y="80" class="svg-node-text" fill="${textFill(a)}" data-txt="a">${a}</text>
            <text x="48" y="114" class="svg-node-sub">IN A</text>
          </g>
        `;
      } else {
        wiresHtml = `
          <path d="M 68 58 L ${gate.wireInAEnd} 58" class="wire-base ${highClass(a)}" data-wire="a"></path>
          <path d="M 68 58 L ${gate.wireInAEnd} 58" class="wire-flow ${highClass(a)}" data-flow="a"></path>
          <path d="M 68 102 L ${gate.wireInBEnd} 102" class="wire-base ${highClass(b)}" data-wire="b"></path>
          <path d="M 68 102 L ${gate.wireInBEnd} 102" class="wire-flow ${highClass(b)}" data-flow="b"></path>
        `;
        nodesHtml = `
          <g class="svg-switch-group" role="button" tabindex="0" aria-label="Toggle input A" data-prefix="${prefix}" data-input="a">
            <rect x="28" y="39" width="40" height="38" rx="6" class="svg-switch-box" fill="${nodeFill(a)}" stroke="${nodeStroke(a)}" stroke-width="1.8" data-box="a"></rect>
            <text x="48" y="58" class="svg-node-text" fill="${textFill(a)}" data-txt="a">${a}</text>
            <text x="16" y="62" class="svg-node-sub">A</text>
          </g>
          <g class="svg-switch-group" role="button" tabindex="0" aria-label="Toggle input B" data-prefix="${prefix}" data-input="b">
            <rect x="28" y="83" width="40" height="38" rx="6" class="svg-switch-box" fill="${nodeFill(b)}" stroke="${nodeStroke(b)}" stroke-width="1.8" data-box="b"></rect>
            <text x="48" y="102" class="svg-node-text" fill="${textFill(b)}" data-txt="b">${b}</text>
            <text x="16" y="106" class="svg-node-sub">B</text>
          </g>
        `;
      }

      const extraArc = gate.extraArc
        ? `<path d="${gate.extraArc}" fill="none" stroke="var(--text-primary)" stroke-width="2.2" stroke-linecap="round"></path>`
        : "";

      const bubble = gate.hasBubble
        ? `<circle cx="${gate.bubbleX}" cy="80" r="6.5" class="gate-symbol-shape ${highClass(out)}" data-sym="bubble"></circle>`
        : "";

      return `
        <svg class="circuit-svg" viewBox="0 0 360 156" role="img" aria-label="${gate.name} gate logic circuit diagram">
          ${wiresHtml}
          <path d="M ${gate.wireOutStart} 80 L 292 80" class="wire-base ${highClass(out)}" data-wire="out"></path>
          <path d="M ${gate.wireOutStart} 80 L 292 80" class="wire-flow ${highClass(out)}" data-flow="out"></path>

          ${extraArc}
          <path d="${gate.symbolPath}" class="gate-symbol-shape ${highClass(out)}" data-sym="body"></path>
          ${bubble}
          <text x="${gate.inputs === 1 ? 161 : 172}" y="80" class="gate-symbol-label">${gate.name}</text>
          ${nodesHtml}
          <g aria-label="Output Q">
            <circle cx="312" cy="80" r="20" fill="${nodeFill(out)}" stroke="${nodeStroke(out)}" stroke-width="2" data-box="out"></circle>
            <text x="312" y="80" class="svg-node-text" fill="${textFill(out)}" data-txt="out">${out}</text>
            <text x="312" y="114" class="svg-node-sub">OUT Q</text>
          </g>
        </svg>
      `;
    }
    function syncCircuitUI(rootEl, gate, state) {
      const a = state.a;
      const b = state.b;
      const out = gate.inputs === 1 ? gate.fn(a) : gate.fn(a, b);
      const updateSignal = (key, val) => {
        const wire = rootEl.querySelector(`[data-wire="${key}"]`);
        const flow = rootEl.querySelector(`[data-flow="${key}"]`);
        const box = rootEl.querySelector(`[data-box="${key}"]`);
        const txt = rootEl.querySelector(`[data-txt="${key}"]`);
        if (wire) wire.classList.toggle("is-high", Boolean(val));
        if (flow) flow.classList.toggle("is-high", Boolean(val));
        if (box) {
          box.setAttribute("fill", val ? "#0d261e" : "#11161d");
          box.setAttribute("stroke", val ? "#10b981" : "#3a4554");
        }
        if (txt) {
          txt.textContent = val;
          txt.setAttribute("fill", val ? "#34d399" : "#8b949e");
        }
      };

      updateSignal("a", a);
      if (gate.inputs === 2) updateSignal("b", b);
      updateSignal("out", out);

      const body = rootEl.querySelector('[data-sym="body"]');
      const bubble = rootEl.querySelector('[data-sym="bubble"]');
      if (body) body.classList.toggle("is-high", Boolean(out));
      if (bubble) bubble.classList.toggle("is-high", Boolean(out));
      rootEl.querySelectorAll("[data-btn-input]").forEach((btn) => {
        const inp = btn.dataset.btnInput;
        const val = state[inp];
        btn.classList.toggle("is-high", Boolean(val));
        btn.setAttribute("aria-pressed", String(Boolean(val)));
        const valSpan = btn.querySelector(".toggle-val");
        if (valSpan) valSpan.textContent = val;
      });
      const readout = rootEl.querySelector(".output-readout");
      if (readout) {
        readout.classList.toggle("is-high", Boolean(out));
        const valSpan = readout.querySelector(".out-val");
        if (valSpan) valSpan.textContent = out;
      }
      rootEl.querySelectorAll("tbody tr").forEach((row) => {
        const ra = Number(row.dataset.a);
        const isMatch = gate.inputs === 1
          ? ra === a
          : ra === a && Number(row.dataset.b) === b;
        row.classList.toggle("is-active", isMatch);
      });
    }
    function renderGates() {
      const container = document.getElementById("gates-container");

      GATES.forEach((gate) => {
        const state = gateState[gate.id];
        const out = gate.inputs === 1 ? gate.fn(state.a) : gate.fn(state.a, state.b);

        const combos = gate.inputs === 1
          ? [[0], [1]]
          : [[0, 0], [0, 1], [1, 0], [1, 1]];

        const rowsHtml = combos.map((combo) => {
          const a = combo[0];
          const b = gate.inputs === 2 ? combo[1] : null;
          const res = gate.inputs === 1 ? gate.fn(a) : gate.fn(a, b);
          const isActive = gate.inputs === 1 ? a === state.a : (a === state.a && b === state.b);

          return `
            <tr data-a="${a}" ${gate.inputs === 2 ? `data-b="${b}"` : ""} class="${isActive ? "is-active" : ""}" title="Click to set inputs">
              <td class="${a ? "val-1" : ""}">${a}</td>
              ${gate.inputs === 2 ? `<td class="${b ? "val-1" : ""}">${b}</td>` : ""}
              <td class="col-out ${res ? "val-1" : ""}">${res}</td>
            </tr>
          `;
        }).join("");

        const section = document.createElement("section");
        section.id = `gate-${gate.id}`;
        section.className = "gate-section";
        section.setAttribute("aria-labelledby", `heading-${gate.id}`);

        section.innerHTML = `
          <div class="gate-header">
            <div>
              <div class="gate-title-group">
                <span id="heading-${gate.id}" class="gate-badge">${gate.name}</span>
                <span class="gate-expr">${gate.expr}</span>
              </div>
              <p class="gate-desc">${gate.description}</p>
            </div>
          </div>

          <div class="workbench-grid">
            <div class="circuit-panel">
              ${buildCircuitSVG(gate, state, gate.id)}
              <div class="io-controls">
                <div class="switch-group">
                  <button type="button" class="toggle-btn ${state.a ? "is-high" : ""}" data-btn-input="a" aria-pressed="${Boolean(state.a)}">
                    <span class="toggle-pip" aria-hidden="true"></span>
                    <span>Input A</span>
                    <span class="toggle-val">${state.a}</span>
                  </button>
                  ${gate.inputs === 2 ? `
                  <button type="button" class="toggle-btn ${state.b ? "is-high" : ""}" data-btn-input="b" aria-pressed="${Boolean(state.b)}">
                    <span class="toggle-pip" aria-hidden="true"></span>
                    <span>Input B</span>
                    <span class="toggle-val">${state.b}</span>
                  </button>` : ""}
                </div>
                <div class="output-readout ${out ? "is-high" : ""}">
                  <span>Output Q:</span>
                  <span class="out-val">${out}</span>
                </div>
              </div>
            </div>

            <div class="table-panel">
              <div class="table-caption">
                <span>Truth Table</span>
                <span class="table-hint">Click row to test</span>
              </div>
              <table class="truth-table" aria-label="${gate.name} truth table">
                <thead>
                  <tr>
                    <th scope="col">A</th>
                    ${gate.inputs === 2 ? `<th scope="col">B</th>` : ""}
                    <th scope="col" class="col-out">Q</th>
                  </tr>
                </thead>
                <tbody>
                  ${rowsHtml}
                </tbody>
              </table>
            </div>
          </div>
        `;

        section.querySelectorAll("[data-btn-input]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const key = btn.dataset.btnInput;
            state[key] = state[key] ? 0 : 1;
            syncCircuitUI(section, gate, state);
          });
        });

        section.querySelectorAll(".svg-switch-group").forEach((svgBtn) => {
          const toggle = () => {
            const key = svgBtn.dataset.input;
            state[key] = state[key] ? 0 : 1;
            syncCircuitUI(section, gate, state);
          };
          svgBtn.addEventListener("click", toggle);
          svgBtn.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle();
            }
          });
        });

        section.querySelectorAll("tbody tr").forEach((row) => {
          row.addEventListener("click", () => {
            state.a = Number(row.dataset.a);
            if (gate.inputs === 2) state.b = Number(row.dataset.b);
            syncCircuitUI(section, gate, state);
          });
        });

        container.appendChild(section);
      });
    }
    renderGates();