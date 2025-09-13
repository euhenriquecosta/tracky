import React from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
    <Card onPress={() => handleProjectPress(item)} style={{
      backgroundColor: '#ffffff',
      borderRadius: 12,
      padding: 16,
      marginVertical: 6,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827', marginBottom: 4 }}>
            {item.name}
          </Text>
          {item.client && (
            <Text style={{ fontSize: 14, color: '#6b7280' }}>
              {item.client}
            </Text>
          )}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          {item.isActive && (
            <View style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: '#dcfce7',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 4
            }}>
              <FontAwesome name="play" size={12} color="#22c55e" />
            </View>
          )}
          {timerState.currentProjectId === item.id && timerState.isRunning && (
            <Text style={{ fontSize: 12, color: '#16a34a', fontWeight: '500' }}>
              Em execução
            </Text>
          )}
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '500', color: '#2563eb' }}>
          Total: {formatTimeDetailed(item.totalTime)}
        </Text>
        <FontAwesome name="chevron-right" size={16} color="#9ca3af" />
      </View>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={{ alignItems: 'center', paddingVertical: 64 }}>
      <FontAwesome name="clock-o" size={64} color="#9ca3af" />
      <Text style={{ fontSize: 20, fontWeight: '600', color: '#111827', marginTop: 16, marginBottom: 8 }}>
        Nenhum projeto ainda
      </Text>
      <Text style={{ fontSize: 16, color: '#6b7280', textAlign: 'center', lineHeight: 24, paddingHorizontal: 40 }}>
        Crie seu primeiro projeto para começar a rastrear o tempo
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={{ marginTop: 16, fontSize: 16, color: '#6b7280' }}>
            Carregando projetos...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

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
        <Text style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: '#111827'
        }}>
          Meus Projetos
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
          onPress={handleCreateProject}
        >
          <FontAwesome name="plus" size={20} color="#2563eb" />
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        <FlatList
          data={projects}
          keyExtractor={(item) => item.id}
          renderItem={renderProject}
          contentContainerStyle={{
            padding: 20,
            paddingBottom: projects.length === 0 ? 20 : 100
          }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmptyState}
          style={{ flex: 1 }}
        />

        {projects.length === 0 && (
          <View style={{
            padding: 20,
            backgroundColor: '#f9fafb',
            borderTopWidth: 1,
            borderTopColor: '#e5e7eb'
          }}>
            <Button
              title="Criar Primeiro Projeto"
              onPress={handleCreateProject}
              variant="primary"
              size="lg"
              style={{
                backgroundColor: '#2563eb',
                borderRadius: 8,
                paddingVertical: 16,
                alignItems: 'center',
                justifyContent: 'center'
              }}
              textStyle={{
                color: '#ffffff',
                fontSize: 18,
                fontWeight: '600'
              }}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}