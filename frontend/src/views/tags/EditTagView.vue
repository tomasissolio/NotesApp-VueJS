<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';
import axiosInstance from '@/axios';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const tagId = route.params.id;

const form = ref({
  name: ''
});

const cargando = ref(true);

onMounted(async () => {
  try {
    const response = await axiosInstance.get(`/tags/${tagId}`);
    form.value.name = response.data.name;
  } catch (error) {
    console.error('Error al obtener la etiqueta:', error);
    toast.error('No se pudo cargar la etiqueta o no existe.');
    router.push('/');
  } finally {
    cargando.value = false;
  }
});

const onSubmit = async () => {
  if (!form.value.name.trim()) {
    toast.warning('El nombre es obligatorio.');
    return;
  }

  try {
    const updatedTag = {
      name: form.value.name,
    };

    await axiosInstance.patch(`/tags/${tagId}`, updatedTag);

    toast.success('Etiqueta actualizada con éxito.');
    router.push('/');
  } catch (error) {
    console.error('Error al actualizar la etiqueta:', error);
    toast.error('Ocurrió un error al intentar guardar los cambios.');
  }
};
</script>

<template>
  <div class="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-gray-800">Edit Tag</h2>

    <div v-if="cargando" class="text-center py-4 text-gray-600">
      Cargando datos de la etiqueta...
    </div>

    <form v-else @submit.prevent="onSubmit" class="space-y-4">
      <div>
        <label for="name" class="block text-gray-700 font-bold mb-2">Name</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          maxlength="85"
          placeholder="Enter tag name..."
          class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div class="flex justify-end space-x-3 pt-2">
        <button
          type="button"
          @click="router.push(`/tags/${tagId}`)"
          class="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Save Changes
        </button>
      </div>
    </form>
  </div>
</template>