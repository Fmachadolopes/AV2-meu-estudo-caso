import { useState, useEffect } from 'react'
import { Container, Card, Button } from 'react-bootstrap'
import { useParams, Link } from 'react-router-dom'
import api from '../services/api'

function Detalhes() {
  const [aluno, setAluno] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    async function fetchDetalhes() {
      try {
        const response = await api.get(`/alunos/${id}`)
        setAluno(response.data)
      } catch (error) {
        console.error("Erro ao buscar detalhes:", error)
      }
    }
    if (id) {
      fetchDetalhes()
    }
  }, [id])

  if (!aluno) {
    return (
      <Container className="mt-4">
        <Card>
          <Card.Header>
            <h2>Carregando...</h2>
          </Card.Header>
          <Card.Body>
            <p>Buscando dados...</p>
          </Card.Body>
        </Card>
      </Container>
    )
  }

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header>
          <h2>{aluno.nome}</h2>
        </Card.Header>
        <Card.Body>
          <p><strong>Email:</strong> {aluno.email}</p>
          <p><strong>Curso:</strong> {aluno.curso}</p>
          <Button as={Link} to="/" variant="primary">Voltar</Button>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Detalhes