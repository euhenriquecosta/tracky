import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useAppContext } from '../../lib/context/app-context';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { formatTime, formatTimeDetailed, formatDate } from '../../lib/utils/time';
import { TimeSession } from '../../lib/types';

export default function ProjectDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    projects,
    timerState,
    startTimer,
    pauseTimer,
    stopTimer,
    updateProject,
    deleteProject,
    getSessionsByProject
  } = useAppContext();

  const project = projects.find(p => p.id === id);
  const projectSessions = project ? getSessionsByProject(project.id) : [];

  if (!project) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <FontAwesome name="exclamation-triangle" size={64} color="#ef4444" />
          <Text style={{ fontSize: 20, fontWeight: '600', color: '#111827', marginTop: 16, marginBottom: 20 }}>
            Projeto não encontrado
          </Text>
          <Button
            title="Voltar"
            onPress={() => router.back()}
            variant="primary"
          />
        </View>
      </SafeAreaView>
    );
  }

  const isCurrentProject = timerState.currentProjectId === project.id;
  const isRunning = timerState.isRunning && isCurrentProject;
  const isPaused = isCurrentProject && !timerState.isRunning && timerState.elapsedTime > 0;

  const handleStartTimer = () => {
    if (timerState.isRunning && !isCurrentProject) {
      Alert.alert(
        'Timer já está rodando',
        'Existe outro projeto com timer ativo. Deseja parar o timer atual e iniciar este?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Sim',
            onPress: async () => {
              await stopTimer();
              startTimer(project.id);
            }
          },
        ]
      );
    } else {
      startTimer(project.id);
    }
  };

  const handlePauseTimer = () => {
    pauseTimer();
  };

  const handleStopTimer = () => {
    Alert.alert(
      'Finalizar sessão',
      'Deseja finalizar a sessão atual? O tempo será salvo.',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Finalizar', onPress: stopTimer },
      ]
    );
  };

  const handleEditProject = () => {
    router.push(`/project-form?projectId=${project.id}`);
  };

  const handleDeleteProject = () => {
    Alert.alert(
      'Excluir projeto',
      'Tem certeza que deseja excluir este projeto? Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await deleteProject(project.id);
            router.back();
          }
        },
      ]
    );
  };

  const renderSession = ({ item }: { item: TimeSession }) => (
    <Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Text style={{ fontSize: 16, fontWeight: '500', color: '#111827' }}>
          {formatDate(item.startTime)}
        </Text>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#2563eb' }}>
          {formatTimeDetailed(item.duration)}
        </Text>
      </View>
      {item.endTime && (
        <Text style={{ fontSize: 14, color: '#6b7280' }}>
          {new Date(item.startTime).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
          })} - {new Date(item.endTime).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </Text>
      )}
    </Card>
  );

  const renderEmptyState = () => (
    <View style={{ alignItems: 'center', paddingVertical: 40 }}>
      <FontAwesome name="history" size={48} color="#9ca3af" />
      <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827', marginTop: 16, marginBottom: 8 }}>
        Nenhuma sessão ainda
      </Text>
      <Text style={{ fontSize: 16, color: '#6b7280', textAlign: 'center' }}>
        Inicie o timer para começar a rastrear o tempo
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#ffffff',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb'
      }}>
        <TouchableOpacity
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: '#f3f4f6',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onPress={() => router.back()}
        >
          <FontAwesome name="chevron-left" size={20} color="#2563eb" />
        </TouchableOpacity>
        <Text style={{
          fontSize: 20,
          fontWeight: '600',
          color: '#111827',
          flex: 1,
          textAlign: 'center',
          marginHorizontal: 16
        }} numberOfLines={1}>
          {project.name}
        </Text>
        <TouchableOpacity
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: '#f3f4f6',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onPress={handleEditProject}
        >
          <FontAwesome name="edit" size={20} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, padding: 20 }}>
        {/* Informações do Projeto */}
        <Card style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 8 }}>
            {project.name}
          </Text>
          {project.client && (
            <Text style={{ fontSize: 16, color: '#6b7280', marginBottom: 8 }}>
              Cliente: {project.client}
            </Text>
          )}
          {project.description && (
            <Text style={{ fontSize: 16, color: '#111827', lineHeight: 24, marginBottom: 16 }}>
              {project.description}
            </Text>
          )}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 16,
            borderTopWidth: 1,
            borderTopColor: '#e5e7eb'
          }}>
            <Text style={{ fontSize: 16, color: '#6b7280' }}>
              Tempo total:
            </Text>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#2563eb' }}>
              {formatTimeDetailed(project.totalTime)}
            </Text>
          </View>
        </Card>

        {/* Timer */}
        <Card style={{ marginBottom: 20, alignItems: 'center' }}>
          <View style={{ alignItems: 'center', marginBottom: 24 }}>
            <Text style={{
              fontSize: 48,
              fontWeight: 'bold',
              color: '#111827',
              fontFamily: 'monospace'
            }}>
              {formatTime(isCurrentProject ? timerState.elapsedTime : 0)}
            </Text>
            <Text style={{
              fontSize: 16,
              color: isRunning ? '#16a34a' : isPaused ? '#f59e0b' : '#6b7280',
              marginTop: 8,
              fontWeight: '500'
            }}>
              {isRunning ? 'Em execução' : isPaused ? 'Pausado' : 'Parado'}
            </Text>
          </View>

          <View style={{ width: '100%' }}>
            {!isRunning ? (
              isPaused ? (
                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <Button
                    title="▶️ Retomar"
                    onPress={handleStartTimer}
                    variant="success"
                    style={{ flex: 1 }}
                  />
                  <Button
                    title="⏹️ Parar"
                    onPress={handleStopTimer}
                    variant="secondary"
                    style={{ flex: 1 }}
                  />
                </View>
              ) : (
                <Button
                  title="▶️ Iniciar"
                  onPress={handleStartTimer}
                  variant="success"
                  size="lg"
                  style={{
                    backgroundColor: '#22c55e',
                    paddingVertical: 16
                  }}
                />
              )
            ) : (
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Button
                  title="⏸️ Pausar"
                  onPress={handlePauseTimer}
                  variant="secondary"
                  style={{ flex: 1 }}
                />
                <Button
                  title="⏹️ Finalizar"
                  onPress={handleStopTimer}
                  variant="primary"
                  style={{ flex: 1 }}
                />
              </View>
            )}
          </View>
        </Card>

        {/* Lista de Sessões */}
        <View style={{ marginBottom: 40 }}>
          <Text style={{ fontSize: 20, fontWeight: '600', color: '#111827', marginBottom: 16 }}>
            Sessões Anteriores
          </Text>
          {projectSessions.length > 0 ? (
            <FlatList
              data={projectSessions.sort((a, b) =>
                new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
              )}
              keyExtractor={(item) => item.id}
              renderItem={renderSession}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            renderEmptyState()
          )}
        </View>

        {/* Botão de Excluir */}
        <View style={{
          marginTop: 20,
          paddingTop: 20,
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb'
        }}>
          <Button
            title="Excluir Projeto"
            onPress={handleDeleteProject}
            variant="danger"
            style={{ marginBottom: 20 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}