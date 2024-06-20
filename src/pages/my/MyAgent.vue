<template>
  <div class="agent">
    <MainHeader :title="$t('user_agent')" />
    <div class="agent-content">
      <div>
        <span></span>
        <span></span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useRecord } from 'src/hook';
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import { onBeforeMount } from 'vue';
import { computed } from 'vue';

const { t } = useI18n();
const { agentStore, getAgentList } = useRecord();

onBeforeMount(() => {
  getAgentList();
});
</script>

<style scoped lang="scss">
.agent {
  background-color: #fff;
  min-height: 100vh;

  &-content {
    padding: 20px 0 0 0;
  }
}
</style>
