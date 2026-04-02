<script setup lang="ts">
import { ref } from 'vue'

import CockpitButton from '@/components/CockpitButton.vue'
import CockpitInput from '@/components/CockpitInput.vue'
import CockpitTable from '@/components/CockpitTable.vue'
import CockpitToggle from '@/components/CockpitToggle.vue'
import CockpitRadio from '@/components/CockpitRadio.vue'
import CockpitCheckbox from '@/components/CockpitCheckbox.vue'

const asyncBusy = ref(false)

function runAsyncDemo() {
  asyncBusy.value = true
  window.setTimeout(() => {
    asyncBusy.value = false
  }, 2000)
}

const editableProducts = ref([
  { id: 'p1', name: 'Neon Keyboard', price: 129.0, status: 'Active' },
  { id: 'p2', name: 'Cockpit Mouse', price: 89.0, status: 'Active' },
  { id: 'p3', name: 'Glove Controller', price: 219.0, status: 'Draft' },
])

const selectedProductIds = ref<Array<string | number>>(['p1'])

const orders = [
  { id: 'o1', customer: 'Alice', total: 428.5, status: 'Paid' },
  { id: 'o2', customer: 'Bob', total: 98.99, status: 'Pending' },
  { id: 'o3', customer: 'Carmen', total: 219.0, status: 'Paid' },
]

const users = [
  { id: 'u1', email: 'alice@company.com', role: 'Admin', active: true },
  { id: 'u2', email: 'bob@company.com', role: 'Editor', active: false },
  { id: 'u3', email: 'carol@company.com', role: 'Viewer', active: true },
]

const inputEmail = ref('alice@company.com')
const inputPassword = ref('')
const inputQty = ref<number | null>(12)
const inputSearch = ref('')
const inputDisabled = ref('Locked')
const toggleOnRight = ref(true)
const toggleOnLeft = ref(false)

const radioOptions = [
  { label: 'Performance', value: 'performance' },
  { label: 'Comfort', value: 'comfort' },
  { label: 'Sport', value: 'sport' },
]
const selectedRadio = ref<string | number | null>('comfort')

const singleCheckbox = ref(false)
const singleIndeterminateCheckbox = ref(false)

const checkboxOptions = [
  { label: 'Comfort', value: 'comfort' },
  { label: 'Sport', value: 'sport' },
  { label: 'Eco', value: 'eco' },
  { label: 'Safety', value: 'safety' },
]
const multipleSelectedCheckboxes = ref<Array<string | number>>(['comfort', 'safety'])
</script>

