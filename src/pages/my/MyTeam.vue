<template>
  <div class="team">
    <MainHeader title="My team" />
    <div class="team-content">
      <TableView :header="tableHeader" :pageInfo="store.pageInfo" :getApi="() => { }"></TableView>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import TableView from 'src/components/Table/Table.vue';

const store = reactive({
  pageInfo: {
    list: [{ username: 1, up: '111', xj_count: '1111' }, { username: 1, up: '111', xj_count: '1111' }] as any[],
    page: 1,
    limit: 20,
    pages: 1,
    total: 2,
  },
});
const tableHeader = [
  {
    name: 'level',
    key: 'username',
    width: '33.33%'
  },
  {
    name: 'Subset',
    key: 'up',
    width: '33.33%'
  },
  {
    name: 'KYC',
    key: 'xj_count',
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