import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'

describe('Abdullah Cloud DevOps Portal', () => {
  it('renders the portal heading and version', () => {
    render(<App />)
    expect(screen.getByText(/Abdullah Cloud DevOps Portal/i)).toBeInTheDocument()
    expect(screen.getByTestId('app-version')).toHaveTextContent(/Release:/i)
  })

  it('increments health checks on click', () => {
    render(<App />)
    const btn = screen.getByRole('button')
    expect(btn).toHaveTextContent('Health Checks: 0')
    fireEvent.click(btn)
    expect(btn).toHaveTextContent('Health Checks: 1')
  })
})
