<script setup lang="ts">
const route = useRoute();
</script>
<template>
    <div>Profile {{ route.params.profileId }}</div>
</template>
