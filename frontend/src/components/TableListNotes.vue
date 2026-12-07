<script setup lang="ts">
import { defineProps } from 'vue';
import { useRouter } from 'vue-router';

defineProps({
  notes: {
    type: Array as () => any[],
    required: true
  }
});

const router = useRouter();

const goToDetail = (id: number) => {
  router.push(`/notes/${id}`);
};

const truncateBody = (text: string) => {
  if (!text) return '';
  return text.length > 70 ? text.substring(0, 70) + '...' : text;
};
</script>

<template>
  <div class="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-100">
    <table class="table-auto w-full text-left">
      <thead class="bg-green-500 text-white text-sm uppercase tracking-wider">
        <tr>
          <th class="px-6 py-3.5">Title</th>
          <th class="px-6 py-3.5">Content Preview</th>
          <th class="px-6 py-3.5 text-center">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="note in notes" 
          :key="note.id"
          @click="goToDetail(note.id)"
          class="cursor-pointer hover:bg-green-50/50 text-gray-700 border-t border-gray-200 transition-colors duration-150"
        >
          <td class="px-6 py-4 font-semibold text-gray-900">{{ note.title }}</td>
          <td class="px-6 py-4 text-gray-500 text-sm">{{ truncateBody(note.body) || 'No content' }}</td>
          <td class="px-6 py-4 text-center">
            <span 
              :class="note.archived ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-green-100 text-green-800 border border-green-200'"
              class="px-2.5 py-1 rounded-full text-xs font-medium uppercase tracking-wide"
            >
              {{ note.archived ? 'Archived' : 'Active' }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>