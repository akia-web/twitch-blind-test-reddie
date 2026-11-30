<template>
<div class="fixed inset-0 bg-gray-500/80 z-[99]">
    <div class="h-full w-full flex justify-center items-center relative">
        <ClientOnly>
            <Icon
                name="ic:baseline-cancel"
                size="40"
                class="absolute top-2 right-2 text-white hover:text-light-grey cursor-pointer"
                @click="close()"
            />
        </ClientOnly>

        <div class="w-[95%] h-[90vh] flex">
            <iframe
                :src="link"
     class="w-full aspect-video block"
    allow="autoplay; fullscreen; picture-in-picture"
    allowfullscreen
            />
        </div>
    </div>
</div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const props = defineProps({
    link: String,
});

const emit = defineEmits(['closeModal']);

const close = () => {


  emit('closeModal');
};
</script>