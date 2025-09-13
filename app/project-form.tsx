import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useAppContext } from '../lib/context/app-context';

import { ControlledInput } from '../components/ui/controlled-input';

import { Button } from '../components/ui/button';
import { projectFormSchema, ProjectFormData } from '../lib/schemas/project-schema';

export default function ProjectFormScreen() {
  const { projectId } = useLocalSearchParams<{ projectId?: string }>();
  const { projects, addProject, updateProject } = useAppContext();

  const existingProject = projectId
    ? projects.find(p => p.id === projectId)
    : null;

  const isEditing = !!existingProject;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    setError,
    watch,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: existingProject?.name || '',
      client: existingProject?.client || '',
      description: existingProject?.description || '',
    },
    mode: 'onChange',
  });

  // Watch para validação de nome duplicado em tempo real
  const watchedName = watch('name');

  React.useEffect(() => {
    if (!isEditing && watchedName) {
      const existingWithSameName = projects.find(
        p => p.name.toLowerCase().trim() === watchedName.toLowerCase().trim()
      );

      if (existingWithSameName) {
        setError('name', {
          type: 'manual',
          message: 'Já existe um projeto com este nome',
        });
      }
    }
  }, [watchedName, projects, isEditing, setError]);

  const onSubmit = async (data: ProjectFormData) => {
    try {
      // Validação adicional para nome duplicado
      if (!isEditing) {
        const existingWithSameName = projects.find(
          p => p.name.toLowerCase().trim() === data.name.toLowerCase().trim()
        );

        if (existingWithSameName) {
          setError('name', {
            type: 'manual',
            message: 'Já existe um projeto com este nome',
          });
          return;
        }
      }

      const projectData = {
        name: data.name,
        client: data.client || undefined,
        description: data.description || undefined,
        isActive: false,
      };

      if (isEditing && existingProject) {
        await updateProject(existingProject.id, projectData);
        Alert.alert('Sucesso', 'Projeto atualizado com sucesso!');
      } else {
        await addProject(projectData);
        Alert.alert('Sucesso', 'Projeto criado com sucesso!');
      }

      router.back();
    } catch (error) {
      console.error('Erro ao salvar projeto:', error);
      Alert.alert(
        'Erro',
        'Ocorreu um erro ao salvar o projeto. Tente novamente.'
      );
    }
  };

  const handleCancel = () => {
    router.back();
  };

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
          onPress={handleCancel}
        >
          <FontAwesome name="times" size={20} color="#2563eb" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: '600', color: '#111827' }}>
          {isEditing ? 'Editar Projeto' : 'Novo Projeto'}
        </Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={{ flex: 1 }}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <ControlledInput
            control={control}
            name="name"
            label="Nome do Projeto *"
            placeholder="Ex: Website da empresa"
            autoFocus={!isEditing}
            maxLength={50}
          />

          <ControlledInput
            control={control}
            name="client"
            label="Cliente"
            placeholder="Ex: Empresa XYZ"
            maxLength={50}
          />

          <ControlledInput
            control={control}
            name="description"
            label="Descrição"
            placeholder="Descrição opcional do projeto"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            maxLength={200}
            style={{ minHeight: 96 }}
          />

          <Text style={{ fontSize: 14, color: '#6b7280', marginTop: 16, fontStyle: 'italic' }}>
            * Campos obrigatórios
          </Text>
        </ScrollView>

        <View style={{
          flexDirection: 'row',
          padding: 20,
          backgroundColor: '#f9fafb',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          gap: 12
        }}>
          <Button
            title="Cancelar"
            onPress={handleCancel}
            variant="secondary"
            style={{ flex: 1 }}
          />
          <Button
            title={isEditing ? 'Atualizar' : 'Criar Projeto'}
            onPress={handleSubmit(onSubmit)}
            variant="primary"
            loading={isSubmitting}
            disabled={!isValid || isSubmitting}
            style={{ flex: 2 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}