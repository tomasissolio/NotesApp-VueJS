<script setup lang="ts">
    import Navbar from '@/components/Navbar.vue';
    import { RouterView, useRoute } from 'vue-router';
    import { computed } from 'vue';

    const route = useRoute();
    const mostrarNavbar = computed(() => route.path !== '/login');
</script>
<template>
    <Navbar v-if="mostrarNavbar"></Navbar>
    <RouterView/>
</template>