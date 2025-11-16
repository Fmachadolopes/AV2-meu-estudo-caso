import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import api from '../../services/api'

interface Aluno {
  id: number;
  nome: string;
  email: string;
  curso: string;
}

export default function DetalhesScreen() {
  const [aluno, setAluno] = useState<Aluno | null>(null)
  const [loading, setLoading] = useState(true)
  const { id } = useLocalSearchParams()

  useEffect(() => {
    async function fetchDetalhes() {
      try {
        const response = await api.get(`/alunos/${id}`)
        setAluno(response.data)
      } catch (error) {
        console.error("Erro ao buscar detalhes:", error)
      } finally {
        setLoading(false)
      }
    }
    if (id) {
      fetchDetalhes()
    }
  }, [id])

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Carregando...</Text>
      </View>
    )
  }

  if (!aluno) {
    return (
      <View style={styles.centered}>
        <Text>Aluno não encontrado.</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{aluno.nome}</Text>
      <Text style={styles.detail}>Email: {aluno.email}</Text>
      <Text style={styles.detail}>Curso: {aluno.curso}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  detail: {
    fontSize: 18,
    marginBottom: 8,
  },
})