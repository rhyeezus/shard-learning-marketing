'use client';

/* TEMP preview-only route — renders section-2 Pedagogy on the dark surface with a
 * simulated fixed nav so the top-anchored masking is representative. Delete later. */

import { WorldScene } from '@/components/main-lab/WorldScene';
import { PedagogyExplainer } from '@/components/main-lab/PedagogyExplainer';
import { THEMES } from '@/components/main-lab/theme';

export default function S2Preview() {
  return (
    <main style={{ background: '#1E0F30', minHeight: '100vh' }} className="rounded-t-[2.5rem]">
      {/* simulated fixed nav (glass) */}
      <div className="fixed top-0 inset-x-0 h-16 z-50 flex items-center px-6"
        style={{ background: 'rgba(20,12,40,0.6)', backdropFilter: 'blur(8px)' }}>
        <span className="text-white font-bold text-sm">Shard Learning</span>
      </div>
      <WorldScene>
        <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
          <PedagogyExplainer t={THEMES.lava} />
        </div>
      </WorldScene>
    </main>
  );
}
