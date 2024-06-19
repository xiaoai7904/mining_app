import { reactive } from 'vue';
import { MyTeamRequest } from 'src/common';

export function useRecord() {
  const teamStore = reactive({
    loading: false,
    pageNum: 1,
    total: 10,
    pageSize: 1,
    pages: 0,
    list: [] as any[],
    isLoadEnd: false,
  });

  /**
   * 团队列表
   * @param params {}
   */
  const getTeamList = async (params = {}) => {
    try {
      teamStore.loading = true;
      const data = await MyTeamRequest<any, any>(
        Object.assign({
          pageNum: teamStore.pageNum,
          ...params,
        })
      );

      if (teamStore.pageNum === 1) {
        teamStore.list = [...data.records];
      } else {
        teamStore.list = [...teamStore.list, ...data.records];
      }

      teamStore.total = data.total;
      teamStore.isLoadEnd = teamStore.list.length >= data.total;
      teamStore.pageSize = data.pageSize;
      teamStore.pages = data.pages;
    } finally {
      teamStore.loading = false;
    }
  };

  return {
    teamStore,
    getTeamList,
  };
}
