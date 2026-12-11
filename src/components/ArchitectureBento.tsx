import { Cpu, Monitor, ArrowUpRight, Check, Zap, Boxes, Recycle } from 'lucide-react';
import { WasmIcon } from './WasmIcon';

export const ArchitectureBento = () => {
  return (
    <section id="architecture" className="bento-section-dense">
      <div className="container">
        <div className="section-header-dense">
          <div className="section-label">
            <span className="mono-idx">[03]</span>
            <span className="mono-title">VISUAL_ARCHITECTURE_BENTO</span>
          </div>
          <h2>Engineered for Raw Speed</h2>
          <p className="section-sub-dense">
            Replacing 40 years of monolithic single-threaded C code with modular Rust crates,
            a GPU compositor on its own render thread, and experimental opt-in parallel Lisp threads.
          </p>
        </div>

        <div className="bento-dense-grid">
          {/* Crates Pipeline & Packaging */}
          <div className="bento-dense-card card-span-12">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">ARCHITECTURE</span>
                <span className="crate-name">rust_crate_pipeline</span>
              </div>
              <span className="card-status-flag">35 CRATES</span>
            </div>

            <h3>Modular Rust Crates</h3>
            <p className="card-desc">
              A Cargo workspace with enforced boundaries: a self-contained Elisp runtime,
              a Rust layout engine replacing xdisp.c, and a wgpu compositor on its own thread.
            </p>

            <div className="crate-threads">
              <div className="thread-panel">
                <div className="thread-panel-head">
                  <Monitor size={13} className="thread-icon" />
                  <span>render_thread</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neomacs-display-protocol</span>
                  <span className="thread-crate-desc">shared wire types · glyph buffers</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neomacs-renderer-wgpu</span>
                  <span className="thread-crate-desc">glyph atlas · image cache · shaders</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neomacs-display-runtime</span>
                  <span className="thread-crate-desc">winit · compositor · presentations</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neomacs-webview</span>
                  <span className="thread-crate-desc">cross-platform webview backends</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neomacs-video</span>
                  <span className="thread-crate-desc">GPU-resident video playback</span>
                </div>
              </div>

              <div className="thread-channel">
                <span className="channel-label">FrameGlyphBuffer</span>
                <span className="channel-arrow">←</span>
                <span className="channel-note">crossbeam</span>
                <span className="channel-arrow">→</span>
                <span className="channel-label">InputEvent</span>
              </div>

              <div className="thread-panel">
                <div className="thread-panel-head">
                  <Cpu size={13} className="thread-icon" />
                  <span>emacs_thread</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neovm-core</span>
                  <span className="thread-crate-desc">buffers · windows · frames · subrs</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neovm-eval</span>
                  <span className="thread-crate-desc">evaluator · bytecode VM · JIT</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neovm-value</span>
                  <span className="thread-crate-desc">tagged values · heap · concurrent GC</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neovm-worker</span>
                  <span className="thread-crate-desc">opt-in preemptive Lisp threads</span>
                </div>
                <div className="thread-crate">
                  <span className="thread-crate-name">neomacs-layout-engine</span>
                  <span className="thread-crate-desc">xdisp.c replacement · bidi · glyphs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: 100% Elisp Ecosystem */}
          <div className="bento-dense-card card-span-4">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">COMPAT</span>
                <span className="crate-name">elisp_abi_v31</span>
              </div>
              <span className="card-status-flag flag-cyan">AIMING 100%</span>
            </div>
            <h3>Aiming for Full GNU Compatibility</h3>
            <p className="card-desc">
              Neomacs aims to be 100% compatible with GNU Emacs — the same Elisp
              semantics, packages, and configs, with no emulation layer. It is
              alpha, so gaps are treated as bugs.
            </p>
            <div className="package-chips-grid">
              <div className="pkg-chip"><Check size={11} className="chk" /> Magit</div>
              <div className="pkg-chip"><Check size={11} className="chk" /> Org Mode</div>
              <div className="pkg-chip"><Check size={11} className="chk" /> LSP Mode</div>
              <div className="pkg-chip"><Check size={11} className="chk" /> Tree-Sitter</div>
              <div className="pkg-chip"><Check size={11} className="chk" /> Evil Mode</div>
              <div className="pkg-chip"><Check size={11} className="chk" /> mu4e & ERC</div>
            </div>
          </div>

          {/* Card 4: Shaders & Liquid Motion */}
          <div className="bento-dense-card card-span-4">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">SHADERS</span>
                <span className="crate-name">wgpu_fx_pipeline</span>
              </div>
              <span className="card-status-flag">21 SCROLL FX</span>
            </div>
            <h3>Liquid Animations & Shaders</h3>
            <p className="card-desc">
              Hardware-accelerated kinetic scroll effects and reactive particle cursor modes rendered by GPU.
            </p>
            <div className="shader-preview-boxes">
              <div className="shader-box box-pixie">
                <span className="shader-dot dot-pixie"></span>
                <span>Pixiedust Aura</span>
              </div>
              <div className="shader-box box-fluid">
                <span className="shader-dot dot-cyan"></span>
                <span>Fluid Glow Trail</span>
              </div>
              <div className="shader-box box-scan">
                <span className="shader-dot dot-amber"></span>
                <span>Wobbly Kinetic Scroll</span>
              </div>
            </div>
          </div>

          {/* Card 5: WebAssembly Sandbox */}
          <div className="bento-dense-card card-span-4 card-wasm-dense">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">BROWSER</span>
                <span className="crate-name">wasm32_webgpu</span>
              </div>
              <a
                href="https://eval-exec.github.io/neomacs/"
                target="_blank"
                rel="noopener noreferrer"
                className="wasm-link-dense"
              >
                <span>launch</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
            <h3>In-Browser Sandbox</h3>
            <p className="card-desc">
              Try NEO Emacs directly in your web browser with native keyboard handling and GPU rendering.
            </p>
            <a
              href="https://eval-exec.github.io/neomacs/"
              target="_blank"
              rel="noopener noreferrer"
              className="wasm-dense-cta"
            >
              <WasmIcon size={14} />
              <span>Launch Live WASM Sandbox</span>
            </a>
          </div>

          {/* VM goals: JIT, AOT, concurrent GC */}
          <div className="bento-dense-card card-span-4">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">VM_GOAL</span>
                <span className="crate-name">tiered_jit</span>
              </div>
              <span className="card-status-flag flag-cyan">WORKING</span>
            </div>
            <div className="goal-icon-row">
              <Zap size={15} className="goal-icon" />
              <h3>Tiered JIT Compilation</h3>
            </div>
            <p className="card-desc">
              Hot Elisp compiles through baseline and optimizing JIT tiers with
              inline caches, and deopts to the interpreter that remains the
              semantic oracle.
            </p>
            <div className="goal-tag-row">
              <span className="goal-tag">baseline</span>
              <span className="goal-tag">optimizing</span>
              <span className="goal-tag">inline caches</span>
            </div>
          </div>

          <div className="bento-dense-card card-span-4">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">VM_GOAL</span>
                <span className="crate-name">cranelift_aot</span>
              </div>
              <span className="card-status-flag">EXPERIMENTAL</span>
            </div>
            <div className="goal-icon-row">
              <Boxes size={15} className="goal-icon" />
              <h3>Ahead-of-Time Compilation</h3>
            </div>
            <p className="card-desc">
              Cranelift emits relocatable objects for compiled Elisp leaves,
              linked and loaded ahead of time instead of compiled at runtime.
            </p>
            <div className="goal-tag-row">
              <span className="goal-tag">Cranelift</span>
              <span className="goal-tag">.o → .so</span>
              <span className="goal-tag">dlopen</span>
            </div>
          </div>

          <div className="bento-dense-card card-span-4">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">VM_GOAL</span>
                <span className="crate-name">concurrent_gc</span>
              </div>
              <span className="card-status-flag">MATURING</span>
            </div>
            <div className="goal-icon-row">
              <Recycle size={15} className="goal-icon" />
              <h3>Zero-Pause Concurrent GC</h3>
            </div>
            <p className="card-desc">
              A non-moving, generational collector with SATB concurrent marking,
              so Lisp keeps running while the heap is collected.
            </p>
            <div className="goal-tag-row">
              <span className="goal-tag">non-moving</span>
              <span className="goal-tag">SATB marking</span>
              <span className="goal-tag">generational</span>
            </div>
          </div>

          {/* Buffer backends roadmap */}
          <div className="bento-dense-card card-span-6">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">BUFFERS</span>
                <span className="crate-name">multiple_backends</span>
              </div>
              <span className="card-status-flag">ROADMAP</span>
            </div>
            <div className="buffer-roadmap">
              <div className="buffer-roadmap-copy">
                <h3>High-Performance Buffer Backends</h3>
                <p className="card-desc">
                  The goal is a pluggable, high-performance buffer backend that
                  keeps large files, long lines, and multi-cursor editing from
                  throttling redisplay.
                </p>
              </div>
              <div className="goal-tag-row">
                <span className="goal-tag">pluggable</span>
                <span className="goal-tag">large files</span>
                <span className="goal-tag">long lines</span>
                <span className="goal-tag">multi-cursor</span>
              </div>
            </div>
          </div>

          {/* Project status */}
          <div
            className="bento-dense-card card-span-6 status-strip"
            aria-label="Project status"
          >
            <div className="status-strip-head">
              <span className="mono-title">SYSTEM_STATUS</span>
              <span className="status-strip-note">work in progress</span>
            </div>
            <div className="status-strip-grid">
              <div className="status-item">
                <span className="status-dot dot-progress" aria-hidden="true" />
                <span className="status-name">GNU Emacs compatibility</span>
                <span className="status-state">~95%, closing the last gaps</span>
              </div>
              <div className="status-item">
                <span className="status-dot dot-research" aria-hidden="true" />
                <span className="status-name">True multi-threaded Elisp</span>
                <span className="status-state">designing · experimental attempts</span>
              </div>
              <div className="status-item">
                <span className="status-dot dot-progress" aria-hidden="true" />
                <span className="status-name">GPU display &amp; layout engine</span>
                <span className="status-state">early, improving</span>
              </div>
              <div className="status-item">
                <span className="status-dot dot-progress" aria-hidden="true" />
                <span className="status-name">4K video · webview · animations</span>
                <span className="status-state">works, experimental</span>
              </div>
              <div className="status-item">
                <span className="status-dot dot-progress" aria-hidden="true" />
                <span className="status-name">Windows build</span>
                <span className="status-state">awaiting testing</span>
              </div>
              <div className="status-item">
                <span className="status-dot dot-research" aria-hidden="true" />
                <span className="status-name">WASM · Android · iOS</span>
                <span className="status-state">experimental / planned</span>
              </div>
            </div>
          </div>

          {/* Verification: GNU Emacs is the test oracle */}
          <div className="bento-dense-card card-span-6">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">VERIFICATION</span>
                <span className="crate-name">test_matrix</span>
              </div>
              <span className="card-status-flag flag-cyan">GNU AS ORACLE</span>
            </div>
            <h3>Tested Against GNU Emacs</h3>
            <p className="card-desc">
              Every rewritten subsystem is diffed against a pinned GNU Emacs
              build — Elisp semantics, TUI cells, GUI frames, and the top-500
              MELPA package set — so parity is measured, not assumed.
            </p>
            <div className="test-chips">
              <div className="test-chip">
                <span className="test-chip-name">neovm-oracle-tests</span>
                <span className="test-chip-role">Elisp parity suites</span>
              </div>
              <div className="test-chip">
                <span className="test-chip-name">neomacs-tui-tests</span>
                <span className="test-chip-role">PTY screen-cell diffs</span>
              </div>
              <div className="test-chip">
                <span className="test-chip-name">neomacs-gui-tests</span>
                <span className="test-chip-role">GUI scenario artifacts</span>
              </div>
              <div className="test-chip">
                <span className="test-chip-name">neomacs-melpa-tests</span>
                <span className="test-chip-role">top-500 package matrix</span>
              </div>
              <div className="test-chip">
                <span className="test-chip-name">neomacs-infra</span>
                <span className="test-chip-role">Doom/Spacemacs &amp; display fixtures</span>
              </div>
              <div className="test-chip">
                <span className="test-chip-name">neomacs-parity-reference</span>
                <span className="test-chip-role">pinned GNU build identity</span>
              </div>
            </div>
          </div>

          {/* Performance measurement and introspection */}
          <div className="bento-dense-card card-span-6">
            <div className="card-dense-header">
              <div className="card-crate-badge">
                <span className="crate-type">PERFORMANCE</span>
                <span className="crate-name">perf_and_diagnostics</span>
              </div>
              <span className="card-status-flag">MEASURED</span>
            </div>
            <h3>Measure, Then Improve</h3>
            <p className="card-desc">
              The goal is that every performance claim is reproducible:
              realistic editor workloads run against pinned baselines and are
              gated on instruction counts, while a localhost diagnostics server
              exposes live metrics, flamegraphs, and pprof profiles.
            </p>
            <div className="test-chips">
              <div className="test-chip">
                <span className="test-chip-name">neomacs-perf</span>
                <span className="test-chip-role">pinned-baseline A/B runs</span>
              </div>
              <div className="test-chip">
                <span className="test-chip-name">neomacs-diagnostics</span>
                <span className="test-chip-role">live metrics · flamegraphs · pprof</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
