<template>
    <div
    class="fixed inset-0 flex items-center justify-center bg-gray-500/80">
        <div class="bg-white rounded shadow w-[98%] md:w-[60%] max-h-[89vh] overflow-y-auto">
            <div class="flex gap-2 items-center justify-between bg-primary-color text-white p-4">
                <p>{{ title }}</p>
                
                <ClientOnly>
                <Icon name="ic:baseline-cancel" 
                        size="24"
                        @click="close"/>
                </ClientOnly>   
            </div>
        
            <form class="p-4" @submit.prevent="send">
                <div class="w-full">
                        <p class="mb-3 font-semibold">Décembre 2026</p>

                        <div class="grid grid-cols-7 gap-2 text-center">
                            <div
                                v-for="day in ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']"
                                :key="day"
                                class="text-sm font-semibold"
                            >
                                {{ day }}
                            </div>

                            <div
                                v-for="empty in 1"
                                :key="`empty-${empty}`"
                            />

                            <button
                                v-for="day in 31"
                                :key="day"
                                type="button"
                                @click="form.day = String(day)"
                                :disabled="!listDaysNotUsed?.includes(String(day))"
                                
                                :class="[
                                    'p-2 rounded-lg border cursor-pointer disabled:bg-light-grey disabled:cursor-not-allowed disabled:hover:bg-light-grey',
                                    form.day === String(day)
                                        ? 'bg-primary-color text-white'
                                        : 'border-primary-color hover:bg-card-color/10'
                                ]"
                            >
                               <span class="text-xs">{{ day }}</span> 
                            </button>
                        </div>
                    </div>
                  
                    <UiLabelAndInput v-model:property="form.url"
                                    id="url"
                                    placeholder="url"
                                    type="text"
                                    label="Url video"/>


                    <div class="w-full flex justify-center mt-4">
                        <div class="w-full">
                            <iframe
                                v-if="form.url.trim()"
                                :src="getVideoUrl(form.url)"
                                class="w-full aspect-video"
                                allow="autoplay; fullscreen"
                                allowfullscreen
                            />
                        </div>
                    </div>
            <input type="checkbox" v-model="form.checked" class="opacity-0">

            <div class="text-center mt-4">
                <button type="submit" class="bg-primary-color cursor-pointer hover:bg-hover-primary-color text-white p-4 rounded-lg font-bold">valider</button>
            </div>
            
        </form> 
        </div>
        
    </div>
</template>
<script lang="ts" setup>
import type { PropType } from 'vue';
import type { ChristmasEventDto } from '~/interfaces/christmas-event.dto';


    const toast = useToast()
    const props = defineProps({
    title: String,
    listDaysNotUsed: Array as PropType<string[]>,
    video: Object as PropType<ChristmasEventDto>
    });

    const emit = defineEmits(['closeModal']);


    const form = reactive({
        url: '',
        day:'',
        checked: false
    })

    const send = async() => {
        if(form.day && form.url){
            try{
              const newVideo:ChristmasEventDto  =  await $fetch(`/api/admin/christmas-event/${props.video && props.video.id? props.video.id:'create'}`, {
                method: props.video && props.video.id? 'PATCH':'POST',
                body: {
                    day: Number(form.day),
                    url: getVideoUrl(form.url),
                    checked: form.checked
                }
                })
                toast.success('video ajoutee')
                close(newVideo)
            }catch(error:any){
                toast.error(error.data?.message)
            }
    
        }
    }

    const close = (video? : ChristmasEventDto) => {
        emit('closeModal', video );
    };

    watch(
  () => props.video,
  (newValue, oldValue) => {
    if(newValue){
      form.day = String(newValue.day)
      form.url = newValue.url
    }
  }, {immediate: true}
)

const getVideoUrl = (url: string) => {
    if(url.includes('drive.google.com') && !url.includes('preview')){
        const match = url.match(/drive\.google\.com\/file\/d\/([^/]+)/)

        if (match) {
            return `https://drive.google.com/file/d/${match[1]}/preview`
        }

    }

    return url
}

</script>