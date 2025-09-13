import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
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
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1 justify-center items-center p-5">
          <FontAwesome name="exclamation-triangle" size={64} color="#ef4444" />
          <Text className="text-xl font-semibold text-gray-900 mt-4 mb-5">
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
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-base font-medium text-gray-900">
          {formatDate(item.startTime)}
        </Text>
        <Text className="text-base font-semibold text-primary-600">
          {formatTimeDetailed(item.duration)}
        </Text>
      </View>
      {item.endTime && (
        <Text className="text-sm text-gray-500">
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
    <View className="items-center py-10">
      <FontAwesome name="history" size={48} color="#9ca3af" />
      <Text className="text-lg font-semibold text-gray-900 mt-4 mb-2">
        Nenhuma sessão ainda
      </Text>
      <Text className="text-base text-gray-500 text-center">
        Inicie o timer para começar a rastrear o tempo
      </Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-row justify-between items-center px-5 py-4 bg-white border-b border-gray-200">
        <TouchableOpacity
          className="w-11 h-11 rounded-full bg-gray-100 items-center justify-center"
          onPress={() => router.back()}
        >
          <FontAwesome name="chevron-left" size={20} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-xl font-semibold text-gray-900 flex-1 text-center mx-4" numberOfLines={1}>
          {project.name}
        </Text>
        <TouchableOpacity
          className="w-11 h-11 rounded-full bg-gray-100 items-center justify-center"
          onPress={handleEditProject}
        >
          <FontAwesome name="edit" size={20} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 p-5">
        {/* Informações do Projeto */}
        <Card className="mb-5">
          <Text className="text-2xl font-bold text-gray-900 mb-2">
            {project.name}
          </Text>
          {project.client && (
            <Text className="text-base text-gray-500 mb-2">
              Cliente: {project.client}
            </Text>
          )}
          {project.description && (
            <Text className="text-base text-gray-900 leading-6 mb-4">
              {project.description}
            </Text>
          )}
          <View className="flex-row justify-between items-center pt-4 border-t border-gray-200">
            <Text className="text-base text-gray-500">
              Tempo total:
            </Text>
            <Text className="text-lg font-semibold text-primary-600">
              {formatTimeDetailed(project.totalTime)}
            </Text>
          </View>
        </Card>

        {/* Timer */}
        <Card className="mb-5 items-center">
          <View className="items-center mb-6">
            <Text className="text-5xl font-bold text-gray-900 font-mono">
              {formatTime(isCurrentProject ? timerState.elapsedTime : 0)}
            </Text>
            <Text className="text-base text-gray-500 mt-2">
              {isRunning ? 'Em execução' : 'Parado'}
            </Text>
          </View>

          <View className="w-full">
            {!isRunning ? (
              <Button
                title="▶️ Iniciar"
                onPress={handleStartTimer}
                variant="success"
                size="lg"
              />
            ) : (
              <View className="flex-row gap-3">
                <Button
                  title="⏸️ Pausar"
                  onPress={handlePauseTimer}
                  variant="secondary"
                  className="flex-1"
                />
                <Button
                  title="⏹️ Finalizar"
                  onPress={handleStopTimer}
                  variant="primary"
                  className="flex-1"
                />
              </View>
            )}
          </View>
        </Card>

        {/* Lista de Sessões */}
        <View className="mb-10">
          <Text className="text-xl font-semibold text-gray-900 mb-4">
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
        <View className="mt-5 pt-5 border-t border-gray-200">
          <Button
            title="Excluir Projeto"
            onPress={handleDeleteProject}
            variant="danger"
            className="mb-5"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}