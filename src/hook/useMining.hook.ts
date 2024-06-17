import { reactive, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  GetMiningInfoRequest,
  RouterNameEnum,
  StartMiningRequest,
  StopMiningRequest,
} from 'src/common';
import { useNotify, useCustomRouter } from 'src/hook';
const miningStroe = reactive({
  loading: false,
  miningLoading: false,
  info: {} as any,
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

  return {
    miningStroe,
    isMining,
    getMiningInfoConfig,
    startMining,
    stopMining,
  };
}
