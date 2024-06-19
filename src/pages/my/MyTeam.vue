<template>
  <div class="team">
    <MainHeader :title="$t('user_team')" />
    <div class="team-content">
      <TableView :header="tableHeader" :pageInfo="teamStore" :getApi="getTeamList"></TableView>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { useRecord } from 'src/hook'
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import TableView from 'src/components/Table/Table.vue';

const { t } = useI18n()
const { teamStore, getTeamList } = useRecord()

const tableHeader = [
  {
    name: t('user_team_level'),
    key: 'level',
    width: '33.33%'
  },
  {
    name: t('user_team_subNum'),
    key: 'subNum',
    width: '33.33%'
  },
  {
    name: t('user_team_kycNum'),
    key: 'kycNum',
    width: '33.33%'
  }
];
</script>

<style scoped lang="scss">
.team {
  background-color: #fff;
  min-height: 100vh;

  &-content {
    padding: 20px 0 0 0;
  }
}
</style>