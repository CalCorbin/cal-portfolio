import { render, screen } from '@testing-library/react';

import '@testing-library/jest-dom';
import ToastNotification from './ToastNotification';

const setup = (deleteTime: number) =>
  render(<ToastNotification message="Hello world" deleteTime={deleteTime} />);

describe('ToastNotification', () => {
  it('announces the message', () => {
    setup(2000);
    expect(screen.getByRole('status')).toHaveTextContent('Hello world');
  });

  it('starts hiding after deleteTime', () => {
    setup(1000);
    expect(screen.getByRole('status')).toHaveStyle({
      animationDelay: '1000ms',
    });
  });
});
