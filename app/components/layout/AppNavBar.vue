<template>
    <div class="flex bg-white/90 justify-between items-center p-2.5 shadow-md">
        <NuxtLink :to="'/'" class="flex items-center gap-2">
          <img src="~/assets/images/boucle_geek.png" class="w-[40px]" alt="">
        </NuxtLink>

        <div class="flex gap-4 items-center" v-if="(auth.user && auth.user.role==='ADMIN') || (auth.user && auth.user.role==='ARTIST')"> 
          <NuxtLink :to="'/admin/events'" class="flex items-center gap-2" >
            <ClientOnly class="flex items-center">
              <Icon name="mdi-light:view-dashboard" />
            </ClientOnly>
            <p>Dashboard</p>
          </NuxtLink>

          <ClientOnly>
            <Icon @click="logout" name="cuida:power-outline" />
          </ClientOnly>

        </div>


        <NuxtLink :to="'/login'" class="flex items-center gap-2" v-else>
          <ClientOnly>
            <Icon name="mdi-light:book" />
          </ClientOnly>
          <p>Login</p>
        </NuxtLink>
    </div>
</template>
<script lang="ts" setup>
const auth = useAuthStore()
const toast = useToast()
const logout = async() =>{
  try{
       await auth.logout()
       toast.success('Vous avez été déconnecté')
  }catch(error:any){
     toast.error(error.data?.message)
  }

   navigateTo('/')
}
</script>