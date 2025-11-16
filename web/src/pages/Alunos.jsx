import { useState, useEffect } from 'react'
import { Container, Card, ListGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import api from '../services/api'

function Alunos() {
  const [alunos, setAlunos] = useState([])

  useEffect(() => {
    async function fetchAlunos() {
      try {
        const response = await api.get('/alunos')
        setAlunos(response.data)
      } catch (error) {
        console.error("Erro ao buscar alunos:", error)
      }
    }
    fetchAlunos()
  }, [])

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header>
          <h2>Alunos</h2>
        </Card.Header>
        <Card.Body>
          <ListGroup variant="flush">
            {alunos.length > 0 ? (
              alunos.map((aluno) => (
                <ListGroup.Item 
                  key={aluno.id} 
                  as={Link} 
                  to={`/detalhes/${aluno.id}`}
                  action
                >
                  {aluno.nome}
                </ListGroup.Item>
              ))
            ) : (
              <ListGroup.Item>Nenhum aluno encontrado.</ListGroup.Item>
            )}
          </ListGroup>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Alunos