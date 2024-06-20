<template>
  <div class="agent">
    <MainHeader :title="$t('user_agent')" />
    <div class="agent-content">
      <div class="flex-between">
        <span>{{ $t('agent_send') }}</span>
        <span>{{ agentStore.send }}</span>
      </div>
      <div class="flex-between">
        <span>{{ $t('agent_mining') }}</span>
        <span>{{ agentStore.mining }}</span>
      </div>
      <div class="flex-between">
        <span>{{ $t('user_team_subNum') }}</span>
        <span>{{ agentStore.subNum }}</span>
      </div>
      <div class="flex-between">
        <span>{{ $t('agent_rebate') }}</span>
        <span>{{ agentStore.tebate }}</span>
      </div>
      <div class="flex-between">
        <span>{{ $t('agent_gift') }}</span>
        <span>{{ agentStore.gift }}</span>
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
    padding: 20px 10px 0 10px;

    >div {
      border-bottom: 1px solid #ebedf0;
      padding: 15px 10px;
      font-size: 14px;
      color: #333;

      >span {
        &:last-child {
          font-weight: 500;
        }
      }
    }
  }
}
</style>
