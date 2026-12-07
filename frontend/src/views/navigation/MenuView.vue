<script setup lang="ts">
import { ref } from 'vue';
import router from '@/router';

const irA = (ruta: string) => {
  router.push(ruta);
};
</script>

<template>
  <section class="bg-green-50 min-h-screen">
    <div class="container m-auto max-w-2xl py-24">
      <div class="bg-white px-6 py-8 shadow-md rounded-md border m-4 md:m-0">
        <h1 class="text-4xl text-center font-bold mb-4">Notes app</h1>
        <p class="text-center text-gray-600 mb-8 text-lg">Select an option</p>

        <div class="mb-2">
          <button
            class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full"
            @click="irA('/notes/add')"
          >
            Create note
          </button>
        </div>

        <div class="mb-2">
          <button
            class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full"
            @click="irA('/notes')"
          >
            See all notes
          </button>
        </div>

        <div class="mb-2">
          <button
            class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full"
            @click="irA('/tags/add')"
          >
            Create tag
          </button>
        </div>

        <div class="mb-2">
          <button
            class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full"
            @click="irA('/tags')"
          >
            See all tags
          </button>
        </div>

      </div>
    </div>
  </section>
</template>