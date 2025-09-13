import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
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
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-row justify-between items-center px-5 py-4 bg-white border-b border-gray-200">
        <TouchableOpacity
          className="w-11 h-11 rounded-full bg-gray-100 items-center justify-center"
          onPress={handleCancel}
        >
          <FontAwesome name="times" size={20} color="#2563eb" />
        </TouchableOpacity>
        <Text className="text-xl font-semibold text-gray-900">
          {isEditing ? 'Editar Projeto' : 'Novo Projeto'}
        </Text>
        <View className="w-11" />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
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
          inputClassName="min-h-24"
        />

        <Text className="text-sm text-gray-500 mt-4 italic">
          * Campos obrigatórios
        </Text>

        {/* Debug info em desenvolvimento */}
        {__DEV__ && (
          <View className="mt-4 p-3 bg-gray-100 rounded-lg">
            <Text className="text-xs text-gray-600">
              Errors: {JSON.stringify(errors, null, 2)}
            </Text>
            <Text className="text-xs text-gray-600">
              IsValid: {isValid.toString()}
            </Text>
          </View>
        )}
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 flex-row p-5 bg-gray-50 border-t border-gray-200 gap-3">
        <Button
          title="Cancelar"
          onPress={handleCancel}
          variant="secondary"
          className="flex-1"
        />
        <Button
          title={isEditing ? 'Atualizar' : 'Criar Projeto'}
          onPress={handleSubmit(onSubmit)}
          variant="primary"
          loading={isSubmitting}
          disabled={!isValid || isSubmitting}
          className="flex-2"
        />
      </View>
    </SafeAreaView>
  );
}