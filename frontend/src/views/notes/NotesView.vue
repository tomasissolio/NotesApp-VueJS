<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue';
import axiosInstance from '@/axios';
import PulseLoader from 'vue-spinner/src/PulseLoader.vue';
import TableListNotes from '@/components/TableListNotes.vue';

const status = reactive({
  notes: [] as any[],
  tags: [] as any[],
  loading: true
});

const statusFilter = ref('all');
const tagFilter = ref('all');

onMounted(async () => {
  try {
    const [notesResponse, tagsResponse] = await Promise.all([
      axiosInstance.get('/notes'),
      axiosInstance.get('/tags'),
    ]);

    status.notes = Array.isArray(notesResponse.data) ? notesResponse.data : notesResponse.data.notes || [];
    status.tags = Array.isArray(tagsResponse.data) ? tagsResponse.data : tagsResponse.data.tags || [];
  } catch (error) {
    console.error('Error fetching notes:', error);
  } finally {
    status.loading = false;
  }
});

const filteredNotes = computed(() => {
  let result = status.notes;

  if (statusFilter.value === 'active') {
    result = result.filter(note => !note.archived);
  } else if (statusFilter.value === 'archived') {
    result = result.filter(note => note.archived);
  }

  if (tagFilter.value !== 'all') {
    const tagId = Number(tagFilter.value);
    result = result.filter(note => (note.tagIds || []).includes(tagId));
  }

  return result;
});
</script>

<template>
  <section class="bg-blue-50 px-4 py-10 min-h-screen">
    <div class="container m-auto max-w-4xl">
      <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
        My Notes Workspace
      </h2>

      <div class="mb-6 flex flex-col md:flex-row md:justify-end items-center gap-4">
        <div class="flex items-center gap-2">
          <label for="filter" class="font-semibold text-gray-700">Filter by Status:</label>
          <select
            id="filter"
            v-model="statusFilter"
            class="border rounded px-3 py-1.5 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="all">All Notes</option>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div class="flex items-center gap-2">
          <label for="tag-filter" class="font-semibold text-gray-700">Filter by Tag:</label>
          <select
            id="tag-filter"
            v-model="tagFilter"
            class="border rounded px-3 py-1.5 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="all">All Notes</option>
            <option v-for="tag in status.tags" :key="tag.id" :value="tag.id">{{ tag.name }}</option>
          </select>
        </div>
      </div>

      <div v-if="status.loading" class="text-center text-gray-500 py-12">
        <PulseLoader color="#22c55e" />
      </div>

      <div v-else>
        <div v-if="filteredNotes.length === 0" class="text-center bg-white p-8 rounded-xl shadow-md text-gray-500 italic">
          No notes found matching this criteria.
        </div>
        <TableListNotes v-else :notes="filteredNotes" />
      </div>
    </div>
  </section>
</template>