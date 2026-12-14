<template>
    <v-card>
        <v-card-text>
    <v-row
    >
      <v-col  v-for="n in 20"
        :key="n"
        cols="12"
        md="2" sm="4" xs="6">
        <v-img src="/public//assets/Avatar.jpg"></v-img>
      </v-col>
    </v-row>
    </v-card-text>
    </v-card>
</template>

<script setup>

</script>