import { useState } from 'react';
import {
  Zap,
  Cpu,
  Layers,
  Github,
  Monitor,
  MousePointer2,
  ShieldCheck,
  ChevronRight,
  Youtube,
  Heart,
  AlertTriangle,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ArchitectureBento } from './components/ArchitectureBento';
import { DownloadSection } from './components/DownloadSection';
import { WasmSandbox } from './components/WasmSandbox';
import { SponsorsSection } from './components/SponsorsSection';
import { Footer } from './components/Footer';
import { WasmIcon } from './components/WasmIcon';
import './App.css';

const SubsystemCard = ({ icon: Icon, code, title, description }: any) => (
  <div className="subsystem-card-dense">
    <div className="subsystem-head">
      <span className="subsystem-code">{code}</span>
      <Icon size={15} className="subsystem-icon" />
    </div>
    <h4>{title}</h4>
    <p>{description}</p>
  </div>
);

const WipBanner = () => (
  <aside className="wip-banner-prominent" aria-label="Work in Progress Disclosure">
    <div className="container">
      <div className="wip-banner-box">
        <div className="wip-banner-top">
          <span className="wip-hazard-beacon" aria-hidden="true" />
          <span className="wip-tag">ALPHA ADVISORY // EARLY SYSTEMS EXPERIMENT</span>
        </div>
        <h2 className="wip-headline-huge">
          NEO Emacs is a <mark className="wip-highlight-badge">work in progress</mark>
        </h2>
        <p className="wip-sub-prominent">
          Expect bugs, incomplete features, and breaking changes.
          We are systematically rewriting 40 years of legacy GNU Emacs C subsystems in Rust
          and engineering a hardware GPU compositor from scratch.
        </p>
      </div>
    </div>
  </aside>
);

const HeroCockpit = ({
  wasmBooted,
  onBootWasm,
}: {
  wasmBooted: boolean;
  onBootWasm: () => void;
}) => (
  <section className="hero-cockpit" id="overview">
    <div className="cockpit-grid-bg" aria-hidden="true" />

    <div className="container cockpit-container">
      {/* Left Column: Mission Control & Install */}
      <div className="cockpit-left">
        <div className="cockpit-sys-badge">
          <span className="status-ping" aria-hidden="true" />
          <span className="sys-key">SYS_TARGET:</span>
          <span className="sys-val">WGPU_NATIVE</span>
          <span className="sys-sep">/</span>
          <span className="sys-key">ENGINE:</span>
          <span className="sys-val">NEOVM_RUST</span>
          <span className="sys-sep">/</span>
          <span className="sys-key">RATE:</span>
          <span className="sys-val">120_FPS</span>
        </div>

        <div className="hero-lockup">
          <div className="hero-lockup-row">
            <img className="hero-mark mark-spin" src="/favicon.svg" alt="" aria-hidden="true" />
            <h1 className="cockpit-title">
              <span className="title-neo">NEO</span> <span className="title-emacs">Emacs</span>
            </h1>
          </div>
          <p className="hero-tagline">Next generation of Emacs</p>
        </div>

        <p className="cockpit-sub">
          Performance-first. 100% Hackable. Blazing 120 FPS.
          Systematic Rust core rewrite with a native GPU compositor,
          experimental opt-in parallel Lisp threads, and a goal of 100%
          observable-behavior compatibility with GNU Emacs.
        </p>

        {/* Action CTAs */}
        <div className="cockpit-actions">
          <button
            type="button"
            className="btn-dense btn-wasm"
            onClick={onBootWasm}
            title="Launch in-page WebAssembly sandbox"
          >
            <WasmIcon size={14} />
            <span>Launch WASM</span>
          </button>

          <a
            href="https://github.com/eval-exec/neomacs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dense btn-primary"
          >
            <Github size={14} aria-hidden="true" />
            <span>View Source</span>
          </a>

          <a
            href="https://www.youtube.com/@eval-exec"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dense btn-ghost"
          >
            <Youtube size={14} className="ico-yt" aria-hidden="true" />
            <span>Watch Demo</span>
          </a>

          <a
            href="https://github.com/sponsors/eval-exec"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dense btn-sponsor"
          >
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            <span>Sponsor</span>
          </a>
        </div>

      </div>

      <DownloadSection />

      <div id="try" className="section-header-dense wasm-section-header">
        <div className="section-label">
          <span className="mono-idx">[02]</span>
          <span className="mono-title">TRY_NEO_EMACS_WASM</span>
        </div>
        <h2>Try NEO Emacs in your browser</h2>
        <p className="section-sub-dense">
          The real Rust core compiled to WebAssembly — experimental and incomplete,
          but no installation required.
        </p>
      </div>

      {/* Right Column: Genuine WebAssembly Sandbox */}
      <div className="cockpit-right">
        <WasmSandbox bootTriggered={wasmBooted} />
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="features" className="features-section-dense">
    <div className="container">
      <div className="section-header-dense">
        <div className="section-label">
          <span className="mono-idx">[04]</span>
          <span className="mono-title">CORE_SUBSYSTEMS</span>
        </div>
        <h2>Engineering Architecture Specifications</h2>
        <p className="section-sub-dense">
          Six foundational architectural upgrades replacing 40 years of single-threaded technical debt.
        </p>
      </div>

      <div className="subsystems-grid-dense">
        <SubsystemCard
          code="MOD_01 // RUNTIME"
          icon={Cpu}
          title="Rust NeoVM"
          description="Memory-safe Rust Elisp VM with a maturing zero-pause GC; true multi-threaded Elisp is still in progress."
        />
        <SubsystemCard
          code="MOD_02 // RENDERER"
          icon={Zap}
          title="wgpu Compositor"
          description="Direct hardware rendering through wgpu on Vulkan, Metal, and Direct3D 12, targeting a 120 FPS frame budget."
        />
        <SubsystemCard
          code="MOD_03 // ECOSYSTEM"
          icon={Layers}
          title="Aiming for 100% Elisp ABI"
          description="Neomacs aims for 100% compatibility with GNU Emacs, including init.el, Doom, Magit and LSP setups; 495 of the top 500 MELPA packages are covered by the package test matrix."
        />
        <SubsystemCard
          code="MOD_04 // BUFFERS"
          icon={Monitor}
          title="Rich Media Buffers"
          description="GPU-resident video through zero-copy DMA-BUF, GPU-decoded image rasterization, and inline WPE WebKit buffers."
        />
        <SubsystemCard
          code="MOD_05 // MOTION"
          icon={MousePointer2}
          title="Unleash the Power of the GPU"
          description="21 shader-driven scroll effects, buffer transitions, and reactive particle cursor modes rendered entirely on the GPU."
        />
        <SubsystemCard
          code="MOD_06 // INTEGRITY"
          icon={ShieldCheck}
          title="Memory Safety by Design"
          description="Safe Rust removes the legacy C buffer overflows, wild pointers, and use-after-free bugs behind most Emacs crashes."
        />
      </div>
    </div>
  </section>
);

const App = () => {
  const [wasmBooted, setWasmBooted] = useState(false);

  const triggerBootWasm = () => {
    setWasmBooted(true);
    document.getElementById('wasm-sandbox')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-dense">
      <Navbar onBootWasm={triggerBootWasm} />

      <main>
        <WipBanner />
        <HeroCockpit
          wasmBooted={wasmBooted}
          onBootWasm={triggerBootWasm}
        />
        <ArchitectureBento />
        <Features />
        <SponsorsSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
