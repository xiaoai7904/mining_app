import { showLoadingToast, showSuccessToast } from 'vant';
import type { MyFocusItemType } from 'src/common';
import { reactive } from 'vue';
import { useNotify } from 'src/hook';

export function useRecord() {
  const { showComfirmDialog } = useNotify();
  const privateRecordStore = reactive({
    loading: false,
    followOrder: {
      pageNum: 1,
      total: 10,
      pageSize: 1,
      pages: 0,
      list: [] as any[],
      isLoadEnd: false,
      beginTime: '',
      endTime: '',
      details: {} as any,
    },
  });

  // /**
  //  * 跟单列表
  //  * @param params {}
  //  */
  // const getFollowOrderList = async (params = {}) => {
  //   try {
  //     privateRecordStore.loading = true;
  //     const data = await FollowOrderListRequest<any, any>(
  //       Object.assign(
  //         {
  //           pageNum: privateRecordStore.followOrder.pageNum,
  //           ...params,
  //         },
  //         privateRecordStore.followOrder.beginTime
  //           ? {
  //               beginTime: privateRecordStore.followOrder.beginTime,
  //               endTime: privateRecordStore.followOrder.endTime,
  //             }
  //           : {}
  //       )
  //     );

  //     if (privateRecordStore.followOrder.pageNum === 1) {
  //       privateRecordStore.followOrder.list = [...data.records];
  //     } else {
  //       privateRecordStore.followOrder.list = [
  //         ...privateRecordStore.followOrder.list,
  //         ...data.records,
  //       ];
  //     }

  //     privateRecordStore.followOrder.total = data.total;
  //     privateRecordStore.followOrder.isLoadEnd =
  //       privateRecordStore.followOrder.list.length >= data.total;
  //     privateRecordStore.followOrder.pageSize = data.pageSize;
  //     privateRecordStore.followOrder.pages = data.pages;
  //   } finally {
  //     privateRecordStore.loading = false;
  //   }
  // };

  return {
    privateRecordStore,
  };
}
