<template>

  <div>
    <div class="table-com-record">
      <table class="table-com-record-table">
        <thead class="table-com-record-table-thead">
          <tr>
            <th v-for="(item, index) of  header  " :key="index" :style="{ width: item.width }">
              <span>{{ item.name }}</span>
            </th>
          </tr>
        </thead>
        <tbody class="table-com-record-table-tbody">
          <PageList v-if="isPage" ref="pageListRef" isInit :requestApi="getApi" :list="pageInfo.list"
            :total="pageInfo.total" :pages="pageInfo.pages" v-model:current="pageInfo.page">

            <tr class="table-com-tbody-item">
              <td v-for="(item, index) of header" :key="index" :style="{ width: header.width }">
                <span>{{ item[header.key] }}</span>
              </td>
            </tr>
          </PageList>

        </tbody>
      </table>
    </div>
  </div>
</template>



import { defineComponent, PropType, ref } from 'vue';
import PageList from '../PageList/PageList.vue';




export default defineComponent({
props: {
header: {
type: Array as PropType<Record<string, string | any>[]>,
      default: () => [],
    },
    pageInfo: {
      type: Object as PropType<Record<string, any>>,
      default: () => {},
    },
    getApi: {
      type: Function as PropType<() => any>,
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
    },
  },
  setup(props, ctx) {
    const pageListRef = ref<PageListRefType | null>(null);
    return () => (
      <div class="table-com-record">
        <table class="table-com-record-table">
          <thead class="table-com-record-table-thead">
            <tr>
              {props.header.map((item, index) => (
                <th style={{ width: item.width }}>
                  <span>{item.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody class="table-com-record-table-tbody">
            {props.isPage ? (
              <PageList
                ref={pageListRef}
                isInit
                requestApi={props.getApi}
                list={props.pageInfo.list}
                total={props.pageInfo.total}
                pages={props.pageInfo.pages}
                v-model:current={props.pageInfo.page}
                v-slots={{
                  default: (list: any[]) => (
                    <>
                      {list.map((item, index) => {
                        return props.customRenderItem ? (
                          props.customRenderItem(item)
                        ) : (
                          <tr class="table-com-tbody-item">
                            {props.header.map((header, index) => (
                              <td style={{ width: header.width }}>
                                {header.render ? (
                                  header.render(item)
                                ) : (
                                  <span key={index}>{item[header.key]}</span>
                                )}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </>
                  ),
                }}
              />
            ) : props.pageList.length ? (
              props.pageList.map((item, index) => {
                return props.customRenderItem ? (
                  props.customRenderItem(item)
                ) : (
                  <tr class="table-com-tbody-item">
                    {props.header.map((header, index) => (
                      <td style={{ width: header.width }}>
                        {header.render ? (
                          header.render(item)
                        ) : (
                          <span key={index}>{item[header.key]}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })
            ) : (
              <div>
                <Empty />
              </div>
            )}
          </tbody>
        </table>
      </div>
    );
  },
});
