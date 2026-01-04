<script setup lang="ts">
useHead({
    title: "My App",
    meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "" },
        { name: "format-detection", content: "telephone=no" },
    ],
    link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
});
const count = useState("count", () => 0);
const increment = () => {
    count.value++;
};
const { data, pending, error } = useFetch("/api/hello", {
    transform: (data) => data.data,
    server: false,
});
</script>

<template>
    <PageTitle>Home</PageTitle>
    <NuxtLink to="/about">About</NuxtLink>
    <NuxtImg src="/img/otter.png" alt="Logo" />
    <div>{{ count }}</div>
    <button @click="increment">Increment</button>
    <div v-if="pending">Loading...</div>
    <ul v-else class="list-disc list-inside p-4">
        <li v-for="item in data" :key="item.id">
            {{ item.name }}
        </li>
    </ul>
    <p v-if="error">{{ error.data.message }}</p>
</template>
