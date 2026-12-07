<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';
import axiosInstance from '@/axios';
import TagsCheckboxTable from '@/components/TagsCheckboxTable.vue';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const noteId = route.params.id;

const form = ref({
  title: '',
  body: ''
});

const allTags = ref<any[]>([]);
const selectedTagIds = ref<number[]>([]);

const cargando = ref(true);

onMounted(async () => {
  try {
    const [noteResponse, tagsResponse] = await Promise.all([
      axiosInstance.get(`/notes/${noteId}`),
      axiosInstance.get('/tags'),
    ]);

    form.value.title = noteResponse.data.title;
    form.value.body = noteResponse.data.body || '';
    selectedTagIds.value = noteResponse.data.tagIds || [];

    allTags.value = Array.isArray(tagsResponse.data) ? tagsResponse.data : tagsResponse.data.tags || [];
  } catch (error) {
    console.error('Error al obtener la nota:', error);
    toast.error('No se pudo cargar la nota o no existe.');
    router.push('/');
  } finally {
    cargando.value = false;
  }
});

const onSubmit = async () => {
  if (!form.value.title.trim()) {
    toast.warning('El título es obligatorio.');
    return;
  }

  try {
    const updatedNote = {
      title: form.value.title,
      body: form.value.body || null,
      tagIds: selectedTagIds.value,
    };

    await axiosInstance.patch(`/notes/${noteId}`, updatedNote);

    toast.success('Nota actualizada con éxito.');
    router.push('/');
  } catch (error) {
    console.error('Error al actualizar la nota:', error);
    toast.error('Ocurrió un error al intentar guardar los cambios.');
  }
};
</script>

<template>
  <div class="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-gray-800">Edit Note</h2>

    <div v-if="cargando" class="text-center py-4 text-gray-600">
      Cargando datos de la nota...
    </div>

    <form v-else @submit.prevent="onSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <div>
            <label for="title" class="block text-gray-700 font-bold mb-2">Title</label>
            <input
              id="title"
              v-model="form.title"
              type="text"
              maxlength="100"
              placeholder="Enter note title..."
              class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label for="body" class="block text-gray-700 font-bold mb-2">Body / Description</label>
            <textarea
              id="body"
              v-model="form.body"
              rows="5"
              maxlength="600"
              placeholder="Enter note content..."
              class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
        </div>

        <div>
          <label class="block text-gray-700 font-bold mb-2">Tags</label>
          <TagsCheckboxTable
            :tags="allTags"
            :selected-tag-ids="selectedTagIds"
            @update:selected-tag-ids="selectedTagIds = $event"
          />
        </div>
      </div>

      <div class="flex justify-end space-x-3 pt-6">
        <button
          type="button"
          @click="router.push(`/notes/${noteId}`)"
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