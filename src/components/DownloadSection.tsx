import type { ElementType } from 'react';
import {
  Apple,
  Clock,
  Download,
  ExternalLink,
  Monitor,
  Smartphone,
  Terminal,
} from 'lucide-react';
import releaseData from '../data/latest-release.json';
import { WasmIcon } from './WasmIcon';

const RELEASES_URL = 'https://github.com/eval-exec/neomacs/releases';
const WASM_URL = 'https://eval-exec.github.io/neomacs/';

const release = releaseData as { tag: string };

type Platform = {
  id: string;
  label: string;
  icon: ElementType;
  note: string;
  planned?: boolean;
  preview?: string;
};

const PLATFORMS: Platform[] = [
  {
    id: 'linux',
    label: 'Linux',
    icon: Terminal,
    note: 'x86_64 · ARM64',
  },
  {
    id: 'macos',
    label: 'macOS',
    icon: Apple,
    note: 'Intel · Apple Silicon · experimental',
  },
  {
    id: 'windows',
    label: 'Windows',
    icon: Monitor,
    note: 'x86_64 · ARM64 · experimental',
  },
  {
    id: 'wasm',
    label: 'WebAssembly',
    icon: WasmIcon,
    note: 'browser · experimental',
    preview: WASM_URL,
  },
  {
    id: 'android',
    label: 'Android',
    icon: Smartphone,
    note: 'ARM64 · planned',
    planned: true,
  },
  {
    id: 'ios',
    label: 'iOS',
    icon: Apple,
    note: 'iPhone · iPad · planned',
    planned: true,
  },
];

const PlatformCard = ({ platform }: { platform: Platform }) => (
  <div
    className={`download-card-dense ${platform.planned ? 'is-planned' : ''} ${
      platform.preview ? 'is-preview' : ''
    }`}
  >
    <div className="download-card-head">
      <span className="download-platform">
        <platform.icon size={14} aria-hidden="true" />
        {platform.label}
      </span>
    </div>
    <span className="download-note">{platform.note}</span>
    {platform.preview ? (
      <a
        className="download-primary-btn download-preview-btn"
        href={platform.preview}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink size={13} aria-hidden="true" />
        Preview
      </a>
    ) : platform.planned ? (
      <span className="download-soon-btn">
        <Clock size={13} aria-hidden="true" />
        Developing
      </span>
    ) : (
      <a
        className="download-primary-btn"
        href={RELEASES_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Download size={13} aria-hidden="true" />
        Download
      </a>
    )}
  </div>
);

export const DownloadSection = () => {
  const available = PLATFORMS.filter((platform) => !platform.planned);
  const planned = PLATFORMS.filter((platform) => platform.planned);

  return (
    <section id="download" className="download-section-dense">
      <div className="section-header-dense">
        <div className="section-label">
          <span className="mono-idx">[01]</span>
          <span className="mono-title">DOWNLOAD_NEO_EMACS</span>
        </div>
        <h2>Native builds for Linux, macOS and Windows</h2>
        <p className="section-sub-dense">
          Latest release {release.tag} — Linux, macOS and Windows on x86_64 and ARM64.
          Linux is the primary target; macOS and Windows builds are experimental.
          Android and iOS are planned.
        </p>
      </div>

      <div className="download-rows">
        <div className="download-grid-dense">
          {available.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>
        <div className="download-grid-dense">
          {planned.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>
      </div>
    </section>
  );
};
