<script lang="ts" setup>
import { ref } from 'vue';

const count = ref(0);

const increment = () => {
    count.value++;
};

fetch('/api/cnode/topics?page=1&limit=10')
    .then(res => res.json())
    .then(data => {
        console.log(data);
    });
</script>

<template>
    <h1 @click="increment">vitejs {{ count }}</h1>
</template>
