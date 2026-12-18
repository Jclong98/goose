<script setup lang="ts">
import { ref } from "vue";

import GCard from "@/components/GCard/GCard.vue";
import { useDialogForm } from "@/composables/useDialogForm";
import { GButton, GDialog } from "@/components";

const data = ref<{ name: string; age: number }>({
  name: "John Doe",
  age: 30,
});

const loading = ref(false);
const { dialogState, bindings } = useDialogForm({
  state: data,
  onSubmit: async (state) => {
    loading.value = true;
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate async operation
    data.value = state;
    loading.value = false;
  },
});
</script>

<template>
  <div>
    <pre>{{ data }}</pre>

    <GDialog v-bind="bindings.dialog">
      <template #activator="{ binding }">
        <GButton v-bind="binding"> Open Dialog </GButton>
      </template>

      <template #default="{ closeBinding }">
        <GCard class="rounded border">
          <GCard variant="surface-2" class="border-b px-4 py-2">
            <h2 class="text-lg font-semibold">Edit Profile</h2>
          </GCard>

          <form v-bind="bindings.form" class="card flex flex-col gap-4 p-4" id="my-form">
            <label>
              Name:
              <input v-model="dialogState.name" class="ml-2 rounded border px-2 py-1" type="text" />
            </label>

            <label>
              Age:
              <input
                v-model="dialogState.age"
                class="ml-2 rounded border px-2 py-1"
                type="number"
              />
            </label>
          </form>

          <GCard class="flex flex-row justify-end gap-2 border-t px-4 py-2">
            <GButton v-bind="closeBinding"> Close </GButton>

            <GButton
              form="my-form"
              type="submit"
              variant="primary"
              :loading="loading"
              :disabled="loading"
            >
              Save
            </GButton>
          </GCard>
        </GCard>
      </template>
    </GDialog>
  </div>
</template>
