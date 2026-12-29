<script setup lang="ts">
import ClusterStatus from '@/components/cluster/ClusterStatus.vue'
import RouteMap from '@/components/cluster/RouteMap.vue'
import PageHeader from '@/components/content/PageHeader.vue'

const dashboards = [
  { name: 'Argo CD', href: 'https://argocd.aidenharwood.uk/applications', text: 'what’s deployed' },
  { name: 'Hubble', href: 'https://hubble.aidenharwood.uk', text: 'who’s talking to whom' },
  { name: 'Grafana', href: 'https://grafana.aidenharwood.uk', text: 'how it’s all doing' },
]

const hardware = [
  { value: 'i7-4790K', label: 'Processor, retired from a gaming PC' },
  { value: '32GB', label: 'Memory' },
  { value: 'Ubuntu', label: 'Server 24.04, on the machine itself' },
  { value: 'k3s', label: 'Kubernetes, across several virtual machines' },
]
</script>

<template>
  <PageHeader
    title="This page was served from my house"
    intro="Here’s the route every request, release and post takes to get to you. Pick a stop to read about it."
  />

  <section class="overflow-clip bg-panel py-[clamp(2rem,4vw,3.5rem)]">
    <div class="wrap"><RouteMap /></div>
  </section>

  <section class="band on-dark bg-teal text-cream">
    <div class="wrap grid items-start gap-x-20 gap-y-10 md:grid-cols-2">
      <div>
        <h2 class="section-title">See for yourself</h2>
        <p class="mt-4 max-w-[30em] text-lg">
          Open a terminal in a pod on the cluster and look around with kubectl or k9s. It’s read-only, it’s yours for 15 minutes, and then it’s deleted.
        </p>
        <p class="mt-5"><RouterLink to="/terminal" class="btn border-glow bg-glow text-aubergine">Open a terminal</RouterLink></p>
        <p class="mt-8 text-lg">Or watch it from the outside:</p>
        <ul class="mt-1 text-lg">
          <li v-for="board in dashboards" :key="board.href" class="py-1">
            <a :href="board.href" target="_blank" rel="noopener" class="link">{{ board.name }}</a>, for {{ board.text }}
          </li>
        </ul>
      </div>
      <ClusterStatus />
    </div>
  </section>

  <section class="band">
    <div class="wrap">
      <h2 class="section-title">The machine it runs on</h2>
      <dl class="mt-7 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="part in hardware" :key="part.value" class="flex flex-col-reverse justify-end border-t-4 pt-3.5">
          <dt>{{ part.label }}</dt>
          <dd class="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-tight">{{ part.value }}</dd>
        </div>
      </dl>
      <p class="mt-9"><RouterLink to="/blog/homelab-upgrades-new-hardware" class="link">Read about the upgrade</RouterLink></p>
    </div>
  </section>
</template>
