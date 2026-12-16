<template>
  <div class="viewer">
    <div class="viewer-stage">
      <p
        v-if="model.isDefault && state !== 'error'"
        class="default-label"
      >
        Default Turtle model
      </p>
      <model-viewer
        v-if="libraryReady && state !== 'error'"
        :key="attempt"
        ref="viewer"
        :src="source"
        :alt="model.alt"
        :auto-rotate="turning || null"
        camera-controls
        touch-action="pan-y"
        interaction-prompt="none"
        ar
        ar-modes="webxr quick-look"
        shadow-intensity="1"
        class="viewer-canvas"
        @progress="onProgress"
        @load="onLoad"
        @error="onError"
      >
        <!-- Our own progress bar and AR button replace the built-in ones.
             These are native web component slots, not Vue slots. model-viewer
             shows the AR button only on phones that support it. -->
        <!-- eslint-disable vue/no-deprecated-slot-attribute -->
        <div slot="progress-bar" />
        <button
          slot="ar-button"
          class="ar-button"
        >
          View in your room
        </button>
        <!-- eslint-enable vue/no-deprecated-slot-attribute -->
      </model-viewer>

      <div
        v-if="state === 'loading'"
        class="viewer-message viewer-loading"
        role="status"
      >
        <p class="message-title">
          Loading the 3D model
        </p>
        <v-progress-linear
          indeterminate
          color="primary"
          height="6"
          rounded
          class="message-progress"
        />
        <p>This can take a while on a slow connection.</p>
      </div>

      <div
        v-else-if="state === 'error'"
        class="viewer-message"
        role="alert"
      >
        <v-icon
          icon="mdi-cube-off-outline"
          color="primary"
          size="56"
        />
        <p class="message-title">
          The 3D model did not load
        </p>
        <p>
          The file server may be offline, or your connection dropped.
          This only affects the 3D view. Your NFT is not affected.
        </p>
        <v-btn
          flat
          class="custom-button mt-2"
          @click="retry"
        >
          Try again
        </v-btn>
      </div>
    </div>

    <div class="viewer-controls">
      <v-btn
        variant="outlined"
        class="viewer-button"
        :prepend-icon="turning ? 'mdi-pause' : 'mdi-rotate-3d-variant'"
        :disabled="state !== 'ready'"
        @click="turning = !turning"
      >
        {{ turning ? 'Stop turning' : 'Start turning' }}
      </v-btn>
      <v-btn
        variant="outlined"
        class="viewer-button"
        prepend-icon="mdi-restore"
        :disabled="state !== 'ready'"
        @click="resetView"
      >
        Reset view
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  model: {
    type: Object,
    required: true,
  },
})

// A dead host can hold a request open without failing it, so stop waiting
// when nothing has arrived for this long.
const STALL_MS = 20000

// Downloading the viewer code reports no progress, so it gets a longer limit.
const LIBRARY_MS = 60000

const viewer = ref(null)
const libraryReady = ref(false)
const state = ref('loading')
const attempt = ref(0)
// model-viewer remembers a failed address and will not request it again. On a
// retry, a new fragment makes it a new address without changing what the
// server sees.
const source = computed(() =>
  attempt.value > 1 ? `${props.model.url}#${attempt.value}` : props.model.url,
)
const turning = ref(false)
let stallTimer

const failAfter = (ms) => {
  clearTimeout(stallTimer)
  stallTimer = setTimeout(onError, ms)
}

// The percentages model-viewer reports reach 100 before the file arrives, so
// they only restart the stall timer and are not shown.
const onProgress = () => {
  if (state.value === 'loading') failAfter(STALL_MS)
}

const onLoad = () => {
  clearTimeout(stallTimer)
  state.value = 'ready'
}

const onError = () => {
  clearTimeout(stallTimer)
  state.value = 'error'
}

const start = async () => {
  state.value = 'loading'
  attempt.value++
  failAfter(LIBRARY_MS)
  try {
    await import('@google/model-viewer')
    libraryReady.value = true
    if (state.value === 'loading') failAfter(STALL_MS)
  }
  catch (error) {
    console.error('Error loading the 3D viewer:', error)
    onError()
  }
}

const retry = () => start()

const resetView = () => {
  viewer.value.resetTurntableRotation()
  // Make model-viewer apply its starting values again. The target matters too:
  // two fingers, a right-button drag or a single tap all move it.
  viewer.value.requestUpdate('cameraTarget')
  viewer.value.requestUpdate('cameraOrbit')
  viewer.value.requestUpdate('fieldOfView')
  viewer.value.jumpCameraToGoal()
}

watch(() => props.model.url, start)

onMounted(() => {
  turning.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  start()
})

onBeforeUnmount(() => {
  state.value = 'closed'
  clearTimeout(stallTimer)
})
</script>

<style scoped>
.viewer-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 560px;
  overflow: hidden;
  border: 1px solid rgba(var(--v-theme-primary), 0.22);
  border-radius: 28px;
  background: radial-gradient(circle at 50% 40%, #ffffff 0%, #fff1e0 100%);
  box-shadow: 0 24px 60px rgba(141, 83, 21, 0.12);
}

.viewer-canvas {
  flex: 1;
  width: 100%;
  min-height: 0;
}

.viewer-message {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 2rem;
  text-align: center;
  line-height: 1.6;
}

.viewer-loading {
  position: absolute;
  inset: 0;
}

.viewer-message p {
  max-width: 380px;
}

.message-title {
  font-size: 1.35rem;
  font-weight: 800;
}

.message-progress {
  max-width: 240px;
  flex: none;
}

.default-label {
  flex: none;
  padding: 0.5rem 1rem;
  background: #1e1e1e;
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  text-align: center;
}

.ar-button {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  background: #1e1e1e;
  color: #fff;
  font-weight: 700;
}

.viewer-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
}

.viewer-button {
  border-color: rgba(var(--v-theme-primary), 0.45);
  border-radius: 8px;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0;
}

@media (max-width: 600px) {
  .viewer-stage {
    height: 440px;
  }
}
</style>
