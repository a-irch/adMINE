<script setup lang="ts">
  import Header from '@/components/Header.vue';
  import Footer from '@/components/Footer.vue';
  import { useRoute } from 'vue-router';

  const route = useRoute()
</script>
<template>
  <UApp>
    <Header v-if="!route.meta.hideLayout" />
    
    <UMain>
      <UContainer>
        <RouterView />
      </UContainer>
    </UMain>

    <Footer v-if="!route.meta.hideLayout" />
  </UApp>
</template>