<script setup lang="ts">
const links = [
  { name: 'GitHub', href: 'https://github.com/aidenharwood/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/aiden-harwood-026ab3174/' },
]
</script>

<template>
  <footer id="contact" class="band on-dark bg-(--footer) text-[#ffe9d2]">
    <div class="wrap">
      <h2 class="section-title">Say hello</h2>
      <p class="mt-4">
        <a href="mailto:aiden.harwood96@gmail.com" class="link text-[clamp(1.2rem,3.2vw,2.25rem)] font-bold">aiden.harwood96@gmail.com</a>
      </p>
      <p class="mt-6 flex flex-wrap gap-x-7">
        <a v-for="link in links" :key="link.href" :href="link.href" target="_blank" rel="noopener" class="link py-2">{{ link.name }}</a>
      </p>
    </div>
  </footer>
</template>
