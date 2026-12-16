<template>
  <v-container class="content-container page">
    <section class="section-block">
      <h1 class="page-title">
        Turtles in 3D
      </h1>
      <p class="lead mt-4">
        Turn a Turtle around and zoom in on the details. Every token ID shows
        the same default Turtle. You do not need a wallet.
      </p>

      <v-row class="mt-6">
        <v-col
          cols="12"
          md="7"
        >
          <TurtleModelViewer :model="model" />
        </v-col>

        <v-col
          cols="12"
          md="5"
        >
          <div class="panel">
            <h2 class="panel-title">
              Choose a Turtle
            </h2>
            <p class="mt-2">
              Type a token ID to see that Turtle's own 2D artwork here.
            </p>
            <v-form
              class="picker mt-4"
              @submit.prevent="showTyped"
            >
              <v-text-field
                v-model="typedId"
                label="Token ID"
                placeholder="43"
                inputmode="numeric"
                variant="outlined"
                density="compact"
                :error-messages="typedError"
                @update:model-value="typedError = ''"
              />
              <v-btn
                flat
                type="submit"
                class="custom-button picker-button"
              >
                Show
              </v-btn>
            </v-form>

            <div
              v-if="selectedId !== null"
              class="selected"
            >
              <img
                v-if="!artworkFailed"
                :key="selectedId"
                :src="artworkUrl(selectedId)"
                :alt="`2D artwork of Turtle #${selectedId}`"
                class="selected-art"
                @error="artworkFailed = true"
              >
              <div
                v-else
                class="selected-art selected-art-missing"
              >
                <v-icon icon="mdi-image-off-outline" />
              </div>
              <div>
                <p class="selected-name">
                  Turtle #{{ selectedId }}
                </p>
                <p v-if="model.isDefault">
                  This Turtle does not have its own 3D model yet. The viewer is showing the default Turtle.
                </p>
                <p v-if="artworkFailed">
                  Its 2D artwork could not be loaded. The ID may not be minted, or the image server is offline.
                </p>
              </div>
            </div>

            <v-divider class="my-5" />

            <h2 class="panel-title">
              Your Turtles
            </h2>
            <template v-if="!account.isConnected">
              <p class="mt-2 mb-4">
                Connect your wallet to pick from the Turtles you own. This page
                only reads your address. It never asks for a transaction.
              </p>
              <v-btn
                variant="outlined"
                class="outline-button"
                @click="open"
              >
                Connect Wallet
              </v-btn>
            </template>
            <p
              v-else-if="ownedState === 'loading'"
              class="mt-2"
            >
              Looking up the Turtles in your wallet…
            </p>
            <template v-else-if="ownedState === 'error'">
              <p class="mt-2 mb-4">
                We could not read your Turtles. You can still type a token ID above.
              </p>
              <v-btn
                variant="outlined"
                class="outline-button"
                @click="loadOwned"
              >
                Try again
              </v-btn>
            </template>
            <p
              v-else-if="ownedIds.length === 0"
              class="mt-2"
            >
              There are no Turtles in this wallet.
              <NuxtLink
                to="/mint-turtle"
                class="text-link"
              >Mint one</NuxtLink>
              or type any token ID above.
            </p>
            <div
              v-else
              class="owned-list mt-3"
            >
              <v-btn
                v-for="id in ownedIds"
                :key="id"
                :variant="id === selectedId ? 'flat' : 'outlined'"
                :class="id === selectedId ? 'custom-button' : 'outline-button'"
                @click="select(id)"
              >
                #{{ id }}
              </v-btn>
            </div>
          </div>
        </v-col>
      </v-row>
    </section>

    <section class="section-block">
      <h2 class="section-title">
        Move around the model
      </h2>
      <v-row class="mt-4">
        <v-col
          v-for="control in controls"
          :key="control.title"
          cols="12"
          md="4"
        >
          <v-icon
            :icon="control.icon"
            color="primary"
            size="36"
          />
          <h3 class="panel-title mt-2">
            {{ control.title }}
          </h3>
          <p class="mt-2">
            {{ control.copy }}
          </p>
        </v-col>
      </v-row>
    </section>

    <section class="section-block">
      <h2 class="section-title">
        Questions
      </h2>
      <v-expansion-panels
        class="mt-6"
        multiple
        :model-value="[0, 1, 2]"
        elevation="0"
      >
        <v-expansion-panel
          v-for="item in questions"
          :key="item.question"
          class="question"
          bg-color="background"
        >
          <v-expansion-panel-title class="question-title">
            {{ item.question }}
          </v-expansion-panel-title>
          <v-expansion-panel-text>
            <p>{{ item.answer }}</p>
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </section>

    <section class="section-block closing">
      <img
        src="/nfts.png"
        alt="Several Turtles NFTs in 2D"
        class="closing-image"
      >
      <div>
        <h2 class="section-title">
          Start with a 2D Turtle
        </h2>
        <p class="mt-4">
          Turtles NFTs live on Cronos. Mint one, or add an overlay to a Turtle
          you already own.
        </p>
        <div class="d-flex flex-wrap ga-4 mt-6">
          <v-btn
            flat
            size="large"
            class="custom-button"
            to="/mint-turtle"
          >
            Mint a Turtle
          </v-btn>
          <v-btn
            variant="outlined"
            size="large"
            class="outline-button"
            to="/generator"
          >
            Open NFT Generator
          </v-btn>
        </div>
      </div>
    </section>
  </v-container>
</template>

<script setup>
import { useAppKitAccount } from '@reown/appkit/vue'

