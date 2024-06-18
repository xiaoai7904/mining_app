import { reactive, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  GetMiningInfoRequest,
  RouterNameEnum,
  StartMiningRequest,
  StopMiningRequest,
  GetMiningListRequest,
} from 'src/common';
import { useNotify, useCustomRouter } from 'src/hook';
const miningStroe = reactive({
  loading: false,
  miningLoading: false,
  info: {} as any,
  miningDetails: {
    pageNum: 1,
    total: 10,
    pageSize: 1,
    pages: 0,
    list: [] as any[],
    isLoadEnd: false,
  },
});

export function useMining() {
  const { t } = useI18n();
  const { showComfirmDialog, showDownloadDialog } = useNotify();
  const router = useCustomRouter();
  const isMining = computed(() => miningStroe.info?.isMining === 0);

  const getMiningInfoConfig = async () => {
    try {
      miningStroe.loading = true;
      const { data } = await GetMiningInfoRequest<any, any>();
      miningStroe.info = data;
    } catch (error) {
    } finally {
      miningStroe.loading = false;
    }
  };

  const startMining = async () => {
    try {
      showComfirmDialog({
        title: t('INFO'),
        content: t('kyc_unverified_tips'),
        confirm() {
          router.push({ name: RouterNameEnum.KYC });
        },
      });

      miningStroe.miningLoading = true;
      await StartMiningRequest<any, any>();
      getMiningInfoConfig();
    } catch (error) {
    } finally {
      miningStroe.miningLoading = false;
    }
  };

  const stopMining = async () => {
    try {
      miningStroe.miningLoading = true;
      await StopMiningRequest<any, any>();
      getMiningInfoConfig();
    } catch (error) {
    } finally {
      miningStroe.miningLoading = false;
    }
  };

  const getMiningList = async (params = {}) => {
    try {
      miningStroe.loading = true;
      const data = await GetMiningListRequest<any, any>(
        Object.assign({
          pageNum: miningStroe.miningDetails.pageNum,
          ...params,
        })
      );

      if (miningStroe.miningDetails.pageNum === 1) {
        miningStroe.miningDetails.list = [...data.list];
      } else {
        miningStroe.miningDetails.list = [
          ...miningStroe.miningDetails.list,
          ...data.list,
        ];
      }

      miningStroe.miningDetails.total = data.total;
      miningStroe.miningDetails.isLoadEnd =
        miningStroe.miningDetails.list.length >= data.total;
      miningStroe.miningDetails.pageSize = data.pageSize;
      miningStroe.miningDetails.pages = data.pages;
    } finally {
      miningStroe.loading = false;
    }
  };

  return {
    miningStroe,
    isMining,
    getMiningInfoConfig,
    startMining,
    stopMining,
    getMiningList,
  };
}
