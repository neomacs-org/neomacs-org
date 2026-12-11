import { Github, Scale, Heart, Download, Youtube, Terminal } from 'lucide-react';
import { WasmIcon } from './WasmIcon';

export const Footer = () => {
  return (
    <footer className="footer-dense">
      <div className="container footer-grid-dense">
        <div className="footer-brand-dense">
          <div className="brand-title-row">
            <span className="brand-bracket">[</span>
            <img className="brand-icon mark-spin" src="/favicon.svg" alt="" aria-hidden="true" />
            <span className="brand-bracket">]</span>
            <span className="brand-name">NEO Emacs</span>
            <span className="brand-chip">core: rust</span>
          </div>
          <p className="brand-desc">
            NEO Emacs (WIP): GPU powered Emacs written in Rust with a modern display
            engine. Aiming for modern design &amp; multi-threaded Elisp, 10x
            performance, zero-pause concurrent GC and 100% Emacs compatibility.
          </p>
          <div className="brand-lisp-exp">
            <code>(provide 'neomacs-future)</code>
          </div>
          <a
            className="brand-author-dense"
            href="https://github.com/eval-exec"
            target="_blank"
            rel="noopener noreferrer"
            title="Eval Exec on GitHub"
          >
            <img
              className="author-avatar"
              src="https://github.com/eval-exec.png?size=80"
              alt="Eval Exec's GitHub avatar"
              width={44}
              height={44}
              loading="lazy"
            />
            <div className="author-meta">
              <span className="author-label">Author:</span>
              <span className="author-name">Eval Exec</span>
              <span className="author-link">github.com/eval-exec</span>
            </div>
          </a>
        </div>

        <nav className="footer-col-dense" aria-labelledby="footer-runtime">
          <h3 id="footer-runtime">Runtime & Binaries</h3>
          <a
            href="https://github.com/eval-exec/neomacs/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-dense"
          >
            <Download size={13} aria-hidden="true" />
            <span>Releases & Binaries</span>
          </a>
          <a
            href="https://eval-exec.github.io/neomacs/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-dense"
          >
            <WasmIcon size={13} className="ico-wasm" />
            <span>WebAssembly Target</span>
          </a>
          <a
            href="https://www.youtube.com/@eval-exec"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-dense"
          >
            <Youtube size={13} className="ico-youtube" aria-hidden="true" />
            <span>4K Video Demonstration</span>
          </a>
        </nav>

        <nav className="footer-col-dense" aria-labelledby="footer-project">
          <h3 id="footer-project">Open Source</h3>
          <a
            href="https://github.com/eval-exec/neomacs"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-dense"
          >
            <Github size={13} className="ico-github" aria-hidden="true" />
            <span>github.com/eval-exec/neomacs</span>
          </a>
          <a
            href="https://github.com/eval-exec/neomacs/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-dense"
          >
            <Terminal size={13} aria-hidden="true" />
            <span>Bug Reports & RFCs</span>
          </a>
          <a
            href="https://github.com/eval-exec/neomacs?tab=GPL-3.0-1-ov-file"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-dense"
          >
            <Scale size={13} aria-hidden="true" />
            <span>GNU GPL-3.0-or-later License</span>
          </a>
          <a
            href="https://github.com/sponsors/eval-exec"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link-dense"
          >
            <Heart size={13} className="ico-sponsor" fill="currentColor" aria-hidden="true" />
            <span>Sponsor Maintainer</span>
          </a>
        </nav>
      </div>

      <div className="container footer-meta-dense">
        <span>© 2026 NEO Emacs Project · GPL-3.0-or-later Free Software</span>
      </div>
    </footer>
  );
};
