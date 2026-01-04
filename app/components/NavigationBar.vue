<script setup lang="ts">
const refreshKey = useState("navbarRefreshKey", () => 0);

const { data, refresh } = useFetch("/api/auth/me");

watch(refreshKey, () => {
    refresh();
});

const handleLogout = async () => {
    useCookie("token").value = null;
    refreshKey.value++;
    await navigateTo("/login");
};
</script>

<template>
    <nav class="w-screen flex justify-between p-4 bg-neutral-800 text-white mx-auto">
        <NuxtLink to="/">Home</NuxtLink>
        <ul class="flex gap-4 items-center">
            <li>
                <NuxtLink to="/about">About</NuxtLink>
            </li>
            <template v-if="!data">
                <li>
                    <NuxtLink to="/register">Register</NuxtLink>
                </li>
                <li>
                    <NuxtLink to="/login">Login</NuxtLink>
                </li>
            </template>
            <template v-else>
                <li class="font-medium">
                    {{ data.username }}
                </li>
                <li>
                    <button
                        @click="handleLogout"
                        class="bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition"
                    >
                        Logout
                    </button>
                </li>
            </template>
        </ul>
    </nav>
</template>
