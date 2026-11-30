<template>
    <div class="fixed inset-0 flex items-center justify-center bg-gray-500/80 z-10 ">
        <div class="bg-white rounded shadow w-[98%] lg:w-[60%]"">
            <div class="flex gap-2 items-center justify-between bg-primary-color text-white p-4">
                            <h1 class="text-xl">Ce n'est pas encore l'heure !</h1>
                <ClientOnly>
                <Icon name="ic:baseline-cancel" 
                        size="30"
                        class="hover:text-light-grey cursor-pointer"
                        @click="close"/>
                </ClientOnly>   
            </div>
            <div class="flex items-center justify-center flex-col mt-8">
                <img src="~/assets/images/Oooh.png" class="w-[300px]">
                <p class="text-xl mt-8 mb-8">Reviens le bon jour pour découvrir la vidéo !</p>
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