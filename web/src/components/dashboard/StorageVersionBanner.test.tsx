import { render, screen } from '@testing-library/react';
import { StorageVersionBanner } from './StorageVersionBanner';

jest.mock('@/storage', () => ({
  createStorage: jest.fn(),
  CURRENT_VERSION: '1',
  VERSION_KEY: 'tm_version',
}));
import { createStorage } from '@/storage';

describe('StorageVersionBanner', () => {
  it('renders nothing when no mismatch', () => {
    (createStorage as jest.Mock).mockReturnValue({
      read: jest.fn(),
      write: jest.fn(),
      clear: jest.fn(),
      version: '1',
      versionMismatch: false,
    } as any);
    const { container } = render(<StorageVersionBanner />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders an alert when mismatch', () => {
    (createStorage as jest.Mock).mockReturnValue({
      read: jest.fn(),
      write: jest.fn(),
      clear: jest.fn(),
      version: '0',
      versionMismatch: true,
    } as any);
    render(<StorageVersionBanner />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});


