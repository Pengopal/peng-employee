import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vite-plus/test';
import { GUIDES, SECTOR_GROUP_IDS, SECTOR_GROUPS } from '@peng/shared/guides';
import { en } from '@/copy/en.ts';
import { renderPage } from '@/test/render.tsx';
import { GuidesPage } from './GuidesPage.tsx';

const noop = () => {};
const titles = async () => {
  await screen.findByRole('heading', { level: 1, name: en.guides.title });
  return (await screen.findAllByRole('article')).map((a) => a.getAttribute('aria-label'));
};

describe('GuidesPage', () => {
  it('lists every guide with no filter', async () => {
    await renderPage(<GuidesPage onFilter={noop} />);
    expect(await titles()).toHaveLength(GUIDES.length);
  });
  it('a sector shows that sector and the guides for everyone', async () => {
    await renderPage(<GuidesPage sector="retail" onFilter={noop} />);
    const want = GUIDES.filter((g) => g.sectors.includes('retail') || g.sectors.includes('all'));
    expect(await titles()).toEqual(expect.arrayContaining(want.map((g) => g.title)));
    expect(await titles()).toHaveLength(want.length);
  });
  it('a sector lists its own guides before the general ones', async () => {
    await renderPage(<GuidesPage sector="retail" onFilter={noop} />);
    const own = GUIDES.filter((g) => g.sectors.includes('retail')).length;
    const shown = await titles();
    const isOwn = (t: string | null) =>
      GUIDES.find((g) => g.title === t)!.sectors.includes('retail');
    expect(shown.slice(0, own).every(isOwn)).toBe(true);
  });
  it('an area shows only that area', async () => {
    await renderPage(<GuidesPage area="money" onFilter={noop} />);
    const want = GUIDES.filter((g) => g.area === 'money');
    expect(await titles()).toHaveLength(want.length);
  });
  it('filters show plain names, never industry codes', async () => {
    await renderPage(<GuidesPage sector="food-drink" onFilter={noop} />);
    await titles();
    const filters = screen.getByRole('group', { name: en.guides.filters.label });
    expect(filters.textContent).not.toMatch(/\d/);
  });
  it('sector labels match the shared library', () => {
    for (const id of SECTOR_GROUP_IDS) expect(en.guides.sectors[id]).toBe(SECTOR_GROUPS[id].label);
  });
});
