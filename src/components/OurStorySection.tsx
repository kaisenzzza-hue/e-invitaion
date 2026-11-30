import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EventTimeline } from './EventTimeline';
import type { StoryMilestone, TimelineEvent } from '../types';
import { ScrollTrigger } from '../lib/smoothScroll';
import './memory-vine.css';

const flowerOpen = import.meta.env.BASE_URL + 'flowers/rumdul-1.png';
const flowerAngle = import.meta.env.BASE_URL + 'flowers/rumdul-2.png';
const flowerBud = import.meta.env.BASE_URL + 'flowers/rumdul-3.png';

const PATH_SCALE = 1000;
const DASH_LEN = 1005;
const LOWER_SECTIONS = ['location', 'details', 'rsvp', 'gifts', 'guestbook'] as const;

interface StoryProps {
  story: StoryMilestone[];
  events: TimelineEvent[];
  galleryCount?: number;
  active: boolean;
  onStoryVisibilityChange: (visible: boolean) => void;
  children: ReactNode;
  afterTimeline?: ReactNode;
}

interface VinePathGroupProps {
  className: string;
  isTwig?: boolean;
  dataSeg?: string;
}

function VinePathGroup({ className, isTwig = false, dataSeg }: VinePathGroupProps) {
  return (
    <g className={`vine-path-group ${className}${isTwig ? ' is-twig' : ''}`} data-seg={dataSeg}>
      <path className="vine-layer-aura" pathLength={PATH_SCALE} />
      <path className="vine-layer-bark" pathLength={PATH_SCALE} />
      <path className="vine-layer-sheen" pathLength={PATH_SCALE} transform="translate(-0.65 -0.65)" />
    </g>
  );
}

