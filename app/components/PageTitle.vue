<script setup lang="ts">
interface PagePropsTitle {
    colorClass?: string;
}
const props = withDefaults(defineProps<PagePropsTitle>(), {
    colorClass: "text-gray-900",
});
</script>

<template>
    <div :class="props.colorClass" class="text-4xl font-black text-shadow-2xs">
        <slot />
    </div>
</template>
