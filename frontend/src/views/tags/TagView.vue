<script setup lang="ts">
import { onMounted, reactive } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { useToast } from 'vue-toastification';
import PulseLoader from 'vue-spinner/src/PulseLoader.vue';
import axiosInstance from '@/axios';

const route = useRoute();
const router = useRouter();
const toast = useToast();

const tagId = route.params.id;

const status = reactive({
  tag: null as any,
  loading: true
});

const fetchTagDetails = async () => {
  try {
    const response = await axiosInstance.get(`/tags/${tagId}`);
    status.tag = response.data.tag || response.data;
  } catch (error) {
    console.error('Error fetching tag details:', error);
    toast.error('Could not load the tag details.');
  } finally {
    status.loading = false;
  }
};

onMounted(() => {
  fetchTagDetails();
});

const deleteTag = async () => {
  try {
    const confirmation = window.confirm('Are you sure you want to permanently delete this tag?');
    if (confirmation) {
      await axiosInstance.delete(`/tags/${tagId}`);
      toast.success('Tag permanently deleted.');
      router.push('/tags');
    }
  } catch (error) {
    console.error('Error deleting tag:', error);
    toast.error('Could not delete the tag.');
  }
};
</script>

<template>
  <section v-if="!status.loading && status.tag" class="bg-green-50 min-h-screen py-6 px-4">
    <div class="max-w-3xl mx-auto space-y-6">

      <div class="bg-white p-8 rounded-lg shadow-md border border-gray-100">
        <div class="flex justify-between items-start mb-6 border-b pb-4">
          <h2 class="text-3xl font-bold text-gray-800 break-words max-w-[70%]">
            {{ status.tag.name }}
          </h2>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 class="text-xl font-bold mb-4 text-gray-800">Actions</h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RouterLink
            :to="`/tags/edit/${status.tag.id}`"
            class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
          >
            Edit Tag
          </RouterLink>

          <button
            @click="deleteTag"
            class="bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-4 rounded-full text-center transition-colors shadow-sm"
          >
            Delete Tag
          </button>
        </div>
      </div>

    </div>
  </section>

  <div v-else class="text-center text-gray-500 py-12">
    <PulseLoader color="#22c55e" />
  </div>
</template>