function BotanicalLeaf({
  variant = 'right',
  scale = 1,
}: {
  variant?: 'right' | 'left' | 'pair' | 'droop';
  scale?: number;
}) {
  if (variant === 'pair') {
    return (
      <g transform={`scale(${scale})`} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M0 0 C5 -8 17 -15 28 -14 C23 -3 12 2 0 0 Z"
          fill="url(#leaf-grad-a)"
          stroke="#c9b46c"
          strokeWidth="0.75"
        />
        <path d="M1 -0.5 Q14 -7 25 -13" fill="none" stroke="#dfd08d" strokeWidth="0.65" opacity="0.85" />
        <path d="M10 -5 L15 -10 M16 -8 L21 -12" fill="none" stroke="#dfd08d" strokeWidth="0.45" opacity="0.55" />
        <path
          d="M-1 1 C-10 1 -20 7 -24 16 C-13 17 -4 11 -1 1 Z"
          fill="url(#leaf-grad-b)"
          stroke="#bfa85f"
          strokeWidth="0.75"
        />
        <path d="M-2 2 Q-12 8 -21 14.5" fill="none" stroke="#d8c67e" strokeWidth="0.6" opacity="0.8" />
        <path d="M-9 6 L-14 7 M-14 10 L-19 11" fill="none" stroke="#d8c67e" strokeWidth="0.45" opacity="0.55" />
      </g>
    );
  }

  if (variant === 'droop') {
    return (
      <g transform={`scale(${scale})`} strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 0 Q3 4 4 8" fill="none" stroke="#998744" strokeWidth="1.2" />
        <path
          d="M3 6 C14 7 22 14 23 24 C12 22 4 15 3 6 Z"
          fill="url(#leaf-grad-a)"
          stroke="#cab56b"
          strokeWidth="0.75"
        />
        <path d="M4 7 Q13 14 21 22" fill="none" stroke="#e2d18b" strokeWidth="0.6" opacity="0.8" />
        <path d="M10 11 L15 12 M14 15 L19 16" fill="none" stroke="#e2d18b" strokeWidth="0.45" opacity="0.55" />
      </g>
    );
  }

  const flip = variant === 'left' ? -1 : 1;
  return (
    <g transform={`scale(${flip * scale} ${scale})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0 Q5 -4 8 -6" fill="none" stroke="#9b8946" strokeWidth="1.25" />
      <path
        d="M5 -4 C10 -15 24 -20 34 -16 C28 -4 16 1 5 -4 Z"
        fill="url(#leaf-grad-a)"
        stroke="#cfb96f"
        strokeWidth="0.8"
      />
      <path d="M6 -4.5 Q19 -11 31 -15" fill="none" stroke="#e4d491" strokeWidth="0.65" opacity="0.85" />
      <path
        d="M14 -8 L19 -14 M21 -11 L26 -15 M15 -7 L22 -6"
        fill="none"
        stroke="#e4d491"
        strokeWidth="0.45"
        opacity="0.55"
      />
    </g>
  );
}

function BlossomCluster({
  href,
  size,
  withClusterLeaves = true,
  isBud = false,
}: {
  href: string;
  size: number;
  withClusterLeaves?: boolean;
  isBud?: boolean;
}) {
  const half = size / 2;
  return (
    <g className="vine-blossom-inner">
      <circle r={size * 0.72} fill="url(#flower-glow-grad)" className="vine-blossom-halo" />
      {withClusterLeaves && !isBud && (
        <g opacity="0.95">
          <g transform="translate(-4, -8) rotate(-28)">
            <BotanicalLeaf variant="left" scale={0.85} />
          </g>
          <g transform="translate(6, -6) rotate(14)">
            <BotanicalLeaf variant="right" scale={0.9} />
          </g>
          <g transform="translate(-3, 7) rotate(118)">
            <BotanicalLeaf variant="right" scale={0.75} />
          </g>
        </g>
      )}
      {isBud && (
        <g transform="translate(-2, -6) rotate(42)">
          <BotanicalLeaf variant="pair" scale={0.8} />
        </g>
      )}
      <image
        href={href}
        x={-half}
        y={-half}
        width={size}
        height={size}
        className="vine-blossom-img"
      />
      <circle cx={size * 0.36} cy={-size * 0.34} r="1.4" fill="#fff4c4" className="vine-pollen-dot" />
      <circle cx={-size * 0.42} cy={size * 0.25} r="1.1" fill="#f7dc88" className="vine-pollen-dot delay-1" />
    </g>
  );
}

interface VineTrack {
  layers: SVGPathElement[];
  primary: SVGPathElement;
  from: number;
  to: number;
  progress: number;
  length: number;
  samples: Array<{ x: number; y: number }>;
}

interface RevealItem {
  element: Element;
  at: number;
  grown: boolean;
}

const SPARK_SAMPLE_COUNT = 24;

function sampleTrackPoints(pathEl: SVGPathElement, length: number): Array<{ x: number; y: number }> {
  if (length <= 0) return [];
  const samples: Array<{ x: number; y: number }> = new Array(SPARK_SAMPLE_COUNT + 1);
  for (let i = 0; i <= SPARK_SAMPLE_COUNT; i++) {
    const pt = pathEl.getPointAtLength((length * i) / SPARK_SAMPLE_COUNT);
    samples[i] = { x: pt.x, y: pt.y };
  }
  return samples;
}

function interpolateTrackPoint(samples: Array<{ x: number; y: number }>, progress: number): { x: number; y: number } {
  const maxIdx = samples.length - 1;
  const scaled = Math.min(maxIdx, Math.max(0, progress * maxIdx));
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const a = samples[idx];
  const b = samples[Math.min(maxIdx, idx + 1)];
  return {
    x: a.x + (b.x - a.x) * frac,
    y: a.y + (b.y - a.y) * frac,
  };
}

const AMBIENT_MOTES = [
  { left: '8%', top: '12%', delay: '0s', duration: '9s', size: 4 },
  { left: '16%', top: '28%', delay: '2.1s', duration: '11s', size: 3 },
  { left: '84%', top: '22%', delay: '1.4s', duration: '10s', size: 3.5 },
  { left: '12%', top: '46%', delay: '3.5s', duration: '12s', size: 4.5 },
  { left: '88%', top: '52%', delay: '0.8s', duration: '9.5s', size: 3 },
  { left: '20%', top: '68%', delay: '2.8s', duration: '11.5s', size: 3.5 },
  { left: '78%', top: '76%', delay: '1.9s', duration: '10.5s', size: 4 },
  { left: '14%', top: '88%', delay: '4.2s', duration: '12s', size: 3 },
];

export function OurStorySection({
  story,
  events,
  galleryCount = 6,
  active,
  onStoryVisibilityChange,
  children,
  afterTimeline,
}: StoryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pulsedIdx, setPulsedIdx] = useState<number | null>(null);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [hoveredGalleryIdx, setHoveredGalleryIdx] = useState<number | null>(null);
  const [hoveredProgramIdx, setHoveredProgramIdx] = useState<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!active || !root) return;
    const rootEl: HTMLDivElement = root;

    const svg = rootEl.querySelector<SVGSVGElement>('.memory-vine')!;
    const foliageLayer = svg.querySelector<SVGGElement>('.vine-foliage-layer');
    const storyAndProgram = rootEl.querySelector<HTMLElement>('.story-and-program')!;
    const memoryList = rootEl.querySelector<HTMLElement>('.memory-list');
    const header = rootEl.querySelector<HTMLElement>('.memory-heading')!;
    const cards = Array.from(rootEl.querySelectorAll<HTMLElement>('.memory-print'));
    const storySection = rootEl.querySelector<HTMLElement>('#story')!;
    const program = rootEl.querySelector<HTMLElement>('#timeline')!;
    const ceremonies = Array.from(program.querySelectorAll<HTMLElement>('.program-event'));
    const lowerSections = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-vine-section]'));
    const galleryCards = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-gallery-card]'));
    const tailTarget = rootEl.querySelector<HTMLElement>('[data-vine-tail-target]') || storySection;
    const sparkGroup = svg.querySelector<SVGGElement>('.vine-spark');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    let paths: VineTrack[] = [];
    const drawn = new Map<SVGPathElement, number>();
    let reveals: RevealItem[] = [];
    let foliageTargets: Array<{
      pathEl: SVGPathElement;
      length: number;
      from: number;
      to: number;
      spacing: number;
      scale: number;
    }> = [];
    let blossomCenters: Array<{ x: number; y: number }> = [];

    let targetTip = 0;
    let displayTip = 0;
    let rafId: number | null = null;
    let measureRafId: number | null = null;
    let lastScrollY = window.scrollY;
    let swayAngle = 0;
    let swayVelocity = 0;
    let svgDocTop = 0;
    let cachedMaxScroll = 1;
    let cachedViewportHeight = window.innerHeight;
    let lastMeasuredWidth = 0;
    let lastMeasuredHeight = 0;
    let sparkActive = false;

    const seg = <T extends Element = Element>(id: string) => svg.querySelector<T>(`[data-seg="${id}"]`);

    const setGroupPath = (group: Element | null, d: string, from: number, to: number) => {
      if (!group) return null;
      const layers = Array.from(group.querySelectorAll<SVGPathElement>('path[pathLength]'));
      if (!layers.length) return null;
      layers.forEach((p) => p.setAttribute('d', d));
      const primary = layers[1] || layers[0];
      const length = primary.getTotalLength();
      const progress = drawn.get(primary) ?? 0;
      layers.forEach((p) => {
        p.style.strokeDashoffset = String(DASH_LEN * (1 - progress));
      });
      paths.push({ layers, primary, from, to, progress, length, samples: sampleTrackPoints(primary, length) });

      const isHeart = group.classList.contains('vine-heart-group');
      const isTwig = group.classList.contains('is-twig');
      if (length > 52 && !isTwig && !isHeart) {
        foliageTargets.push({
          pathEl: primary,
          length,
          from,
          to,
          spacing: 74,
          scale: 0.92,
        });
      }
      return primary;
    };

    const setSinglePath = (el: SVGPathElement | null, d: string, from: number, to: number) => {
      if (!el) return null;
      el.setAttribute('d', d);
      const length = el.getTotalLength();
      const progress = drawn.get(el) ?? 0;
      el.style.strokeDashoffset = String(DASH_LEN * (1 - progress));
      paths.push({ layers: [el], primary: el, from, to, progress, length, samples: sampleTrackPoints(el, length) });
      return el;
    };

    const placeNode = (element: Element | null, px: number, py: number, angle: number, at: number) => {
      if (!element) return;
      element.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      reveals.push({ element, at, grown: element.classList.contains('is-grown') });
      if (element.classList.contains('vine-flower-node')) {
        blossomCenters.push({ x: px, y: py });
      }
    };

    const safePoint = (pathEl: SVGPathElement | null, ratio: number) => {
      if (!pathEl) return { x: 0, y: 0 };
      const len = pathEl.getTotalLength();
      if (len <= 0) return { x: 0, y: 0 };
      return pathEl.getPointAtLength(len * Math.min(1, Math.max(0, ratio)));
    };

    const buildConnectedSegment = (params: {
      prefix: string;
      segIdx: number;
      x: number;
      y: number;
      nx: number;
      ny: number;
      ax: number;
      ay: number;
      cx1: number;
      cx2: number;
      archHeight: number;
      colorIdx: number;
      revealTarget: Element;
    }) => {
      const { prefix, segIdx, x, y, nx, ny, ax, ay, cx1, cx2, archHeight, colorIdx, revealTarget } = params;
      const half = (ny - y) * 0.5;
      const trunkPath = setGroupPath(
        seg(`${prefix}-stem-${segIdx}`),
        `M ${x} ${y} C ${cx1} ${y + half} ${cx2} ${ny - half} ${nx} ${ny}`,
        y,
        ny
      );

      const dx = ax - nx;
      const branchPath = setGroupPath(
        seg(`${prefix}-twig-${segIdx}`),
        `M ${nx} ${ny} C ${nx + dx * 0.3} ${ay - archHeight} ${ax - dx * 0.05} ${ay - archHeight + 6} ${ax} ${ay - 3}`,
        ny - 6,
        ny + 92
      );

      const curlPt = safePoint(trunkPath, 0.48);
      const curlDir = colorIdx % 2 ? -1 : 1;
      setSinglePath(
        seg<SVGPathElement>(`${prefix}-tendril-${segIdx}`),
        `M ${curlPt.x} ${curlPt.y} C ${curlPt.x + curlDir * 15} ${curlPt.y + 6} ${curlPt.x + curlDir * 20} ${curlPt.y + 22} ${curlPt.x + curlDir * 9} ${curlPt.y + 23} C ${curlPt.x + curlDir * 2} ${curlPt.y + 23} ${curlPt.x + curlDir * 4} ${curlPt.y + 15} ${curlPt.x + curlDir * 10} ${curlPt.y + 16}`,
        curlPt.y,
        curlPt.y + 38
      );

      const archLeafPt = safePoint(branchPath, 0.52);
      const droopAngle = dx >= 0 ? -4 : 184;
      placeNode(seg(`${prefix}-twig-leaf-${segIdx}`), archLeafPt.x, archLeafPt.y, droopAngle, ny + 44);

      placeNode(seg(`${prefix}-clasp-${segIdx}`), ax, ay - 2, 0, ny + 76);
      placeNode(seg(`${prefix}-node-${segIdx}`), nx, ny, colorIdx % 2 ? 12 : -10, ny - 6);
      reveals.push({ element: revealTarget, at: ny + 68, grown: revealTarget.classList.contains('is-grown') });
    };

    function measure() {
      const bounds = svg.getBoundingClientRect();
      if (bounds.width === 0) return;
      const desktop = bounds.width >= 768;
      const gutter = Math.max(8, (bounds.width - 1040) / 2);
      const stem = desktop ? bounds.width / 2 : 30;
      const bend = desktop ? 44 : 13;

      const headRect = header.getBoundingClientRect();
      const headTop = headRect.top - bounds.top;
      const headBottom = headRect.bottom - bounds.top;

      // 1. Page 2 Origin -> Winding down beside Countdown -> Hero Flower beside Story heading
      let x = desktop ? Math.max(24, gutter + 28) : 14;
      let y = 10;

      paths = [];
      reveals = [];
      foliageTargets = [];
      blossomCenters = [];
      if (foliageLayer) foliageLayer.replaceChildren();

      const heroX = desktop ? gutter + 64 : 30;
      const heroY = Math.max(80, headTop + 26);
      const midX = x + (desktop ? 22 : 5);
      const midY = y + (heroY - y) * 0.48;

      placeNode(svg.querySelector('.vine-origin-node'), x, y + 6, 18, 12);

      const leadGroup = svg.querySelector('.vine-lead-group');
      const leadPath = setGroupPath(
        leadGroup,
        `M ${x} ${y} C ${x + (desktop ? 26 : 8)} ${y + (midY - y) * 0.42} ${midX - (desktop ? 22 : 6)} ${midY - (midY - y) * 0.34} ${midX} ${midY} C ${midX + (desktop ? 24 : 7)} ${midY + (heroY - midY) * 0.42} ${heroX - (desktop ? 26 : 8)} ${heroY - (heroY - midY) * 0.34} ${heroX} ${heroY}`,
        y,
        heroY
      );

      const seedPt = safePoint(leadPath, 0.14);
      placeNode(svg.querySelector('.vine-seed'), seedPt.x, seedPt.y, 16, seedPt.y);

      const countdownCurlPt = safePoint(leadPath, 0.32);
      setSinglePath(
        svg.querySelector<SVGPathElement>('.vine-countdown-curl'),
        `M ${countdownCurlPt.x} ${countdownCurlPt.y} C ${countdownCurlPt.x + 14} ${countdownCurlPt.y + 6} ${countdownCurlPt.x + 18} ${countdownCurlPt.y + 20} ${countdownCurlPt.x + 8} ${countdownCurlPt.y + 22} C ${countdownCurlPt.x + 2} ${countdownCurlPt.y + 22} ${countdownCurlPt.x + 4} ${countdownCurlPt.y + 14} ${countdownCurlPt.x + 10} ${countdownCurlPt.y + 15}`,
        countdownCurlPt.y,
        countdownCurlPt.y + 34
      );

      placeNode(svg.querySelector('.vine-countdown-flower'), midX, midY, -12, midY - 4);
      placeNode(svg.querySelector('.vine-hero-flower'), heroX, heroY, -8, heroY - 6);

      const leadEndX = desktop ? gutter + 58 : 28;
      const leadEndY = Math.max(heroY + 34, headBottom + 4);
      const neckPath = setGroupPath(
        svg.querySelector('.vine-neck-group'),
        `M ${heroX} ${heroY} C ${heroX - (desktop ? 14 : 6)} ${heroY + (leadEndY - heroY) * 0.4} ${leadEndX + (desktop ? 14 : 6)} ${leadEndY - (leadEndY - heroY) * 0.35} ${leadEndX} ${leadEndY}`,
        heroY,
        leadEndY
      );

      const leadTendrilPt = safePoint(neckPath, 0.55);
      setSinglePath(
        svg.querySelector<SVGPathElement>('.vine-lead-tendril'),
        `M ${leadTendrilPt.x} ${leadTendrilPt.y} C ${leadTendrilPt.x + 15} ${leadTendrilPt.y + 6} ${leadTendrilPt.x + 20} ${leadTendrilPt.y + 22} ${leadTendrilPt.x + 9} ${leadTendrilPt.y + 24} C ${leadTendrilPt.x + 2} ${leadTendrilPt.y + 24} ${leadTendrilPt.x + 4} ${leadTendrilPt.y + 15} ${leadTendrilPt.x + 10} ${leadTendrilPt.y + 16}`,
        leadTendrilPt.y,
        leadTendrilPt.y + 34
      );

      x = leadEndX;
      y = leadEndY;

      // 2. Story milestone segments + arching hanging photo frames
      cards.forEach((card, i) => {
        const eyelet = card.querySelector('.memory-eyelet');
        if (!eyelet) return;
        const joint = eyelet.getBoundingClientRect();
        const ax = joint.left + joint.width / 2 - bounds.left;
        const ay = joint.top + joint.height / 2 - bounds.top;

        const ny = Math.max(y + 44, ay - 24);
        const nx = stem + (i % 2 ? 1 : -1) * bend * 0.34;
        const cx1 = i === 0 && desktop ? x + 28 : x + (i % 2 ? -bend : bend);
        const cx2 = nx + (i % 2 ? bend : -bend);

        buildConnectedSegment({
          prefix: 'story',
          segIdx: i,
          x,
          y,
          nx,
          ny,
          ax,
          ay,
          cx1,
          cx2,
          archHeight: 62,
          colorIdx: i,
          revealTarget: card,
        });

        x = nx;
        y = ny;
      });

      // 3. Bridge into Program of Events Timeline (header blossom -> S-curve stems -> side eyelet twigs)
      const storyEnd = storySection.getBoundingClientRect().bottom - bounds.top - 20;
      if (ceremonies.length) {
        const rail = ceremonies[0].querySelector('.program-joint')!.getBoundingClientRect();
        const railX = rail.left + rail.width / 2 - bounds.left;
        const programHeadRect = program.querySelector('.program-heading')!.getBoundingClientRect();
        const headerNodeY = Math.max(storyEnd - 8, programHeadRect.top - bounds.top + 38);

        setGroupPath(
          svg.querySelector('.program-bridge-group'),
          `M ${x} ${y} C ${x + bend} ${y + (storyEnd - y) * 0.52} ${railX - bend * 0.5} ${headerNodeY - 36} ${railX} ${headerNodeY}`,
          y,
          headerNodeY
        );
        placeNode(seg('program-header-node'), railX, headerNodeY, -10, headerNodeY - 4);

        let previousY = headerNodeY;
        ceremonies.forEach((ceremony, index) => {
          const joint = ceremony.querySelector('.program-joint')!.getBoundingClientRect();
          const jointY = joint.top + joint.height / 2 - bounds.top;
          const eyelet = ceremony.querySelector('.program-eyelet');
          const eyeletRect = eyelet?.getBoundingClientRect();
          const ax = eyeletRect ? eyeletRect.left + eyeletRect.width / 2 - bounds.left : railX + (desktop ? 40 : 28);
          const ay = eyeletRect ? eyeletRect.top + eyeletRect.height / 2 - bounds.top : jointY;

          const half = (jointY - previousY) / 2;
          const curve = desktop ? 18 : 8;
          const linePath = setGroupPath(
            seg(`program-stem-${index}`),
            `M ${railX} ${previousY} C ${railX - curve} ${previousY + half} ${railX + curve} ${jointY - half} ${railX} ${jointY}`,
            previousY,
            jointY
          );

          // Connecting twig from blossom on the timeline rail into the card's left brass eyelet
          const dx = ax - railX;
          setGroupPath(
            seg(`program-twig-${index}`),
            `M ${railX} ${jointY} C ${railX + dx * 0.42} ${jointY - 12} ${ax - dx * 0.25} ${ay - 8} ${ax} ${ay}`,
            jointY - 8,
            jointY + 34
          );

          const curlPt = safePoint(linePath, 0.36);
          const curlDir = index % 2 ? 1 : -1;
          setSinglePath(
            seg<SVGPathElement>(`program-tendril-${index}`),
            `M ${curlPt.x} ${curlPt.y} C ${curlPt.x + curlDir * 12} ${curlPt.y + 5} ${curlPt.x + curlDir * 15} ${curlPt.y + 17} ${curlPt.x + curlDir * 7} ${curlPt.y + 18} C ${curlPt.x + curlDir * 2} ${curlPt.y + 18} ${curlPt.x + curlDir * 4} ${curlPt.y + 12} ${curlPt.x + curlDir * 8} ${curlPt.y + 13}`,
            previousY + (jointY - previousY) * 0.34,
            previousY + (jointY - previousY) * 0.56
          );

          placeNode(seg(`program-clasp-${index}`), ax, ay, 0, jointY + 24);
          placeNode(seg(`program-node-${index}`), railX, jointY, index % 2 ? 10 : -12, jointY - 4);
          reveals.push({ element: ceremony, at: jointY + 12, grown: ceremony.classList.contains('is-grown') });
          previousY = jointY;
        });

        x = railX;
        y = previousY;
      }

      // 4. Lower Connected Sections (Location -> Staggered Gallery Chain -> RSVP -> Gifts -> Guestbook)
      const lowerLaneX = desktop ? Math.max(28, (bounds.width - 1080) / 2) : 20;
      const lowerBend = desktop ? 22 : 8;
      const archHeight = desktop ? 50 : 32;

      const connectLowerSection = (sectionKey: string, lowerIdx: number) => {
        const sectionEl = lowerSections.find((el) => el.dataset.vineSection === sectionKey);
        if (!sectionEl) return;
        const anchor = sectionEl.querySelector<HTMLElement>('[data-vine-anchor]');
        const eyelet = sectionEl.querySelector<HTMLElement>('.vine-section-eyelet');
        const targetEl = eyelet || anchor;
        if (!targetEl || !anchor) return;

        const rect = targetEl.getBoundingClientRect();
        const ax = rect.left + rect.width / 2 - bounds.left;
        const ay = rect.top + rect.height / 2 - bounds.top;

        const nx = lowerLaneX + (lowerIdx % 2 ? 1 : -1) * lowerBend * 0.4;
        const ny = Math.max(y + 54, ay - 22);
        const cx1 = x + (lowerIdx % 2 ? -lowerBend : lowerBend);
        const cx2 = nx + (lowerIdx % 2 ? lowerBend : -lowerBend);

        buildConnectedSegment({
          prefix: 'lower',
          segIdx: lowerIdx,
          x,
          y,
          nx,
          ny,
          ax,
          ay,
          cx1,
          cx2,
          archHeight,
          colorIdx: lowerIdx + story.length,
          revealTarget: anchor,
        });

        x = nx;
        y = ny;
      };

      // 4a. Location
      connectLowerSection('location', 0);

      // 4b. Gallery Constellation Chain (connects Photo 1 -> Photo 2 -> ... -> Photo N)
      if (galleryCards.length > 0) {
        const gPoints = galleryCards.map((card) => {
          const frame = card.querySelector<HTMLElement>('[data-gallery-frame]') || card;
          const eyelet = card.querySelector<HTMLElement>('[data-gallery-eyelet]') || frame;
          const fRect = frame.getBoundingClientRect();
          const eRect = eyelet.getBoundingClientRect();
          return {
            x: eRect.left + eRect.width / 2 - bounds.left,
            y: eRect.top + eRect.height / 2 - bounds.top,
            left: fRect.left - bounds.left,
            right: fRect.right - bounds.left,
            top: fRect.top - bounds.top,
            bottom: fRect.bottom - bounds.top,
            height: fRect.height,
            width: fRect.width,
          };
        });

        const first = gPoints[0];
        const entryX = lowerLaneX;
        const entryY = Math.max(y + 54, first.y - 24);
        const entryHalf = (entryY - y) * 0.5;
        setGroupPath(
          seg('gallery-entry-stem'),
          `M ${x} ${y} C ${x + lowerBend} ${y + entryHalf} ${entryX - lowerBend} ${entryY - entryHalf} ${entryX} ${entryY}`,
          y,
          entryY
        );
        placeNode(seg('gallery-entry-node'), entryX, entryY, -10, entryY - 6);

        // Arch from gallery entry node over to Photo 1's top clasp
        const dx0 = first.x - entryX;
        const entryArch = setGroupPath(
          seg('gallery-entry-twig'),
          `M ${entryX} ${entryY} C ${entryX + dx0 * 0.32} ${first.y - (desktop ? 44 : 28)} ${first.x - dx0 * 0.06} ${first.y - (desktop ? 36 : 24)} ${first.x} ${first.y}`,
          entryY - 6,
          entryY + 75
        );
        const entryArchLeaf = safePoint(entryArch, 0.52);
        placeNode(seg('gallery-entry-twig-leaf'), entryArchLeaf.x, entryArchLeaf.y, -4, entryY + 32);
        placeNode(seg('gallery-node-0'), first.x, first.y, -8, first.y + 4);

        // Connect Photo k -> Photo k + 1 around the outside of frames without crossing photos
        for (let k = 0; k < gPoints.length - 1; k++) {
          const curr = gPoints[k];
          const next = gPoints[k + 1];
          const isSideBySide = Math.abs(next.y - curr.y) < curr.height * 0.55;

          let linkD: string;
          let fromY: number;
          let toY: number;

          if (isSideBySide && desktop && next.x > curr.x) {
            // Sweeping garland between staggered left & right columns through the open center channel
            const channelX = (curr.right + next.left) * 0.5;
            const dipY = Math.max(curr.y, next.y) + 42;
            const fromRightX = curr.right + 12;
            const toLeftX = next.left - 12;
            linkD = [
              `M ${curr.x} ${curr.y}`,
              `C ${curr.x + (fromRightX - curr.x) * 0.72} ${curr.y - 16} ${fromRightX} ${curr.top + curr.height * 0.12} ${channelX} ${dipY}`,
              `C ${toLeftX} ${next.top + next.height * 0.14} ${next.x - (next.x - toLeftX) * 0.72} ${next.y - 16} ${next.x} ${next.y}`,
            ].join(' ');
            fromY = Math.min(curr.y, next.y) - 10;
            toY = Math.max(curr.y, next.y) + 88;
          } else {
            // Route gracefully around the open outer side of curr's frame down into next's top clasp
            const goRightSide = next.x > curr.x + 24;
            const sideX = goRightSide ? curr.right + 14 : curr.left - 14;
            const sideMidY = curr.top + curr.height * 0.62;
            linkD = [
              `M ${curr.x} ${curr.y}`,
              `C ${curr.x + (sideX - curr.x) * 0.74} ${curr.y - 12} ${sideX} ${curr.top + curr.height * 0.2} ${sideX} ${sideMidY}`,
              `C ${sideX} ${curr.bottom + 24} ${next.x + (sideX - next.x) * 0.55} ${next.y - 36} ${next.x} ${next.y}`,
            ].join(' ');
            fromY = curr.y;
            toY = Math.max(curr.y + 60, next.y);
          }

          const linkPath = setGroupPath(seg(`gallery-link-${k}`), linkD, fromY, toY);
          const curl = safePoint(linkPath, 0.52);
          const curlDir = next.x >= curr.x ? 1 : -1;

          setSinglePath(
            seg<SVGPathElement>(`gallery-tendril-${k}`),
            `M ${curl.x} ${curl.y} C ${curl.x + curlDir * 14} ${curl.y + 6} ${curl.x + curlDir * 18} ${curl.y + 20} ${curl.x + curlDir * 8} ${curl.y + 21} C ${curl.x + curlDir * 2} ${curl.y + 21} ${curl.x + curlDir * 4} ${curl.y + 14} ${curl.x + curlDir * 9} ${curl.y + 15}`,
            fromY + (toY - fromY) * 0.48,
            fromY + (toY - fromY) * 0.64
          );
          placeNode(seg(`gallery-node-${k + 1}`), next.x, next.y, k % 2 ? 10 : -10, toY - 4);
        }

        // Exit from final gallery photo back out to the left vine lane toward RSVP
        const last = gPoints[gPoints.length - 1];
        const exitSideX = last.left - 14;
        const exitMidY = last.top + last.height * 0.65;
        const exitX = lowerLaneX;
        const exitY = last.bottom + 46;
        setGroupPath(
          seg('gallery-exit-stem'),
          [
            `M ${last.x} ${last.y}`,
            `C ${last.x + (exitSideX - last.x) * 0.72} ${last.y - 12} ${exitSideX} ${last.top + last.height * 0.2} ${exitSideX} ${exitMidY}`,
            `C ${exitSideX} ${last.bottom + 20} ${exitX + 18} ${exitY - 14} ${exitX} ${exitY}`,
          ].join(' '),
          last.y,
          exitY
        );

        x = exitX;
        y = exitY;
      }

      // 4c. Guest Guide/Dress Code, RSVP, Gifts, Guestbook
      connectLowerSection('details', 1);
      connectLowerSection('rsvp', 2);
      connectLowerSection('gifts', 3);
      connectLowerSection('guestbook', 4);

      // 5. Final tail curving into Footer and drawing a large botanical Heart around the couple block
      const heartAnchor = rootEl.querySelector<HTMLElement>('[data-vine-heart-anchor]');
      const heartBounds = heartAnchor?.getBoundingClientRect();
      const hw = heartBounds ? heartBounds.width : desktop ? 520 : 330;
      const hh = heartBounds ? heartBounds.height : desktop ? 390 : 330;
      const hx = heartBounds ? heartBounds.left + hw / 2 - bounds.left : bounds.width / 2;
      const hTop = heartBounds
        ? heartBounds.top - bounds.top
        : Math.max(y + 60, tailTarget.getBoundingClientRect().top - bounds.top + 80);
      const hy = hTop + hh * 0.5;
      const cleftY = hTop + hh * 0.15;
      const tipY = hTop + hh - 6;

      const entryY = cleftY - 12;
      setGroupPath(
        svg.querySelector('.vine-tail-group'),
        `M ${x} ${y} C ${x + lowerBend} ${y + (entryY - y) * 0.45} ${lowerLaneX - lowerBend * 0.5} ${entryY - 40} ${lowerLaneX} ${entryY} C ${lowerLaneX + (hx - lowerLaneX) * 0.3} ${cleftY - hh * 0.14} ${hx - hw * 0.16} ${cleftY - hh * 0.12} ${hx} ${cleftY}`,
        y,
        cleftY
      );

      const heartPath = setGroupPath(
        svg.querySelector('.vine-heart-group'),
        [
          `M ${hx} ${cleftY}`,
          `C ${hx + hw * 0.17} ${hTop - hh * 0.03} ${hx + hw * 0.56} ${hTop + hh * 0.08} ${hx + hw * 0.5} ${hTop + hh * 0.36}`,
          `C ${hx + hw * 0.47} ${hTop + hh * 0.65} ${hx + hw * 0.24} ${hTop + hh * 0.86} ${hx} ${tipY}`,
          `C ${hx - hw * 0.24} ${hTop + hh * 0.86} ${hx - hw * 0.47} ${hTop + hh * 0.65} ${hx - hw * 0.5} ${hTop + hh * 0.36}`,
          `C ${hx - hw * 0.56} ${hTop + hh * 0.08} ${hx - hw * 0.17} ${hTop - hh * 0.03} ${hx} ${cleftY}`,
        ].join(' '),
        cleftY,
        tipY
      );

      const heartLeaves: Array<{ ratio: number; tpl: string; angle: number; flip: number; scale: number; at: number }> = [
        { ratio: 0.12, tpl: '#tpl-vine-leaf-a', angle: 28, flip: 1, scale: 0.86, at: hTop + hh * 0.2 },
        { ratio: 0.24, tpl: '#tpl-vine-leaf-pair', angle: 44, flip: 1, scale: 0.96, at: hTop + hh * 0.42 },
        { ratio: 0.38, tpl: '#tpl-vine-leaf-b', angle: 18, flip: 1, scale: 0.84, at: hTop + hh * 0.64 },
        { ratio: 0.62, tpl: '#tpl-vine-leaf-b', angle: -18, flip: -1, scale: 0.84, at: hTop + hh * 0.82 },
        { ratio: 0.76, tpl: '#tpl-vine-leaf-pair', angle: -44, flip: 1, scale: 0.96, at: hTop + hh * 0.74 },
        { ratio: 0.88, tpl: '#tpl-vine-leaf-a', angle: -28, flip: -1, scale: 0.86, at: hTop + hh * 0.56 },
      ];

      placeNode(svg.querySelector('.vine-heart-bud'), hx, tipY, 0, hTop + hh * 0.72);
      placeNode(svg.querySelector('.vine-end'), hx, cleftY, 0, tipY - 8);
      placeNode(svg.querySelector('.vine-heart-glow'), hx, hy, 0, tipY - 8);

      // Populate more BotanicalLeaf nodes directly on the vine (branching outward left/right/pair)
      if (foliageLayer) {
        const SVG_NS = 'http://www.w3.org/2000/svg';
        const templates = ['#tpl-vine-leaf-a', '#tpl-vine-leaf-b', '#tpl-vine-leaf-pair', '#tpl-vine-leaf-bud'] as const;
        const fragment = document.createDocumentFragment();
        let leafIdx = 0;

        const appendLeafNode = (
          px: number,
          py: number,
          angle: number,
          flipX: number,
          leafScale: number,
          tplId: string,
          at: number,
          isLeft: boolean
        ) => {
          const outer = document.createElementNS(SVG_NS, 'g');
          outer.setAttribute('class', `vine-growth ${isLeft ? 'vine-leaf-b' : 'vine-leaf-a'}`);
          outer.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${angle.toFixed(1)})`);

          const inner = document.createElementNS(SVG_NS, 'g');
          const useEl = document.createElementNS(SVG_NS, 'use');
          useEl.setAttribute('href', tplId);
          useEl.setAttribute('transform', `scale(${(flipX * leafScale).toFixed(2)} ${leafScale.toFixed(2)})`);
          inner.appendChild(useEl);
          outer.appendChild(inner);
          fragment.appendChild(outer);

          reveals.push({ element: outer, at, grown: false });
        };

        for (const target of foliageTargets) {
          const { pathEl, length, from, to, spacing, scale } = target;
          const usableStart = Math.min(26, length * 0.14);
          const usableEnd = Math.max(usableStart, length - Math.min(26, length * 0.14));
          const span = usableEnd - usableStart;
          if (span < 20) continue;

          const count = Math.max(1, Math.floor(span / spacing) + 1);
          for (let i = 0; i < count; i++) {
            const dist = count === 1 ? length * 0.5 : usableStart + (span * i) / (count - 1);
            const pt = pathEl.getPointAtLength(dist);

            // Skip points directly under flower blossom centers
            let nearBlossom = false;
            for (const bc of blossomCenters) {
              const dxB = pt.x - bc.x;
              const dyB = pt.y - bc.y;
              if (dxB * dxB + dyB * dyB < 26 * 26) {
                nearBlossom = true;
                break;
              }
            }
            if (nearBlossom) continue;

            const isLeft = leafIdx % 2 === 1;
            const isPair = leafIdx % 5 === 2;
            const tplId = isPair ? templates[2] : leafIdx % 6 === 5 ? templates[3] : templates[leafIdx % 2];
            const flipX = isPair ? 1 : isLeft ? -1 : 1;
            const angle = isPair
              ? (leafIdx % 2 === 0 ? 12 : -12)
              : (isLeft ? -1 : 1) * (10 + (leafIdx % 3) * 4);
            const leafScale = scale * (isPair ? 0.88 : 0.82 + (leafIdx % 3) * 0.08);

            const ratio = dist / length;
            appendLeafNode(pt.x, pt.y, angle, flipX, leafScale, tplId, from + (to - from) * ratio, isLeft);
            leafIdx++;
          }
        }

        if (heartPath) {
          for (const hl of heartLeaves) {
            const pt = safePoint(heartPath, hl.ratio);
            appendLeafNode(pt.x, pt.y, hl.angle, hl.flip, hl.scale, hl.tpl, hl.at, hl.flip < 0);
          }
        }

        foliageLayer.appendChild(fragment);
      }

      svgDocTop = bounds.top + window.scrollY;
      cachedViewportHeight = window.innerHeight;
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - cachedViewportHeight);
      lastMeasuredWidth = rootEl.offsetWidth;
      lastMeasuredHeight = rootEl.offsetHeight;

      syncTarget();
      if (media.matches) {
        displayTip = Infinity;
        applyFrame();
      } else {
        displayTip = targetTip;
        applyFrame();
      }
    }

    function syncTarget() {
      if (media.matches) {
        targetTip = Infinity;
        return;
      }
      const scrollY = window.scrollY;
      const svgTop = svgDocTop - scrollY;
      const bottomWindow = cachedViewportHeight * 0.6;
      const bottomRatio = Math.min(1, Math.max(0, (scrollY - (cachedMaxScroll - bottomWindow)) / bottomWindow));
      const viewportLine = cachedViewportHeight * (0.82 + 0.18 * bottomRatio);
      targetTip = Math.max(36, viewportLine - svgTop);
    }

    function applyFrame() {
      let activeTrack: VineTrack | null = null;
      let maxActiveTo = -Infinity;

      for (const track of paths) {
        const distance = Math.max(1, track.to - track.from);
        const progress = Math.min(1, Math.max(0, (displayTip - track.from) / distance));

        if (progress !== track.progress) {
          const offset = String(DASH_LEN * (1 - progress));
          for (const layer of track.layers) {
            layer.style.strokeDashoffset = offset;
          }
          track.progress = progress;
          drawn.set(track.primary, progress);
        }

        if (progress > 0.01 && progress < 0.995 && track.to > maxActiveTo) {
          maxActiveTo = track.to;
          activeTrack = track;
        }
      }

      for (const item of reveals) {
        const shouldGrow = displayTip >= item.at;
        if (shouldGrow !== item.grown) {
          item.grown = shouldGrow;
          item.element.classList.toggle('is-grown', shouldGrow);
        }
      }

      if (sparkGroup) {
        if (!media.matches && activeTrack && activeTrack.samples.length > 0) {
          const pt = interpolateTrackPoint(activeTrack.samples, activeTrack.progress);
          sparkGroup.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
          if (!sparkActive) {
            sparkActive = true;
            sparkGroup.classList.add('is-active');
          }
        } else if (sparkActive) {
          sparkActive = false;
          sparkGroup.classList.remove('is-active');
        }
      }
    }

    function tick() {
      rafId = null;
      let needsAnotherFrame = false;

      if (!media.matches) {
        const diff = targetTip - displayTip;
        if (Math.abs(diff) > 0.4) {
          displayTip += diff * 0.22;
          needsAnotherFrame = true;
        } else if (diff !== 0) {
          displayTip = targetTip;
        }

        if (finePointer.matches && memoryList) {
          const force = -swayAngle * 0.11;
          swayVelocity = (swayVelocity + force) * 0.84;
          swayAngle += swayVelocity;
          if (Math.abs(swayAngle) > 0.015 || Math.abs(swayVelocity) > 0.015) {
            memoryList.style.setProperty('--vine-sway', `${swayAngle.toFixed(3)}deg`);
            needsAnotherFrame = true;
          } else if (swayAngle !== 0) {
            swayAngle = 0;
            swayVelocity = 0;
            memoryList.style.setProperty('--vine-sway', '0deg');
          }
        }
      }

      applyFrame();

      if (needsAnotherFrame) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function scheduleTick() {
      syncTarget();
      if (!media.matches && finePointer.matches && memoryList) {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY;
        lastScrollY = currentY;
        if (Math.abs(delta) > 0.5) {
          swayVelocity = Math.max(-2.4, Math.min(2.4, swayVelocity - delta * 0.022));
          swayAngle = Math.max(-2.6, Math.min(2.6, swayAngle));
        }
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function scheduleMeasure() {
      if (measureRafId !== null) return;
      measureRafId = requestAnimationFrame(() => {
        measureRafId = null;
        const w = rootEl.offsetWidth;
        const h = rootEl.offsetHeight;
        if (w !== lastMeasuredWidth || Math.abs(h - lastMeasuredHeight) >= 2) {
          measure();
        }
      });
    }

    const hoverCleanup: Array<() => void> = [];
    lowerSections.forEach((sec) => {
      const name = sec.dataset.vineSection || null;
      const enter = () => setHoveredSection(name);
      const leave = () => setHoveredSection((curr) => (curr === name ? null : curr));
      sec.addEventListener('mouseenter', enter);
      sec.addEventListener('mouseleave', leave);
      hoverCleanup.push(() => {
        sec.removeEventListener('mouseenter', enter);
        sec.removeEventListener('mouseleave', leave);
      });
    });

    galleryCards.forEach((card, idx) => {
      const enter = () => setHoveredGalleryIdx(idx);
      const leave = () => setHoveredGalleryIdx((curr) => (curr === idx ? null : curr));
      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);
      hoverCleanup.push(() => {
        card.removeEventListener('mouseenter', enter);
        card.removeEventListener('mouseleave', leave);
      });
    });

    ceremonies.forEach((ceremony, idx) => {
      const enter = () => setHoveredProgramIdx(idx);
      const leave = () => setHoveredProgramIdx((curr) => (curr === idx ? null : curr));
      ceremony.addEventListener('mouseenter', enter);
      ceremony.addEventListener('mouseleave', leave);
      hoverCleanup.push(() => {
        ceremony.removeEventListener('mouseenter', enter);
        ceremony.removeEventListener('mouseleave', leave);
      });
    });

    rootEl.classList.add('vine-active');
    measure();

    const trigger = ScrollTrigger.create({
      trigger: rootEl,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: scheduleTick,
      onRefresh: measure,
    });

    const resize = new ResizeObserver(scheduleMeasure);
    resize.observe(rootEl);
    resize.observe(storyAndProgram);
    media.addEventListener('change', measure);

    const visibility = new IntersectionObserver(
      ([entry]) => onStoryVisibilityChange(entry.isIntersecting),
      { rootMargin: '-10% 0px' }
    );
    visibility.observe(storyAndProgram);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (measureRafId !== null) cancelAnimationFrame(measureRafId);
      hoverCleanup.forEach((fn) => fn());
      trigger.kill();
      resize.disconnect();
      visibility.disconnect();
      media.removeEventListener('change', measure);
      rootEl.classList.remove('vine-active');
      memoryList?.style.removeProperty('--vine-sway');
      onStoryVisibilityChange(false);
    };
  }, [active, story, events, galleryCount, onStoryVisibilityChange]);

  const handleCardPulse = (index: number) => {
    setPulsedIdx(index);
    window.setTimeout(() => {
      setPulsedIdx((current) => (current === index ? null : current));
    }, 850);
  };

  const galleryLinks = Math.max(0, galleryCount - 1);

  return (
    <div className="memory-journey" ref={rootRef}>
      <svg aria-hidden="true" focusable="false" className="memory-vine">
        <defs>
          <linearGradient id="vine-bark-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#464d23" />
            <stop offset="45%" stopColor="#777438" />
            <stop offset="100%" stopColor="#515727" />
          </linearGradient>
          <linearGradient id="vine-sheen-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b59d52" />
            <stop offset="50%" stopColor="#edd996" />
            <stop offset="100%" stopColor="#c8af61" />
          </linearGradient>
          <linearGradient id="leaf-grad-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3c4920" />
            <stop offset="55%" stopColor="#6c7b37" />
            <stop offset="100%" stopColor="#a6aa54" />
          </linearGradient>
          <linearGradient id="leaf-grad-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#39461e" />
            <stop offset="55%" stopColor="#677634" />
            <stop offset="100%" stopColor="#9aa04d" />
          </linearGradient>
          <radialGradient id="flower-glow-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 224, 144, 0.42)" />
            <stop offset="55%" stopColor="rgba(218, 175, 92, 0.14)" />
            <stop offset="100%" stopColor="rgba(218, 175, 92, 0)" />
          </radialGradient>
          <radialGradient id="spark-glow-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9de" />
            <stop offset="35%" stopColor="#ffd873" />
            <stop offset="70%" stopColor="rgba(218, 167, 100, 0.3)" />
            <stop offset="100%" stopColor="rgba(218, 167, 100, 0)" />
          </radialGradient>

          {/* Curved Botanical Leaf Templates matching original BotanicalLeaf (sweeping gently off +X) */}
          <g id="tpl-vine-leaf-a" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 0 Q5 -4 8 -6" fill="none" stroke="#9b8946" strokeWidth="1.25" />
            <path
              d="M5 -4 C10 -15 24 -20 34 -16 C28 -4 16 1 5 -4 Z"
              fill="url(#leaf-grad-a)"
              stroke="#cfb96f"
              strokeWidth="0.8"
            />
            <path d="M6 -4.5 Q19 -11 31 -15" fill="none" stroke="#e4d491" strokeWidth="0.65" opacity="0.85" />
            <path
              d="M14 -8 L19 -14 M21 -11 L26 -15 M15 -7 L22 -6"
              fill="none"
              stroke="#e4d491"
              strokeWidth="0.45"
              opacity="0.55"
            />
          </g>

          <g id="tpl-vine-leaf-b" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 0 Q4.5 -3.5 7 -5.5" fill="none" stroke="#8e7d3f" strokeWidth="1.15" />
            <path
              d="M4.5 -3.5 C9 -13 21 -17 30 -13.5 C24.5 -3 14 1.2 4.5 -3.5 Z"
              fill="url(#leaf-grad-b)"
              stroke="#bfa85f"
              strokeWidth="0.75"
            />
            <path d="M5.5 -4 Q16.5 -9.5 27 -12.8" fill="none" stroke="#d8c67e" strokeWidth="0.6" opacity="0.8" />
            <path
              d="M12 -7 L16.5 -12 M18.5 -9.5 L22.5 -12.8 M13 -6 L19 -5"
              fill="none"
              stroke="#d8c67e"
              strokeWidth="0.42"
              opacity="0.52"
            />
          </g>

          <g id="tpl-vine-leaf-bud" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 0 Q3.5 -2.5 5.5 -4" fill="none" stroke="#9b8946" strokeWidth="1.05" />
            <path
              d="M3.5 -2.5 C7 -10 16 -13 22 -10 C18 -2.5 10 0.8 3.5 -2.5 Z"
              fill="url(#leaf-grad-a)"
              stroke="#d6c276"
              strokeWidth="0.7"
            />
            <path d="M4.5 -3 Q12 -7 19.5 -9.5" fill="none" stroke="#ebd999" strokeWidth="0.55" opacity="0.82" />
          </g>

          <g id="tpl-vine-leaf-pair" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M0 0 C5 -8 17 -15 28 -14 C23 -3 12 2 0 0 Z"
              fill="url(#leaf-grad-a)"
              stroke="#c9b46c"
              strokeWidth="0.75"
            />
            <path d="M1 -0.5 Q14 -7 25 -13" fill="none" stroke="#dfd08d" strokeWidth="0.65" opacity="0.85" />
            <path d="M10 -5 L15 -10 M16 -8 L21 -12" fill="none" stroke="#dfd08d" strokeWidth="0.45" opacity="0.55" />
            <path
              d="M-1 1 C-10 1 -20 7 -24 16 C-13 17 -4 11 -1 1 Z"
              fill="url(#leaf-grad-b)"
              stroke="#bfa85f"
              strokeWidth="0.75"
            />
            <path d="M-2 2 Q-12 8 -21 14.5" fill="none" stroke="#d8c67e" strokeWidth="0.6" opacity="0.8" />
            <path d="M-9 6 L-14 7 M-14 10 L-19 11" fill="none" stroke="#d8c67e" strokeWidth="0.45" opacity="0.55" />
          </g>
        </defs>

        {/* LAYER 1: All Vine Stems, Branches & Tendrils (always rendered UNDER leaves & blossoms) */}
        <g className="vine-stems-layer">
          <g className="vine-heart-glow vine-growth">
            <circle r="150" fill="url(#flower-glow-grad)" />
          </g>
          <VinePathGroup className="vine-lead-group" />
          <path className="vine-tendril vine-countdown-curl" pathLength={PATH_SCALE} />
          <VinePathGroup className="vine-neck-group" />
          <path className="vine-tendril vine-lead-tendril" pathLength={PATH_SCALE} />

          {story.map((item, idx) => {
            const isHighlighted = hoveredIdx === idx || pulsedIdx === idx;
            return (
              <g key={item.year + item.title}>
                <VinePathGroup className="vine-stem-group" dataSeg={`story-stem-${idx}`} />
                <VinePathGroup
                  className={`vine-twig-group${isHighlighted ? ' is-highlighted' : ''}`}
                  isTwig
                  dataSeg={`story-twig-${idx}`}
                />
                <path className="vine-tendril" pathLength={PATH_SCALE} data-seg={`story-tendril-${idx}`} />
              </g>
            );
          })}

          {events.length > 0 && <VinePathGroup className="program-bridge-group" />}
          {events.map((item, idx) => {
            const isHighlighted = hoveredProgramIdx === idx;
            return (
              <g key={item.time + item.title}>
                <VinePathGroup className="program-stem-group" dataSeg={`program-stem-${idx}`} />
                <VinePathGroup
                  className={`vine-twig-group${isHighlighted ? ' is-highlighted' : ''}`}
                  isTwig
                  dataSeg={`program-twig-${idx}`}
                />
                <path className="vine-tendril" pathLength={PATH_SCALE} data-seg={`program-tendril-${idx}`} />
              </g>
            );
          })}

          {/* Location + RSVP + Gifts + Guestbook stems & branches */}
          {LOWER_SECTIONS.map((name, idx) => {
            const isHighlighted = hoveredSection === name;
            return (
              <g key={name}>
                <VinePathGroup className="vine-stem-group" dataSeg={`lower-stem-${idx}`} />
                <VinePathGroup
                  className={`vine-twig-group${isHighlighted ? ' is-highlighted' : ''}`}
                  isTwig
                  dataSeg={`lower-twig-${idx}`}
                />
                <path className="vine-tendril" pathLength={PATH_SCALE} data-seg={`lower-tendril-${idx}`} />
              </g>
            );
          })}

          {/* Gallery Constellation Stems (Entry -> Photo 1 -> Photo 2 -> ... -> Photo N -> Exit) */}
          {galleryCount > 0 && (
            <g>
              <VinePathGroup className="vine-stem-group" dataSeg="gallery-entry-stem" />
              <VinePathGroup
                className={`vine-twig-group${hoveredGalleryIdx === 0 ? ' is-highlighted' : ''}`}
                isTwig
                dataSeg="gallery-entry-twig"
              />
              {Array.from({ length: galleryLinks }).map((_, k) => (
                <g key={`g-link-stem-${k}`}>
                  <VinePathGroup
                    className={`gallery-link-group${hoveredGalleryIdx === k + 1 ? ' is-highlighted' : ''}`}
                    isTwig
                    dataSeg={`gallery-link-${k}`}
                  />
                  <path className="vine-tendril" pathLength={PATH_SCALE} data-seg={`gallery-tendril-${k}`} />
                </g>
              ))}
              <VinePathGroup className="vine-stem-group" dataSeg="gallery-exit-stem" />
            </g>
          )}

          <VinePathGroup className="vine-tail-group" />
          <VinePathGroup className="vine-heart-group" />
        </g>

        {/* LAYER 2: Botanical Leaves & Brass Clasps (rendered OVER stems, UNDER blossoms) */}
        <g className="vine-leaves-layer">
          <g className="vine-foliage-layer" />
          <g className="vine-seed vine-growth">
            <BotanicalLeaf variant="pair" scale={0.95} />
          </g>

          {story.map((item, idx) => (
            <g key={item.year + item.title}>
              <g className="vine-twig-leaf vine-growth" data-seg={`story-twig-leaf-${idx}`}>
                <BotanicalLeaf variant="droop" scale={0.85} />
              </g>
              <g className="vine-clasp vine-growth" data-seg={`story-clasp-${idx}`}>
                <circle r="2.6" fill="#f3d88e" stroke="#6f5321" strokeWidth="0.9" />
              </g>
            </g>
          ))}

          {events.map((item, idx) => (
            <g key={item.time + item.title}>
              <g className="vine-clasp vine-growth" data-seg={`program-clasp-${idx}`}>
                <circle r="2.6" fill="#f3d88e" stroke="#6f5321" strokeWidth="0.9" />
              </g>
            </g>
          ))}

          {LOWER_SECTIONS.map((name, idx) => (
            <g key={name}>
              <g className="vine-twig-leaf vine-growth" data-seg={`lower-twig-leaf-${idx}`}>
                <BotanicalLeaf variant="droop" scale={0.85} />
              </g>
              <g className="vine-clasp vine-growth" data-seg={`lower-clasp-${idx}`}>
                <circle r="2.6" fill="#f3d88e" stroke="#6f5321" strokeWidth="0.9" />
              </g>
            </g>
          ))}

          {galleryCount > 0 && (
            <g className="vine-twig-leaf vine-growth" data-seg="gallery-entry-twig-leaf">
              <BotanicalLeaf variant="droop" scale={0.85} />
            </g>
          )}
        </g>

        {/* LAYER 3: Rumdul Blossoms, Buds & Active Spark (always rendered ON TOP of all vine connections) */}
        <g className="vine-flowers-layer">
          <g className="vine-origin-node vine-growth vine-flower-node">
            <BlossomCluster href={flowerBud} size={26} isBud />
          </g>
          <g className="vine-countdown-flower vine-growth vine-flower-node">
            <BlossomCluster href={flowerAngle} size={32} withClusterLeaves />
          </g>
          <g className="vine-hero-flower vine-growth vine-flower-node">
            <BlossomCluster href={flowerOpen} size={52} withClusterLeaves />
          </g>

          {story.map((item, idx) => {
            const isHighlighted = hoveredIdx === idx || pulsedIdx === idx;
            return (
              <g
                key={item.year + item.title}
                data-seg={`story-node-${idx}`}
                className={`vine-node vine-growth vine-flower-node${isHighlighted ? ' is-highlighted' : ''}`}
              >
                <BlossomCluster
                  href={idx % 2 === 0 ? flowerAngle : flowerOpen}
                  size={38}
                  withClusterLeaves
                />
              </g>
            );
          })}

          {events.length > 0 && (
            <g data-seg="program-header-node" className="vine-node vine-growth vine-flower-node">
              <BlossomCluster href={flowerOpen} size={38} withClusterLeaves />
            </g>
          )}
          {events.map((item, idx) => (
            <g
              key={item.time + item.title}
              data-seg={`program-node-${idx}`}
              className={`vine-node vine-growth vine-flower-node${hoveredProgramIdx === idx ? ' is-highlighted' : ''}`}
            >
              <BlossomCluster
                href={idx % 2 === 0 ? flowerOpen : flowerAngle}
                size={32}
                withClusterLeaves
              />
            </g>
          ))}

          {LOWER_SECTIONS.map((name, idx) => {
            const isHighlighted = hoveredSection === name;
            const colorIdx = idx + story.length;
            return (
              <g
                key={name}
                data-seg={`lower-node-${idx}`}
                className={`vine-node vine-growth vine-flower-node${isHighlighted ? ' is-highlighted' : ''}`}
              >
                <BlossomCluster
                  href={colorIdx % 2 === 0 ? flowerAngle : flowerOpen}
                  size={36}
                  withClusterLeaves
                />
              </g>
            );
          })}

          {galleryCount > 0 && (
            <g>
              <g className="vine-node vine-growth vine-flower-node" data-seg="gallery-entry-node">
                <BlossomCluster href={flowerOpen} size={36} withClusterLeaves />
              </g>
              {Array.from({ length: galleryCount }).map((_, k) => (
                <g
                  key={`g-node-${k}`}
                  data-seg={`gallery-node-${k}`}
                  className={`vine-node vine-growth vine-flower-node${hoveredGalleryIdx === k ? ' is-highlighted' : ''}`}
                >
                  <BlossomCluster
                    href={k % 2 === 0 ? flowerAngle : flowerOpen}
                    size={28}
                    withClusterLeaves={false}
                  />
                </g>
              ))}
            </g>
          )}

          <g className="vine-heart-bud vine-growth vine-flower-node">
            <BlossomCluster href={flowerBud} size={30} isBud />
          </g>
          <g className="vine-end vine-growth vine-flower-node">
            <BlossomCluster href={flowerOpen} size={40} withClusterLeaves />
          </g>

          <g className="vine-spark">
            <circle r="16" fill="url(#spark-glow-grad)" />
            <circle r="3.4" fill="#fff7d6" />
          </g>
        </g>
      </svg>

      {children}

      <div className="story-and-program">
        {/* Ambient golden pollen motes around the dark navy backdrop */}
        <div className="vine-ambient-motes" aria-hidden="true">
          {AMBIENT_MOTES.map((mote, idx) => (
            <span
              key={idx}
              className="vine-mote"
              style={{
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                animationDelay: mote.delay,
                animationDuration: mote.duration,
              }}
            />
          ))}
        </div>

        <section id="story" className="memory-story" aria-labelledby="memory-title">
          <header className="memory-heading">
            <h2 id="memory-title" lang="km" className="font-moulpali text-gold-gradient">
              ដំណើររឿងស្នេហា
            </h2>
            <div className="memory-heading-ornament" aria-hidden="true">
              <span className="memory-ornament-line" />
              <img src={flowerOpen} alt="" className="memory-ornament-flower" />
              <span className="memory-ornament-line" />
            </div>
            <p className="font-script text-gold-300">Our Love Story</p>
            <p lang="km" className="memory-intro font-khmer-serif">
              គ្រប់ពេលវេលាដែលយើងបានឆ្លងកាត់ជាមួយគ្នា គឺជាចំណងនិស្ស័យដែលមិនអាចកាត់ថ្លៃបាន
            </p>
          </header>

          <ol className="memory-list">
            {story.map((item, idx) => (
              <li key={item.year + item.title} className="memory-row">
                <article
                  className={`memory-print${pulsedIdx === idx ? ' is-pulsed' : ''}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx((curr) => (curr === idx ? null : curr))}
                  onClick={() => handleCardPulse(idx)}
                >
                  <span className="memory-eyelet" aria-hidden="true" />
                  <div className="memory-pendant">
                    {item.imageUrl && (
                      <div className="memory-frame">
                        <div
                          className="memory-photo"
                          style={{ backgroundImage: `url("${flowerOpen}")` }}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                              e.currentTarget.hidden = true;
                            }}
                          />
                        </div>
                      </div>
                    )}
                    <div className="memory-caption">
                      <div className="memory-year">{item.year}</div>
                      <h3 lang="km" className="font-moulpali">
                        {item.khmerTitle}
                      </h3>
                      <p className="memory-title-en">{item.title}</p>
                      <div className="memory-caption-ornament" aria-hidden="true">
                        <span className="memory-ornament-line" />
                        <img src={flowerOpen} alt="" className="memory-ornament-flower" />
                        <span className="memory-ornament-line" />
                      </div>
                      <p className="memory-full-date">
                        <span lang="km" className="font-khmer">
                          {item.khmerDate}
                        </span>
                      </p>
                      <p lang="km" className="memory-description font-khmer">
                        {item.khmerDescription}
                      </p>
                      <p className="memory-description-en">{item.description}</p>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <EventTimeline events={events} />
      </div>

      {afterTimeline}
    </div>
  );
}
