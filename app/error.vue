<script setup lang="ts">
import type { NuxtError } from '#app'
import { fa_ir } from '@nuxt/ui/locale'

defineProps<{
  error: NuxtError
}>()

useHead({
  htmlAttrs: {
    lang: 'fa',
    dir: 'rtl'
  }
})

useSeoMeta({
  title: 'صفحه پیدا نشد',
  description: 'متأسفیم؛ این صفحه پیدا نشد.'
})

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'))
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('docs'), {
  server: false
})

provide('navigation', navigation)
</script>

<template>
  <UApp :locale="fa_ir">
    <AppHeader />

    <UError :error="error" />

    <AppFooter />

    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        :navigation="navigation"
      />
    </ClientOnly>
  </UApp>
</template>
