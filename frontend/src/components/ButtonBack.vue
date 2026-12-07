<script setup lang="ts">
import { RouterLink } from 'vue-router';

interface Props {
  to?: string;
  label?: string;
}

const props = withDefaults(defineProps<Props>(), {
  to: '/',
  label: 'Back'
});
</script>

<template>
  <section>
    <div class="container m-auto py-6 px-6 max-w-3xl">
      <RouterLink
        :to="props.to"
        class="text-green-700 bg-green-100 hover:bg-green-200 rounded-md px-3 py-2 text-sm font-medium transition-colors"
      >
        {{ props.label }}
      </RouterLink>
    </div>
  </section>
</template>