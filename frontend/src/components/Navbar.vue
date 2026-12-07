<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import logo from '@/assets/img/logo.png';
import ButtonBack from '@/components/ButtonBack.vue';

const route = useRoute();

const showBack = computed(() => {
  return route.name !== 'menu';
});

const backTo = computed(() => {
  switch (route.name) {
    case 'add-note':
      return '/';
    case 'notes':
      return '/';
    case 'note':
      return '/notes';
    case 'edit-note':
      // go back to note details
      return route.params.id ? `/notes/${route.params.id}` : '/notes';
    case 'add-tag':
      return '/';
    case 'tags':
      return '/';
    case 'tag':
      return '/tags';
    case 'edit-tag':
      // go back to tag details
      return route.params.id ? `/tags/${route.params.id}` : '/tags';
    default:
      return '/';
  }
});

const backLabel = computed(() => {
  switch (route.name) {
    case 'add-note':
      return 'Back to Main menu';
    case 'notes':
      return 'Back to Main menu';
    case 'note':
      return 'Back to Notes list';
    case 'edit-note':
      return 'Back to Note details';
    case 'add-tag':
      return 'Back to Main menu';
    case 'tags':
      return 'Back to Main menu';
    case 'tag':
      return 'Back to Tags list';
    case 'edit-tag':
      return 'Back to Tag details';
    default:
      return 'Back';
  }
});
</script>

<template>
  <nav class="bg-green-700 border-b border-green-500 w-full">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between py-4">
        <div>
          <ButtonBack v-if="showBack" :to="backTo" :label="backLabel" />
        </div>

        <div class="flex items-center">
          <img
            class="h-10 w-auto"
            :src="logo"
            alt="Notes app"
          />
          <span class="hidden md:block text-white text-2xl font-bold ml-2">
            Notes app
          </span>
        </div>
      </div>
    </div>
  </nav>
</template>