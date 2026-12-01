<template>
    <div class="flex justify-center items-end flex-wrap gap-2">
        <svg
            class="md:h-[90vh]"
            viewBox="0 0 1620 2160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <g id="sapin">
                <image
                    :href="calendrier"
                    x="0"
                    y="0"
                    width="1620"
                    height="2160"
                />

                <ellipse
                    v-for="boule in boules"
                    :cx="boule.cx"
                    :cy="boule.cy"
                    :rx="boule.rx"
                    :ry="boule.ry"
                    :fill="boule.color"
                    fill-opacity="0.87"
                    @click="openVideoModal(boule.link)"
                    class="cursor-pointer hover:fill-[#D9D9D9]"
                />
            </g>
        </svg>
            <PopupVideoViewer v-if="showVideoModal" :link='selectedLink' @closeModal="showVideoModal= false"/>
            <PopupErrorModal v-if="showErrorModal"  @closeModal="showErrorModal = false"/>

            <div class="flex gap-2 items-center text-primary-color underline cursor-pointer hover:text-hover-primary-color">
                <ClientOnly class="flex items-center">
                    <Icon name="akar-icons:instagram-fill" />
                </ClientOnly>
                <p @click="openLink" class="cursor-pointer">
                    Mayu
                </p>
            </div>
  
        
    </div>
     <p class="text-center mt-3 self-end">Version : {{ config.public.appVersion }}</p>
</template>
<script lang="ts" setup>
import calendrier from '~/assets/images/calendrier_noel.jpg'
import type { ChristmasEventDto } from '~/interfaces/christmas-event.dto'
const selectedLink=ref()
const showVideoModal=ref(false)
const showErrorModal=ref(false)
const videos = ref<ChristmasEventDto[]>([])
const boules = [
    {id: 1, cx:"578.5", cy:"645.5", rx:"70.5", ry:"71.5", color: 'transparent', link:'' },
    {id: 2, cx:"387", cy:"1428", rx:"66", ry:"67", color: 'transparent', link:'' },
    {id: 3, cx:"688.5", cy:"944.5", rx:"56.5", ry:"57.5", color: 'transparent', link:'' },
    {id: 4, cx:"639.5", cy:"473.5", rx:"60.5", ry:"60.5", color: 'transparent', link:'' },
    {id: 5, cx:"432", cy:"1238", rx:"66", ry:"67", color: 'transparent', link:'' },
    {id: 6, cx:"419", cy:"796", rx:"78", ry:"79", color: 'transparent' , link:''},
    {id: 7, cx:"1231.5", cy:"1433.5", rx:"70.5", ry:"71.5", color: 'transparent', link:'' },
    {id: 8, cx:"783.5", cy:"1116.5", rx:"84.5", ry:"85.5", color: 'transparent', link:'' },
    {id: 9, cx:"1025.5", cy:"604.5", rx:"60.5", ry:"61.5" , color: 'transparent', link:''},
    {id: 10, cx:"516.5", cy:"1638.5", rx:"75.5", ry:"76.5" , color: 'transparent', link:''},
    {id: 11, cx:"477", cy:"950", rx:"58", ry:"59" , color: 'transparent', link:''},
    {id: 12, cx:"849", cy:"1285", rx:"66", ry:"66", color: 'transparent' },
    {id: 13, cx:"1044.5", cy:"1602.5", rx:"70.5", ry:"71.5" , color: 'transparent', link:''},
    {id: 14, cx:"827.5", cy:"675.5", rx:"70.5", ry:"71.5" , color: 'transparent', link:''},
    {id: 15, cx:"293.5", cy:"1597.5", rx:"75.5", ry:"76.5", color: 'transparent', link:'' },
    {id: 16, cx:"1040", cy:"1172", rx:"62", ry:"62", color: 'transparent', link:'' },
    {id: 17, cx:"794.5", cy:"359.5", rx:"67.5", ry:"68.5", color: 'transparent', link:'' },
    {id: 18, cx:"1319", cy:"1608", rx:"77", ry:"77", color: 'transparent', link:'' },
    {id: 19, cx:"643.5", cy:"1267.5", rx:"71.5", ry:"71.5", color: 'transparent', link:'' },
    {id: 20, cx:"1107.5", cy:"796.5", rx:"72.5", ry:"72.5", color: 'transparent', link:'' },
    {id: 21, cx:"846", cy:"1617", rx:"81", ry:"81", color: 'transparent', link:'' },
    {id: 22, cx:"950.5", cy:"458.5", rx:"61.5", ry:"62.5", color: 'transparent', link:'' },
    {id: 23, cx:"727.5", cy:"1452.5", rx:"70.5", ry:"71.5", color: 'transparent' , link:'' },
    {id: 24, cx:"1034.5", cy:"995.5", rx:"77.5", ry:"77.5", color: 'transparent', link:'' },
]

const openVideoModal = (link?:string) => {

    if(link !=='' || link === undefined){
        showVideoModal.value = true;
        selectedLink.value = link
    }else{
        showErrorModal.value = true
    }

}

const openLink= () =>{
     window.open('https://www.instagram.com/mayuniverses/', '_blank')

}

onMounted(async ()=>{
     videos.value= await $fetch<ChristmasEventDto[]>(`/api/christmas-event/all`)
    boules.forEach((boule) => {
        const video = videos.value.find(video => video.day === boule.id)

        boule.link = video?.url ?? ''
    })
})
  const config = useRuntimeConfig()

</script>