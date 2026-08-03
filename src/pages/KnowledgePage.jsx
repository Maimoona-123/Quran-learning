import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Hand, MoonStar, Sunrise, BookHeart, Users, Landmark, GraduationCap } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { DUAS, SALAH_GUIDE, RAMADAN_GUIDE, ISLAMIC_STORIES, PROPHETS, HISTORY_TIMELINE, BASICS } from '../data/knowledgeData';

const TABS = [
  { id: 'duas', label: 'Daily Duas', icon: Hand },
  { id: 'salah', label: 'Salah Guide', icon: MoonStar },
  { id: 'ramadan', label: 'Ramadan Guide', icon: Sunrise },
  { id: 'stories', label: 'Islamic Stories', icon: BookHeart },
  { id: 'prophets', label: "Prophets' Stories", icon: Users },
  { id: 'history', label: 'Islamic History', icon: Landmark },
  { id: 'basics', label: 'Basic Education', icon: GraduationCap },
];

export default function KnowledgePage() {
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState(params.get('tab') || 'duas');

  useEffect(() => {
    setParams({ tab }, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  return (
    <section className="relative py-14 md:py-20">
      <div className="absolute inset-0 islamic-pattern opacity-[0.04] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeading
          eyebrow="Islamic Knowledge"
          arabicEyebrow="العلم النافع"
          title="Grow your understanding"
          subtitle="Practical guides and stories for everyday Islamic life &mdash; written to be read in a few quiet minutes."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                tab === id ? 'bg-onyx text-cream border-brown' : 'border-beige-dark/50 text-brown/70 hover:bg-cream-deep'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>

        {tab === 'duas' && <DuasTab />}
        {tab === 'salah' && <SalahTab />}
        {tab === 'ramadan' && <RamadanTab />}
        {tab === 'stories' && <StoriesTab />}
        {tab === 'prophets' && <ProphetsTab />}
        {tab === 'history' && <HistoryTab />}
        {tab === 'basics' && <BasicsTab />}
      </div>
    </section>
  );
}

function DuasTab() {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {DUAS.map((d) => (
        <div key={d.id} className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
          <span className="text-xs font-semibold uppercase tracking-wide text-gold-deep">{d.category}</span>
          <h3 className="font-display text-xl font-semibold text-brown-deep mt-1 mb-4">{d.title}</h3>
          <p className="arabic-text text-2xl text-brown-deep text-right mb-4">{d.arabic}</p>
          <p className="text-sm italic text-brown/60 mb-2">{d.transliteration}</p>
          <p className="text-sm text-brown/85 leading-relaxed mb-3">{d.translation}</p>
          <p className="text-xs text-brown/40">{d.reference}</p>
        </div>
      ))}
    </div>
  );
}

function SalahTab() {
  return (
    <div className="space-y-10">
      <p className="text-brown/75 leading-relaxed max-w-3xl mx-auto text-center">{SALAH_GUIDE.intro}</p>
      <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4">
        {SALAH_GUIDE.prayers.map((p) => (
          <div key={p.name} className="p-5 rounded-2xl bg-surface/70 border border-beige/70 text-center">
            <p className="font-display text-lg font-semibold text-brown-deep">{p.name}</p>
            <p className="text-xs text-gold-deep font-semibold mt-1">{p.rakahs}</p>
            <p className="text-xs text-brown/55 mt-2 leading-relaxed">{p.time}</p>
          </div>
        ))}
      </div>
      <div>
        <h3 className="font-display text-2xl font-semibold text-brown-deep mb-5 text-center">Step by step</h3>
        <ol className="space-y-4 max-w-2xl mx-auto">
          {SALAH_GUIDE.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 p-5 rounded-2xl bg-surface/60 border border-beige/60">
              <span className="shrink-0 w-8 h-8 rounded-full bg-onyx text-cream flex items-center justify-center font-display font-bold text-sm">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-brown-deep">{s.title}</p>
                <p className="text-sm text-brown/70 leading-relaxed mt-1">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function RamadanTab() {
  return (
    <div className="space-y-10 max-w-3xl mx-auto">
      <p className="text-brown/75 leading-relaxed text-center">{RAMADAN_GUIDE.intro}</p>

      <div>
        <h3 className="font-display text-xl font-semibold text-brown-deep mb-4">Pillars of the fast</h3>
        <ul className="space-y-2">
          {RAMADAN_GUIDE.pillarsOfFast.map((p) => (
            <li key={p} className="p-4 rounded-xl bg-surface/60 border border-beige/60 text-brown/80 text-sm">{p}</li>
          ))}
        </ul>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {RAMADAN_GUIDE.suhoorIftar.map((s) => (
          <div key={s.title} className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
            <h4 className="font-display text-lg font-semibold text-brown-deep mb-2">{s.title}</h4>
            <p className="text-sm text-brown/70 leading-relaxed">{s.detail}</p>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-onyx text-cream text-center">
        <p className="text-xs uppercase tracking-widest text-gold-soft font-semibold mb-3">Dua for breaking the fast</p>
        <p className="arabic-text text-2xl text-gold-soft mb-3">{RAMADAN_GUIDE.iftarDua.arabic}</p>
        <p className="text-sm italic text-cream/70 mb-2">{RAMADAN_GUIDE.iftarDua.transliteration}</p>
        <p className="text-sm text-cream/85">{RAMADAN_GUIDE.iftarDua.translation}</p>
      </div>

      <div className="p-6 rounded-2xl bg-gold-soft/15 border border-gold-deep/30">
        <h4 className="font-display text-lg font-semibold text-brown-deep mb-2">Laylatul Qadr</h4>
        <p className="text-sm text-brown/75 leading-relaxed">{RAMADAN_GUIDE.laylatulQadr}</p>
      </div>
    </div>
  );
}

function StoriesTab() {
  return (
    <div className="grid md:grid-cols-2 gap-5">
      {ISLAMIC_STORIES.map((s) => (
        <div key={s.id} className="p-6 rounded-2xl bg-surface/70 border border-beige/70">
          <h3 className="font-display text-xl font-semibold text-brown-deep mb-3">{s.title}</h3>
          <p className="text-sm text-brown/75 leading-relaxed">{s.summary}</p>
        </div>
      ))}
    </div>
  );
}

function ProphetsTab() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {PROPHETS.map((p) => (
        <div key={p.name} className="p-5 rounded-2xl bg-surface/70 border border-beige/70">
          <h4 className="font-display text-lg font-semibold text-brown-deep mb-1.5">{p.name}</h4>
          <p className="text-sm text-brown/70 leading-relaxed">{p.note}</p>
        </div>
      ))}
    </div>
  );
}

function HistoryTab() {
  return (
    <div className="max-w-2xl mx-auto relative pl-8 border-l-2 border-beige-dark/50 space-y-8">
      {HISTORY_TIMELINE.map((h) => (
        <div key={h.year} className="relative">
          <span className="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-gold-deep border-4 border-cream" />
          <p className="font-display text-lg font-bold text-gold-deep">{h.year}</p>
          <p className="text-sm text-brown/75 leading-relaxed mt-1">{h.event}</p>
        </div>
      ))}
    </div>
  );
}

function BasicsTab() {
  return (
    <div className="space-y-10 max-w-3xl mx-auto">
      <div>
        <h3 className="font-display text-xl font-semibold text-brown-deep mb-4">The Five Pillars of Islam</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {BASICS.fivePillars.map((p) => (
            <div key={p.name} className="p-5 rounded-2xl bg-surface/70 border border-beige/70">
              <p className="font-semibold text-brown-deep">{p.name}</p>
              <p className="text-sm text-brown/70 mt-1 leading-relaxed">{p.detail}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-display text-xl font-semibold text-brown-deep mb-4">The Six Articles of Faith</h3>
        <ul className="grid sm:grid-cols-2 gap-3">
          {BASICS.sixArticles.map((a) => (
            <li key={a} className="p-4 rounded-xl bg-surface/60 border border-beige/60 text-sm text-brown/80">{a}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-display text-xl font-semibold text-brown-deep mb-4">Qur&rsquo;an at a glance</h3>
        <ul className="space-y-2">
          {BASICS.quranFacts.map((f) => (
            <li key={f} className="p-4 rounded-xl bg-surface/60 border border-beige/60 text-sm text-brown/80">{f}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
