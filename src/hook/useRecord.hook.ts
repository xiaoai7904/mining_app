import { reactive, ref } from 'vue';
import { MyTeamRequest, UserIncomeRequest } from 'src/common';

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

  const agentStore = ref<any>({});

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
        teamStore.list = [data.data.data];
      }

      teamStore.total = 1;
      teamStore.isLoadEnd = teamStore.list.length >= 1;
      teamStore.pageSize = 1;
      teamStore.pages = 1;
    } finally {
      teamStore.loading = false;
    }
  };

  /**
   * 代理
   * @param params {}
   */
  const getAgentList = async (params = {}) => {
    try {
      const data = await UserIncomeRequest<any, any>();
      agentStore.value = data.data;
    } finally {
      teamStore.loading = false;
    }
  };

  return {
    teamStore,
    agentStore,
    getTeamList,
    getAgentList,
  };
}