useHead({
  title: 'Turtles in 3D',
  meta: [
    { name: 'description', content: 'Turn a 3D Turtle around and zoom in on the details. No wallet needed.' },
    { property: 'og:title', content: 'Turtles in 3D - Turtle On Cronos' },
    { property: 'og:description', content: 'Turn a 3D Turtle around and zoom in on the details. No wallet needed.' },
  ],
})

// Token IDs start at 0 and the contract's MAX_SUPPLY is 10,625.
const LAST_TOKEN_ID = 10624
const NFT_CONTRACT = '0x2bAA455e573df4019B11859231Dd9e425D885293'
const CRONOS_CHAIN_ID = 25
const LOOKUP_TIMEOUT_MS = 15000

const { getModel } = useTurtleModels()
const { open } = useContract()
const config = useRuntimeConfig()
const account = useAppKitAccount({ namespace: 'eip155' })

const selectedId = ref(null)
const artworkFailed = ref(false)
const model = computed(() => getModel(selectedId.value))

// The artwork files are numbered from 1, so token #43 uses 44.png.
const artworkUrl = id => `https://nft.turtleoncro.com/${id + 1}.png`

const select = (id) => {
  artworkFailed.value = false
  selectedId.value = id
}

const typedId = ref('')
const typedError = ref('')

const showTyped = () => {
  const text = String(typedId.value ?? '').trim()
  const id = Number(text)
  if (!/^\d+$/.test(text) || id > LAST_TOKEN_ID) {
    typedError.value = 'Enter a whole number from 0 to 10624.'
    return
  }
  select(id)
}

const ownedIds = ref([])
const ownedState = ref('loading')

const loadOwned = async () => {
  const { address } = account.value
  ownedState.value = 'loading'
  ownedIds.value = []
  try {
    const { tokens } = await $fetch(
      `${config.public.nftApiUrl}/api/${NFT_CONTRACT}/${CRONOS_CHAIN_ID}/tokens`,
      { query: { owner: address }, timeout: LOOKUP_TIMEOUT_MS },
    )
    if (address !== account.value.address) return
    ownedIds.value = (tokens || []).map(Number).sort((a, b) => a - b)
    ownedState.value = 'ready'
  }
  catch (error) {
    if (address !== account.value.address) return
    console.error('Error fetching Turtles:', error)
    ownedState.value = 'error'
  }
}

watch(() => account.value.address, (address) => {
  if (address) loadOwned()
}, { immediate: true })

const controls = [
  {
    icon: 'mdi-rotate-3d-variant',
    title: 'Turn',
    copy: 'Drag left or right with your mouse or one finger. The button under the model starts and stops it turning by itself.',
  },
  {
    icon: 'mdi-magnify-plus-outline',
    title: 'Zoom',
    copy: 'Scroll over the model with a mouse, or pinch with two fingers on a phone.',
  },
  {
    icon: 'mdi-cellphone',
    title: 'Place it in your room',
    copy: 'If your phone and browser support augmented reality, a "View in your room" button appears on the model.',
  },
]

const questions = [
  {
    question: 'Does the 3D model match my NFT?',
    answer: 'No. The viewer shows one default Turtle for every token ID. Choose your Turtle to see its own 2D artwork beside it.',
  },
  {
    question: 'Do I need a wallet to use this page?',
    answer: 'No. Connecting a wallet only saves you from typing the IDs of Turtles you own.',
  },
  {
    question: 'Does it cost anything to look?',
    answer: 'No. The viewer is free, and this page never sends a transaction.',
  },
]
</script>

<style scoped>
.page {
  padding-top: 3rem !important;
  line-height: 1.7;
}

.section-block {
  margin-bottom: 5rem;
}

.page-title {
  font-size: clamp(2.5rem, 6vw, 4.75rem);
  line-height: 0.98;
  text-transform: uppercase;
  font-weight: 800;
}

.lead {
  max-width: 640px;
  font-size: 1.125rem;
}

.section-title {
  font-size: 1.875rem;
  font-weight: 800;
  line-height: 1.2;
}

.panel {
  padding: 1.5rem;
  border: 1px solid rgba(var(--v-theme-primary), 0.18);
  border-radius: 24px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(255, 247, 237, 0.96));
}

.panel-title {
  font-size: 1.35rem;
  font-weight: 800;
  line-height: 1.2;
}

.picker {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.picker-button {
  height: 40px !important;
}

.selected {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.selected-art {
  flex: none;
  width: 96px;
  height: 96px;
  border-radius: 12px;
  object-fit: cover;
}

.selected-art-missing {
  display: grid;
  place-items: center;
  background: #f3e6d8;
}

.selected-name {
  font-weight: 800;
}

.outline-button {
  border-color: rgba(var(--v-theme-primary), 0.45);
  border-radius: 8px;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0;
}

.owned-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  max-height: 200px;
  overflow-y: auto;
}

.text-link {
  color: #a34f00;
  font-weight: 700;
}

.question {
  border-top: 1px solid rgba(var(--v-theme-primary), 0.25);
  border-radius: 0 !important;
}

.question-title {
  padding-inline: 0;
  font-size: 1.1rem;
  font-weight: 700;
}

.question :deep(.v-expansion-panel-text__wrapper) {
  padding-inline: 0;
}

.closing {
  display: grid;
  grid-template-columns: 2fr 3fr;
  align-items: center;
  gap: 3rem;
}

.closing-image {
  width: 100%;
  border-radius: 20px;
}

@media (max-width: 960px) {
  .section-block {
    margin-bottom: 3.5rem;
  }

  .closing {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>
