<script setup lang="ts">
import { defineProps } from 'vue';
import { useRouter } from 'vue-router';

defineProps({
  tags: {
    type: Array as () => any[],
    required: true
  }
});

const router = useRouter();

const goToDetail = (id: number) => {
  router.push(`/tags/${id}`);
};
</script>

<template>
  <div class="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-100">
    <table class="table-auto w-full text-left">
      <thead class="bg-green-500 text-white text-sm uppercase tracking-wider">
        <tr>
          <th class="px-6 py-3.5">Name</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="tag in tags"
          :key="tag.id"
          @click="goToDetail(tag.id)"
          class="cursor-pointer hover:bg-green-50/50 text-gray-700 border-t border-gray-200 transition-colors duration-150"
        >
          <td class="px-6 py-4 font-semibold text-gray-900">{{ tag.name }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>