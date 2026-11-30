<template>
    <div class="flex bg-white/90 justify-between align-center items-center p-2.5 shadow-md">
        <NuxtLink :to="'/'" class="flex items-center gap-2">
          <img src="~/assets/images/boucle_geek.png" class="w-[40px]" alt="">
        </NuxtLink>

        <NuxtLink :to="'/login'" class="flex items-center gap-2">
          <ClientOnly>
            <Icon name="mdi-light:book" />
          </ClientOnly>
          <p>Login</p>
        </NuxtLink>
    </div>
</template>
<script lang="ts" setup></script>