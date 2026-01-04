<script setup lang="ts">
const refreshKey = useState("navbarRefreshKey", () => 0);
const form = reactive({
    email: "",
    password: "",
    rememberMe: false,
    pending: false,
    error: "",
});

const handleLogin = async () => {
    form.pending = true;

    try {
        const result = await $fetch("/api/auth/login", {
            method: "POST",
            body: {
                email: form.email,
                password: form.password,
                remember: form.rememberMe,
            },
            onResponseError({ response }) {
                if (response.status !== 200) {
                    form.error = response._data.message;
                }
            },
        });

        if (result.token) {
            useCookie("token").value = result.token;
        }
        refreshKey.value++;
        await navigateTo("/");
    } catch (err) {
        console.error("Login failed:", err);
    } finally {
        form.pending = false;
    }
};
</script>

<template>
    <div
        class="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4"
    >
        <div class="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
            <header class="mb-8 text-center">
                <h1 class="text-3xl font-bold text-gray-900">Welcome Back</h1>
                <p class="text-gray-500 mt-2">
                    Please enter your details to sign in
                </p>
            </header>

            <form @submit.prevent="handleLogin" class="space-y-5">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1"
                        >Email Address</label
                    >
                    <input
                        v-model="form.email"
                        type="email"
                        placeholder="name@company.com"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        required
                    />
                </div>

                <div>
                    <div class="flex justify-between mb-1">
                        <label class="block text-sm font-medium text-gray-700"
                            >Password</label
                        >
                        <NuxtLink
                            to="/forgot-password"
                            class="text-sm text-blue-600 hover:underline"
                        >
                            Forgot password?
                        </NuxtLink>
                    </div>
                    <input
                        v-model="form.password"
                        type="password"
                        placeholder="••••••••"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        required
                    />
                </div>

                <div class="flex items-center">
                    <input
                        id="remember-me"
                        v-model="form.rememberMe"
                        type="checkbox"
                        class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                    />
                    <label
                        for="remember-me"
                        class="ml-2 block text-sm text-gray-700 cursor-pointer"
                    >
                        Remember me for 30 days
                    </label>
                </div>

                <button
                    :disabled="form.pending"
                    type="submit"
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                >
                    <span v-if="form.pending" class="animate-spin mr-2">◌</span>
                    {{ form.pending ? "Signing in..." : "Sign In" }}
                </button>
            </form>
            <p v-if="form.error" class="text-red-500 mt-2">{{ form.error }}</p>

            <footer class="mt-6 text-center text-sm text-gray-500">
                Don't have an account?
                <NuxtLink
                    to="/register"
                    class="text-blue-600 font-medium hover:underline"
                    >Create an account</NuxtLink
                >
            </footer>
        </div>
    </div>
</template>
