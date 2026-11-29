import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vite-plus/test';
import { en } from '../copy/en.ts';
import { Shell } from './Shell.tsx';

describe('Shell', () => {
  it('shows the logo, the page and a footer with attribution and the privacy note from en.ts', () => {
    render(
      <Shell>
        <p>Page body</p>
      </Shell>,
    );
    expect(screen.getByRole('img', { name: en.app.name })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveTextContent('Page body');
    const footer = screen.getByRole('contentinfo');
    for (const line of Object.values(en.footer.sources)) expect(footer).toHaveTextContent(line);
    expect(footer).toHaveTextContent(en.footer.privacy);
    expect(footer).toHaveTextContent(en.footer.notAdvice);
    expect(footer).toHaveTextContent(/Open Government Licence/);
    expect(footer).toHaveTextContent(/public domain/);
  });

  it('has a skip link to the main content', () => {
    render(<Shell>x</Shell>);
    const skip = screen.getByRole('link', { name: en.app.skipToContent });
    expect(skip).toHaveAttribute('href', '#main');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
  });
});
