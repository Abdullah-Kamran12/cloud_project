import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('Abdullah Cloud DevOps Portal', () => {
  it('renders the portal heading and version', () => {
    render(<App />)
    expect(screen.getByText('Abdullah Cloud DevOps Portal')).toBeInTheDocument()
    expect(screen.getByText(/Release: v1.0/)).toBeInTheDocument()
  })

  it('increments health checks on click', () => {
    render(<App />)
    const button = screen.getByRole('button')
    fireEvent.click(button)
    expect(button).toHaveTextContent('Health Checks: 1')
  })
})
