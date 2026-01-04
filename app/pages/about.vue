<script setup lang="ts">
const count = useState("count", () => 0);
const increment = () => {
    count.value++;
};
</script>
<template>
    <PageTitle colorClass="text-blue-500">About</PageTitle>
    <div class="bg-blue-500 text-white">{{ count }}</div>
    <button @click="increment">Increment</button>
</template>
