<script setup lang="ts">
const form = reactive({
    username: "",
    email: "",
    password: "",
    pending: false,
});

const error = useState("error", () => "");

const handleSubmit = async () => {
    form.pending = true;

    try {
        await $fetch("/api/auth/register", {
            method: "POST",
            body: {
                username: form.username,
                email: form.email,
                password: form.password,
            },
            async onResponseError({ response }) {
                if (response.status !== 200) {
                    error.value = response._data.message;
                }
            },
        });

        // If successful, navigate home
        await navigateTo("/login");
    } catch (err) {
        console.error("Registration failed:", err);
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
                <h1 class="text-3xl font-bold text-gray-900">Create Account</h1>
                <p class="text-gray-500 mt-2">Join us today to get started</p>
            </header>

            <form @submit.prevent="handleSubmit" class="space-y-5">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1"
                        >Username</label
                    >
                    <input
                        v-model="form.username"
                        type="text"
                        placeholder="johndoe"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        required
                    />
                </div>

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
                    <label class="block text-sm font-medium text-gray-700 mb-1"
                        >Password</label
                    >
                    <input
                        v-model="form.password"
                        type="password"
                        placeholder="••••••••"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        required
                    />
                </div>

                <button
                    :disabled="form.pending"
                    type="submit"
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                >
                    <span v-if="form.pending" class="animate-spin mr-2">◌</span>
                    {{ form.pending ? "Creating Account..." : "Register" }}
                </button>
                <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
            </form>

            <footer class="mt-6 text-center text-sm text-gray-500">
                Already have an account?
                <NuxtLink
                    to="/login"
                    class="text-blue-600 font-medium hover:underline"
                    >Sign in</NuxtLink
                >
            </footer>
        </div>
    </div>
</template>
