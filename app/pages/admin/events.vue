<template>
<div class="">
    <div class="flex flex-row-reverse">
             <button @click="openModal('Ajouter')" 
                    class="bg-primary-color text-white p-4 rounded-lg font-bold disabled:bg-gray-300 disabled:text-gray-500 hover:bg-hover-primary-color  transition-colors duration-100 ease-in-out">
            <div class="flex gap-2 items-center">
                <ClientOnly>
                     <Icon name="codicon:add-compact" size="15" />
                     <p>Ajouter</p>
                </ClientOnly>
            </div>
            </button>
    </div>

        <table class="bg-white w-full border mt-8">
        <thead>
            <tr class="border border-b-pink ">
                <th class="text-xs md:text-base p-2.5 text-center">Jour</th>
                <th class="text-center text-xs md:text-base">Action</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="video in videos" :key="video.id">
                <td >
                    <p class="pl-2 text-pink font-bold pt-2.5 pb-2.5 text-xs md:text-base text-center">
                        {{ video.day }}
                    </p>
                </td>

                <td class="text-center">
                    <ClientOnly>
                        <Icon
                            class="text-[30px] text-pink inline-block "
                            name="mdi-light:pencil"
                            @click="openModal('Modifier', video)"
                        />
                    </ClientOnly>
                </td>
            </tr>
        </tbody>
    </table>
    
    <PopupAdminCalendarNoel v-if="isOpenModal" 
        :listDaysNotUsed="listDaysNotUsed" 
        :video="selectedVideo" 
        :title="titleModal"
        @closeModal="closeModal"
    />
</div>
</template>
<script lang="ts" setup>
import type { ChristmasEventDto } from '~/interfaces/christmas-event.dto'

const isOpenModal=ref(false)
const selectedVideo = ref<ChristmasEventDto>()
const days = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23','24']
const videos = ref<ChristmasEventDto[]>([])
const titleModal = ref('')

const listDaysNotUsed= ref<string[]>(days)

const closeModal = (video: ChristmasEventDto) => {
    isOpenModal.value = false;

    if (video && video.id) {
            const index = videos.value.findIndex(
                c => c.id === video.id
            )

            if (index !== -1) {
                videos.value[index] = video
            } else {
                videos.value.push(video)
            }

        videos.value.sort((a, b) => a.day - b.day)
    }
    selectedVideo.value = undefined
    filterDisabled()
}

const openModal = (title:string, video?: ChristmasEventDto) =>{
    selectedVideo.value = video
    isOpenModal.value=true
    titleModal.value = title
    filterDisabled()
}

const filterDisabled = () => {
    listDaysNotUsed.value = Array.from({ length: 31 }, (_, i) => String(i + 1))
    .filter(day => !videos.value.some(video => video.day === Number(day))) 

    if(selectedVideo.value){
        listDaysNotUsed.value.push(String(selectedVideo.value.day))
    }
}

onMounted(async ()=>{
    videos.value= await $fetch<ChristmasEventDto[]>(`/api/christmas-event/all`)
    filterDisabled()
})
</script>