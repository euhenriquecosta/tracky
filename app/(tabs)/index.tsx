import React from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useAppContext } from '../../lib/context/app-context';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { formatTimeDetailed } from '../../lib/utils/time';
import { Project } from '../../lib/types';

export default function HomeScreen() {
  const { projects, isLoading, timerState } = useAppContext();

  const handleCreateProject = () => {
    router.push('/project-form');
  };

  const handleProjectPress = (project: Project) => {
    router.push(`/project-details/${project.id}`);
  };

  const renderProject = ({ item }: { item: Project }) => (
    <Card onPress={() => handleProjectPress(item)}>
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-900 mb-1">
            {item.name}
          </Text>
          {item.client && (
            <Text className="text-sm text-gray-500">
              {item.client}
            </Text>
          )}
        </View>
        <View className="items-end">
          {item.isActive && (
            <View className="w-6 h-6 rounded-full bg-success-100 items-center justify-center mb-1">
              <FontAwesome name="play" size={12} color="#22c55e" />
            </View>
          )}
          {timerState.currentProjectId === item.id && timerState.isRunning && (
            <Text className="text-xs text-success-600 font-medium">
              Em execução
            </Text>
          )}
        </View>
      </View>

      <View className="flex-row justify-between items-center">
        <Text className="text-base font-medium text-primary-600">
          Total: {formatTimeDetailed(item.totalTime)}
        </Text>
        <FontAwesome name="chevron-right" size={16} color="#9ca3af" />
      </View>
    </Card>
  );

  const renderEmptyState = () => (
    <View className="items-center py-16">
      <FontAwesome name="clock-o" size={64} color="#9ca3af" />
      <Text className="text-xl font-semibold text-gray-900 mt-4 mb-2">
        Nenhum projeto ainda
      </Text>
      <Text className="text-base text-gray-500 text-center leading-6 px-10">
        Crie seu primeiro projeto para começar a rastrear o tempo
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50">
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#2563eb" />
          <Text className="mt-4 text-base text-gray-500">
            Carregando projetos...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-row justify-between items-center px-5 py-4 bg-white border-b border-gray-200">
        <Text className="text-3xl font-bold text-gray-900">
          Meus Projetos
        </Text>
        <TouchableOpacity
          className="w-11 h-11 rounded-full bg-gray-100 items-center justify-center"
          onPress={handleCreateProject}
        >
          <FontAwesome name="plus" size={20} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={renderProject}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
      />

      {projects.length === 0 && (
        <View className="absolute bottom-0 left-0 right-0 p-5 bg-gray-50">
          <Button
            title="Criar Primeiro Projeto"
            onPress={handleCreateProject}
            variant="primary"
            size="lg"
          />
        </View>
      )}
    </SafeAreaView>
  );
}