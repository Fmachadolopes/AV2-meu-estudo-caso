import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { BrowserRouter as Router } from 'react-router-dom'
import Alunos from './Alunos'
import api from '../services/api'
import { vi } from 'vitest'

vi.mock('../services/api')

describe('Alunos Page', () => {
  it('should render the component and display the title', async () => {
    
    const mockAlunos = [
      { id: 1, nome: 'Ana', email: 'ana@teste.com', curso: 'ADS' },
      { id: 2, nome: 'Bruno', email: 'bruno@teste.com', curso: 'GTI' }
    ]
    
    api.get.mockResolvedValue({ data: mockAlunos })

    render(
      <Router>
        <Alunos />
      </Router>
    )

    await waitFor(() => {
      expect(screen.getByText('Alunos')).toBeInTheDocument()
    })
  })
  
  it('should render list items', async () => {
    const mockAlunos = [
      { id: 1, nome: 'Ana', email: 'ana@teste.com', curso: 'ADS' },
      { id: 2, nome: 'Bruno', email: 'bruno@teste.com', curso: 'GTI' }
    ]
    
    api.get.mockResolvedValue({ data: mockAlunos })

    render(
      <Router>
        <Alunos />
      </Router>
    )

    await waitFor(() => {
      expect(screen.getByText('Ana')).toBeInTheDocument()
      expect(screen.getByText('Bruno')).toBeInTheDocument()
    })
  })
})