import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import App from '../App';
import axios from 'axios';

vi.mock('axios');

describe('E-Commerce App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('renders header with navigation', () => {
    axios.get.mockResolvedValue({ data: [] });
    render(<App />);
    expect(screen.getByText(/E-Commerce Store/i)).toBeInTheDocument();
    expect(screen.getByText(/🏠 Home/i)).toBeInTheDocument();
    expect(screen.getByText(/📦 Products/i)).toBeInTheDocument();
  });

  test('loads and displays products', async () => {
    const mockProducts = [
      { id: 1, name: 'Laptop', price: 999, description: 'High-performance laptop' },
      { id: 2, name: 'Mouse', price: 25, description: 'Wireless mouse' }
    ];
    axios.get.mockResolvedValue({ data: mockProducts });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Laptop')).toBeInTheDocument();
      expect(screen.getByText('Mouse')).toBeInTheDocument();
    });
  });

  test('adds product to cart', async () => {
    const mockProducts = [
      { id: 1, name: 'Laptop', price: 999, description: 'Test' }
    ];
    axios.get.mockResolvedValue({ data: mockProducts });
    axios.post.mockResolvedValue({ data: { id: 1 } });

    render(<App />);

    await waitFor(() => screen.getByText('Laptop'));
    
    const addButton = screen.getAllByText(/🛒 Add to Cart/i)[0];
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText(/Cart \(1\)/i)).toBeInTheDocument();
    });
  });

  test('displays empty cart message', async () => {
    axios.get.mockResolvedValue({ data: [] });
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
    });
  });
});
