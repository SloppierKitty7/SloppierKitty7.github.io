<template>
<v-sheet elevation="2">
  <v-tabs v-model="tab" color="primary">
    <v-tab value="one">Arcade</v-tab>
    <v-tab value="two">Vinyl</v-tab>
  </v-tabs>

  <v-divider></v-divider>

  <v-tabs-window v-model="tab">
    <v-tabs-window-item value="one">
      <Arcade></Arcade>
    </v-tabs-window-item>
    <v-tabs-window-item value="two">
      <Vinyl></Vinyl>
    </v-tabs-window-item>
  </v-tabs-window>
</v-sheet>
</template>

<script setup>
  import { ref } from 'vue'

  import Arcade from '@/components/ColSRC/Arcade.vue';
  import Vinyl from '@/components/ColSRC/Vinyl.vue';

  const tab = ref('one')
</script>