<template>
  <div
    class="min-h-[calc(100vh-4rem)] bg-cockpit-bg px-4 py-10 text-cockpit-textPrimary"
  >
    <div class="mx-auto max-w-3xl">
      <header class="mb-10 border-b border-white/[0.08] pb-6">
        <h1
          class="text-2xl font-semibold tracking-tight text-cockpit-textPrimary"
        >
          Component showcase
        </h1>
        <p class="mt-2 text-sm text-cockpit-textSecondary">
          Trang demo UI Kit Mercedes Cockpit — thêm section khi có component
          mới.
        </p>
      </header>

      <section class="space-y-6">
        <div
          class="cockpit-card rounded-2xl border border-white/[0.08] bg-cockpit-panel p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <h2
            class="mb-4 text-sm font-semibold uppercase tracking-wider text-cockpit-primary"
          >
            CockpitButton
          </h2>
          <p class="mb-6 text-sm text-cockpit-textSecondary">
            Variants, icon (slot), loading.
          </p>
          <div class="mb-8 flex flex-wrap items-center gap-4">
            <CockpitButton>Primary</CockpitButton>
            <CockpitButton variant="ghost">Ghost</CockpitButton>
            <CockpitButton variant="outline">Outline</CockpitButton>
            <CockpitButton variant="danger">Danger</CockpitButton>
            <CockpitButton disabled>Disabled</CockpitButton>
          </div>

          <p class="mb-3 text-xs font-medium uppercase text-cockpit-textMuted">
            Icon + loading
          </p>
          <div class="flex flex-wrap items-center gap-4">
            <CockpitButton>
              <template #icon>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M19 21H5a2 2 0 01-2-2V7a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2zM7 3v4h10V3M9 12h2m0 0h2m-2 0v2m0-2V10"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </svg>
              </template>
              Lưu thay đổi
            </CockpitButton>

            <CockpitButton variant="outline">
              Tiếp theo
              <template #iconRight>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 6l6 6-6 6"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </template>
            </CockpitButton>

            <CockpitButton :loading="true">Đang gửi…</CockpitButton>

            <CockpitButton :loading="asyncBusy" @click="runAsyncDemo">
              Giả lập async (2s)
            </CockpitButton>
          </div>
        </div>

        <div
          class="cockpit-card rounded-2xl border border-white/[0.08] bg-cockpit-panel p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <h2
            class="mb-4 text-sm font-semibold uppercase tracking-wider text-cockpit-primary"
          >
            CockpitTable
          </h2>
          <p class="mb-6 text-sm text-cockpit-textSecondary">
            Dummy data + slots (header/body/actions). Hover neon accent.
          </p>

          <div class="space-y-8">
            <div>
              <p
                class="mb-3 text-xs font-medium uppercase text-cockpit-textMuted"
              >
                Products
              </p>
              <CockpitTable
                v-model:rows="editableProducts"
                v-model:model-value="selectedProductIds"
                :selectable="true"
                :editable-keys="['price', 'status']"
                led-preset="cyan"
                led-trail="medium"
                :headers="[
                  { key: 'name', label: 'Product' },
                  { key: 'price', label: 'Price' },
                  { key: 'status', label: 'Status' },
                ]"
                striped
              >
                <template #actions>
                  <div class="flex justify-end gap-2">
                    <CockpitButton variant="ghost">View</CockpitButton>
                  </div>
                </template>
              </CockpitTable>
            </div>

            <div>
              <p
                class="mb-3 text-xs font-medium uppercase text-cockpit-textMuted"
              >
                Orders
              </p>
              <CockpitTable
                :headers="[
                  { key: 'customer', label: 'Customer' },
                  { key: 'total', label: 'Total' },
                  { key: 'status', label: 'Status' },
                ]"
                :rows="orders"
                striped
                led-preset="aurora"
                led-trail="medium"
              >
                <template #actions>
                  <div class="flex justify-end gap-2">
                    <CockpitButton variant="ghost">Details</CockpitButton>
                  </div>
                </template>
              </CockpitTable>
            </div>

            <div>
              <p
                class="mb-3 text-xs font-medium uppercase text-cockpit-textMuted"
              >
                Users
              </p>
              <CockpitTable
                :headers="[
                  { key: 'email', label: 'Email' },
                  { key: 'role', label: 'Role' },
                  { key: 'active', label: 'Active' },
                ]"
                :rows="users"
                led-preset="matrix"
                led-trail="medium"
              >
                <template #header>
                  <th
                    scope="col"
                    class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-cockpit-textMuted"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-cockpit-textMuted"
                  >
                    Role
                  </th>
                  <th
                    scope="col"
                    class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-cockpit-textMuted"
                  >
                    Active
                  </th>
                  <th
                    scope="col"
                    class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-cockpit-textMuted"
                  >
                    Actions
                  </th>
                </template>
                <template #actions>
                  <div class="flex justify-end gap-2">
                    <CockpitButton variant="outline">Edit</CockpitButton>
                  </div>
                </template>
              </CockpitTable>
            </div>
          </div>
        </div>

        <div
          class="cockpit-card rounded-2xl border border-white/[0.08] bg-cockpit-panel p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <h2
            class="mb-4 text-sm font-semibold uppercase tracking-wider text-cockpit-primary"
          >
            CockpitInput
          </h2>
          <p class="mb-6 text-sm text-cockpit-textSecondary">
            Label, placeholder, inset style, LED border (error -> đỏ).
          </p>

          <div class="space-y-4">
            <CockpitInput
              v-model="inputEmail"
              label="Email"
              type="email"
              placeholder="alice@company.com"
            />

            <CockpitInput
              v-model="inputPassword"
              label="Password"
              type="password"
              placeholder="••••••••"
              error="Password is required"
            />

            <div class="grid grid-cols-2 gap-4">
              <CockpitInput
                v-model="inputQty"
                label="Quantity"
                type="number"
                :min="0"
                :max="999"
                :step="1"
              />

              <CockpitInput
                v-model="inputSearch"
                label="Search"
                type="search"
                placeholder="Search..."
              />
            </div>

            <CockpitInput
              v-model="inputDisabled"
              label="Disabled"
              type="text"
              disabled
            />
          </div>
        </div>

        <div
          class="cockpit-card rounded-2xl border border-white/[0.08] bg-cockpit-panel p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <h2
            class="mb-4 text-sm font-semibold uppercase tracking-wider text-cockpit-primary"
          >
            CockpitToggle
          </h2>
          <p class="mb-6 text-sm text-cockpit-textSecondary">
            Neon glow when ON, smooth motion, label left/right.
          </p>

          <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
            <CockpitToggle
              v-model="toggleOnRight"
              label="Notifications"
              label-position="right"
            />
            <CockpitToggle
              v-model="toggleOnLeft"
              label="Maintenance"
              label-position="left"
            />
          </div>
        </div>

        <div
          class="cockpit-card rounded-2xl border border-white/[0.08] bg-cockpit-panel p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <h2
            class="mb-4 text-sm font-semibold uppercase tracking-wider text-cockpit-primary"
          >
            CockpitRadio
          </h2>
          <p class="mb-6 text-sm text-cockpit-textSecondary">
            Neon checked state, focus ring, accessible radiogroup.
          </p>

          <CockpitRadio
            v-model="selectedRadio"
            group-label="Mode"
            :options="radioOptions"
          />
        </div>

        <div
          class="cockpit-card rounded-2xl border border-white/[0.08] bg-cockpit-panel p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <h2
            class="mb-4 text-sm font-semibold uppercase tracking-wider text-cockpit-primary"
          >
            CockpitCheckbox
          </h2>
          <p class="mb-6 text-sm text-cockpit-textSecondary">
            Single + multiple selection, neon checked state, indeterminate support.
          </p>

          <div class="flex flex-col gap-4">
            <CockpitCheckbox v-model="singleCheckbox" label="Enable cabin lights" />

            <CockpitCheckbox
              v-model="singleIndeterminateCheckbox"
              label="Maintenance mode"
              :indeterminate="true"
            />

            <CockpitCheckbox
              v-model="multipleSelectedCheckboxes"
              group-label="Features"
              :options="checkboxOptions"
              :indeterminate-values="['sport']"
            />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
