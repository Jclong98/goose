<script lang="ts" setup>
import { GCard, GTab, GTabPanel, GTabPanels, GTabs } from "@/components";
import { ref } from "vue";

const selected = ref("profile");
</script>

<template>
  <GCard class="flex-row border">
    <!-- The indicator sits on the left edge and the tab list stacks vertically -->
    <GTabs v-model="selected" orientation="vertical">
      <GTab id="tab-profile" value="profile" controls="panel-profile">Profile</GTab>
      <GTab id="tab-security" value="security" controls="panel-security">Security</GTab>
      <GTab id="tab-notifications" value="notifications" controls="panel-notifications">
        Notifications
      </GTab>
    </GTabs>

    <GTabPanels :value="selected" class="flex-1">
      <GTabPanel id="panel-profile" value="profile" described-by="tab-profile">
        <GCard class="flex-1 p-4">Profile settings.</GCard>
      </GTabPanel>
      <GTabPanel id="panel-security" value="security" described-by="tab-security">
        <GCard class="flex-1 p-4">Security settings.</GCard>
      </GTabPanel>
      <GTabPanel id="panel-notifications" value="notifications" described-by="tab-notifications">
        <GCard class="flex-1 p-4">Notification settings.</GCard>
      </GTabPanel>
    </GTabPanels>
  </GCard>
</template>
