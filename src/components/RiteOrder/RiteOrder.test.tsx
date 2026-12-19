import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import '@testing-library/jest-dom';
import { RITE_ORDER_NOTES } from '../../constants/riteOrder';
import RiteOrder from './RiteOrder';

describe('RiteOrder', () => {
  it('links to the live product', () => {
    render(<RiteOrder />);
    const liveLinks = screen.getAllByRole('link', {
      name: /open riteorder\.com/,
    });
    expect(liveLinks.length).toBeGreaterThan(0);
    liveLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', 'https://riteorder.com/');
    });
  });

  it('covers what it does, how it is built, the hard parts, and testing', () => {
    render(<RiteOrder />);
    ['what it does', "how it's built", 'the hard parts', 'testing'].forEach(
      (name) => {
        expect(
          screen.getByRole('heading', { level: 2, name })
        ).toBeInTheDocument();
      }
    );
  });

  it('points every screenshot pin at a section on the page', () => {
    const { container } = render(<RiteOrder />);
    const pinned = RITE_ORDER_NOTES.filter((note) => note.pin);
    expect(screen.getAllByTestId(/^pin-/)).toHaveLength(pinned.length);
    pinned.forEach((note) => {
      expect(screen.getByTestId(`pin-${note.id}`)).toHaveAttribute(
        'href',
        `#${note.id}`
      );
      expect(container.querySelector(`#${note.id} h3`)).toHaveTextContent(
        note.title
      );
    });
  });

  it('lights the matching pin while a note is hovered', async () => {
    render(<RiteOrder />);
    const [first] = RITE_ORDER_NOTES;
    const pin = screen.getByTestId(`pin-${first.id}`);
    const note = screen.getByRole('link', {
      name: new RegExp(first.summary),
    });

    expect(pin).toHaveAttribute('data-active', 'false');
    await userEvent.hover(note);
    expect(pin).toHaveAttribute('data-active', 'true');
    await userEvent.unhover(note);
    expect(pin).toHaveAttribute('data-active', 'false');
  });
});
