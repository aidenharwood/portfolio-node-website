<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { FitAddon } from '@xterm/addon-fit'
import { Terminal } from '@xterm/xterm'
import '@xterm/xterm/css/xterm.css'
import PageHeader from '@/components/content/PageHeader.vue'
import { useAsync } from '@/composables/useAsync'
import { useTerminalSession } from '@/composables/useTerminalSession'
import { getTerminalInfo } from '@/lib/terminal'

const suggestions = ['k9s -A', 'kubectl get pods -A', 'kubectl get nodes -o wide']

const { data: info } = useAsync(() => null, getTerminalInfo)
// If the API can't say, let people try: connecting explains what went wrong
const switchedOff = computed(() => info.value?.enabled === false)

const FONT = '"JetBrains Mono Variable"'
const panel = useTemplateRef('panel')
const screen = useTemplateRef('screen')
const fit = new FitAddon()
const term = new Terminal({
  cursorBlink: true,
  fontFamily: `${FONT}, ui-monospace, monospace`,
  fontSize: window.innerWidth < 640 ? 12 : 14,
  lineHeight: 1.15,
  scrollback: 2000,
  theme: {
    background: '#130b24',
    foreground: '#ffe9d2',
    cursor: '#ffc24b',
    cursorAccent: '#130b24',
    selectionBackground: '#5b4a86',
    black: '#251a3f',
    red: '#ff6a5e',
    green: '#6be39a',
    yellow: '#ffc24b',
    blue: '#6aa5ff',
    magenta: '#ff7fb0',
    cyan: '#58d8e6',
    white: '#ffe9d2',
    brightBlack: '#8d7fb0',
  },
})

const { state, message, start, end, type, resize } = useTerminalSession((data) => term.write(data))

function open() {
  term.reset()
  fit.fit()
  start(term.cols, term.rows)
  term.focus()
  panel.value?.scrollIntoView({ block: 'start' })
}

function run(command: string) {
  type(`${command}\r`)
  term.focus()
}

term.onData(type)
term.onResize(({ cols, rows }) => resize(cols, rows))
// Leave Shift+Tab to the browser, so keyboard users can get back out
term.attachCustomKeyEventHandler((event) => !(event.key === 'Tab' && event.shiftKey))

const observer = new ResizeObserver(() => fit.fit())

onMounted(async () => {
  // xterm measures the font once, so it has to be there first
  await document.fonts.load(`14px ${FONT}`)
  if (!screen.value) return
  term.loadAddon(fit)
  term.open(screen.value)
  observer.observe(screen.value)
})

onBeforeUnmount(() => {
  observer.disconnect()
  term.dispose()
})
</script>

<template>
  <PageHeader
    title="A terminal on my cluster"
    :intro="`This opens a shell in a pod that’s started just for you. Look around as much as you like: you can’t change anything, it lasts ${info?.minutes ?? 15} minutes, and then the pod is deleted.`"
  />

  <section class="wrap pb-16">
    <div ref="panel" class="-scroll-mt-4 overflow-hidden rounded-md bg-[#130b24] text-[#ffe9d2] [--focus:#ffc24b]">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-1 bg-[#251a3f] px-5 py-2">
        <p class="flex min-h-11 items-center gap-2.5 font-semibold" role="status">
          <span
            class="size-3 flex-none rounded-full"
            :class="{ 'bg-[#8d7fb0]': state === 'idle' || state === 'ended', 'bg-glow motion-safe:animate-pulse': state === 'starting', 'bg-[#6be39a]': state === 'ready' }"
          />
          {{ switchedOff ? 'Switched off' : state === 'idle' ? 'Not connected' : message }}
        </p>
        <div v-if="state === 'ready'" class="flex flex-wrap items-center gap-2">
          <button
            v-for="command in suggestions"
            :key="command"
            type="button"
            class="min-h-11 rounded-md border-2 border-[#5b4a86] px-3 font-mono text-sm font-medium hover:bg-[#5b4a86]"
            @click="run(command)"
          >
            {{ command }}
          </button>
        </div>
        <button v-if="state === 'starting' || state === 'ready'" type="button" class="link min-h-11 sm:ml-auto" @click="end">End session</button>
      </div>

      <div class="relative">
        <!-- The padding goes outside: xterm sizes itself to the whole of its parent -->
        <div class="px-4 py-3">
          <div ref="screen" class="h-[clamp(20rem,calc(100vh-13rem),44rem)]" />
        </div>
        <div v-if="state === 'idle' || state === 'ended'" class="absolute inset-0 grid place-items-center" :class="{ 'bg-[#130b24cc]': state === 'ended' }">
          <p v-if="switchedOff" class="max-w-md px-6 text-center text-lg">
            The terminal is switched off at the moment. You can still see
            <RouterLink to="/how-it-works" class="link">how the cluster is doing</RouterLink>.
          </p>
          <button v-else type="button" class="btn border-glow bg-glow text-aubergine" @click="open">
            {{ state === 'idle' ? 'Open a terminal' : 'Open a new one' }}
          </button>
        </div>
      </div>
    </div>
    <p class="mt-4 text-base">Using a keyboard? Shift+Tab takes you back out of the terminal.</p>
  </section>
</template>
