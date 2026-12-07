<script setup lang="ts">
import { onMounted, reactive } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { useToast } from 'vue-toastification';
import PulseLoader from 'vue-spinner/src/PulseLoader.vue';
import axiosInstance from '@/axios';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const noteId = route.params.id;

const status = reactive({
  note: null as any,
  loading: true
});

const fetchNoteDetails = async () => {
  try {
    const response = await axiosInstance.get(`/notes/${noteId}`);
    status.note = response.data.note || response.data;
  } catch (error) {
    console.error('Error fetching note details:', error);
    toast.error('Could not load the note details.');
  } finally {
    status.loading = false;
  }
};

onMounted(() => {
  fetchNoteDetails();
});

const toggleArchiveStatus = async () => {
  try {
    const updatedStatus = { archived: !status.note.archived };
    await axiosInstance.patch(`/notes/${noteId}`, updatedStatus);
    status.note.archived = !status.note.archived;
    toast.success(status.note.archived ? 'Note archived successfully.' : 'Note unarchived successfully.');
  } catch (error) {
    console.error('Error updating note status:', error);
    toast.error('Could not update note status.');
  }
};

const deleteNote = async () => {
  try {
    const confirmation = window.confirm('Are you sure you want to permanently delete this note?');
    if (confirmation) {
      await axiosInstance.delete(`/notes/${noteId}`);
      toast.success('Note permanently deleted.');
      router.push('/notes');
    }
  } catch (error) {
    console.error('Error deleting note:', error);
    toast.error('Could not delete the note.');
  }
};
</script>

<template>
  <section v-if="!status.loading && status.note" class="bg-green-50 min-h-screen py-6 px-4">
    <div class="max-w-3xl mx-auto space-y-6">

      <div class="bg-white p-8 rounded-lg shadow-md border border-gray-100">
        <div class="flex justify-between items-start mb-6 border-b pb-4">
          <h2 class="text-3xl font-bold text-gray-800 break-words max-w-[70%]">
            {{ status.note.title }}
          </h2>
          <span 
            :class="status.note.archived ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'"
            class="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
          >
            {{ status.note.archived ? 'Archived' : 'Active' }}
          </span>
        </div>

        <div class="text-gray-700 whitespace-pre-wrap leading-relaxed text-lg min-h-[150px]">
          {{ status.note.body || 'This note has no content.' }}
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 class="text-xl font-bold mb-4 text-gray-800">Actions</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RouterLink
            :to="`/notes/edit/${status.note.id}`"
            class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
          >
            Edit Note
          </RouterLink>

          <button
            @click="toggleArchiveStatus"
            :class="status.note.archived ? 'bg-amber-500 hover:bg-amber-600' : 'bg-gray-500 hover:bg-gray-600'"
            class="text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
          >
            {{ status.note.archived ? 'Unarchive Note' : 'Archive Note' }}
          </button>

          <button
            @click="deleteNote"
            class="bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
          >
            Delete Note
          </button>
        </div>
      </div>

    </div>
  </section>

  <div v-else class="text-center text-gray-500 py-12">
    <PulseLoader color="#22c55e" />
  </div>
</template>