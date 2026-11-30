<template>
    <div
    class="fixed inset-0  bg-gray-500/80 z-99">
        <div class="h-full flex justify-center items-center relative">
            <ClientOnly class="absolute top-2 right-2">
                <Icon name="ic:baseline-cancel" 
                        size="40"
                        class="text-white hover:text-light-grey cursor-pointer"
                        @click="close()"/>
                </ClientOnly>   
        <div class="bg-white rounded shadow w-[90%] md:w-[60%]">
            <div class="w-full aspect-video">
        <iframe
            :src="link"
            class="w-full h-full"
            allow="autoplay"
            allowfullscreen
        />
    </div>
            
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