<script setup lang="ts">
import { reactive, onMounted } from 'vue';
import axiosInstance from '@/axios';
import PulseLoader from 'vue-spinner/src/PulseLoader.vue';
import TableListTags from '@/components/TableListTags.vue';

const status = reactive({
  tags: [] as any[],
  loading: true
});

onMounted(async () => {
  try {
    const response = await axiosInstance.get('/tags');
    status.tags = Array.isArray(response.data) ? response.data : response.data.tags || [];
  } catch (error) {
    console.error('Error fetching tags:', error);
  } finally {
    status.loading = false;
  }
});
</script>

<template>
  <section class="bg-blue-50 px-4 py-10 min-h-screen">
    <div class="container m-auto max-w-4xl">
      <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
        My Tags Workspace
      </h2>

      <div v-if="status.loading" class="text-center text-gray-500 py-12">
        <PulseLoader color="#22c55e" />
      </div>

      <div v-else>
        <div v-if="status.tags.length === 0" class="text-center bg-white p-8 rounded-xl shadow-md text-gray-500 italic">
          No tags found.
        </div>
        <TableListTags v-else :tags="status.tags" />
      </div>
    </div>
  </section>
</template>