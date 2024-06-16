<template>

  <div>
    <div class="table-com-record">
      <table class="table-com-record-table">
        <thead class="table-com-record-table-thead">
          <tr>
            <th v-for="(item, index) of props.header" :key="index" :style="{ width: item.width }">
              <span>{{ item.name }}</span>
            </th>
          </tr>
        </thead>
        <tbody class="table-com-record-table-tbody">
          <PageList v-if="props.isPage" ref="pageListRef" isInit :requestApi="props.getApi" :list="props.pageInfo.list"
            :total="props.pageInfo.total" :pages="props.pageInfo.pages" v-model:current="page">
            <template v-slot="{ list }">
              <tr v-for="(listItem, listIndex) of list" :key="listIndex" class="table-com-tbody-item">
                <td v-for="(headerItem, headerIndex) of header" :key="headerIndex" :style="{ width: headerItem.width }">
                  <span>{{ listItem[headerItem.key] }}</span>
                </td>
              </tr>
            </template>
          </PageList>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, defineProps, PropType, watch } from 'vue';
import PageList from '../PageList/PageList.vue';

const pageListRef = ref<any>(null);

const props = defineProps({
  header: {
    type: Array as PropType<Record<string, string | any>[]>,
    default: () => [],
  },
  pageInfo: {
    type: Object as PropType<Record<string, any>>,
    default: () => ({})
  },
  getApi: {
    type: Function as PropType<() => any>
  },
  customRenderItem: {
    type: Function as PropType<any>,
  },
  isPage: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  pageList: {
    type: Array as PropType<any[]>,
    default: () => [],
  }
})

const emit = defineEmits(['change'])

const page = ref(props.pageInfo.page);

watch(() => page.value, (newValue) => {
  emit('change', newValue)
})

</script>

<style lang="scss" scoped>
.table-com-record {
  margin: 0 auto 100px;
  overflow-x: scroll;
  overflow-y: hidden;

  &-table {
    width: 100%;

    tr {
      display: inline-flex;
      font-size: 14px;
      width: 100%;

      td {
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }

    &-tbody {
      td {
        width: 80px;
        padding: 13px 0;
      }

      tr {
        border-bottom: 1px solid #ebedf0;
        color: #333;
      }
    }

    &-thead {
      font-weight: bold;
      color: #000;

      th {
        width: 80px;
        padding: 0 10px;
        font-size: 16px;
      }

      tr {
        font-weight: 500;
        padding: 8px 0;
      }
    }
  }
}
</style>