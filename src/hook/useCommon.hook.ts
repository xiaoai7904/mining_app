import { reactive, computed } from 'vue';
import {
  ThreePartyConfigRequest,
  GetCurrencyRateRequest,
  AgentConfigRequest,
  GetMiningConfigRequest,
} from 'src/common';

const commonStroe = reactive({
  commonLoading: false,
  threePartyConfigList: [] as any,
  currencyRateList: [] as any,
  agentConfigList: [] as any,
  miningConfig: {} as any,
  version: '',
});

export function useCommon() {
  const rateMap = computed(() => {
    const rate: any = {};
    commonStroe.currencyRateList.forEach((item: any) => {
      rate[item.currency] = item.rate;
    });

    return rate;
  });

  const getThreePartyConfig = async () => {
    try {
      if (commonStroe.threePartyConfigList.length) return;
      commonStroe.commonLoading = true;
      const { data } = await ThreePartyConfigRequest<any, any>();
      commonStroe.threePartyConfigList = data.list;
    } catch (error) {
    } finally {
      commonStroe.commonLoading = false;
    }
  };

  const getCurrencyRate = async () => {
    try {
      if (commonStroe.currencyRateList.length) return;
      commonStroe.commonLoading = true;
      const { data } = await GetCurrencyRateRequest<any, any>();
      commonStroe.currencyRateList = data.list;
    } catch (error) {
    } finally {
      commonStroe.commonLoading = false;
    }
  };

  const getAgentConfig = async () => {
    try {
      if (commonStroe.agentConfigList.length) return;
      commonStroe.commonLoading = true;
      const { data } = await AgentConfigRequest<any, any>();
      commonStroe.agentConfigList = data.list;
    } catch (error) {
    } finally {
      commonStroe.commonLoading = false;
    }
  };

  const getMiningConfig = async () => {
    try {
      commonStroe.commonLoading = true;
      const { data } = await GetMiningConfigRequest<any, any>();
      commonStroe.miningConfig = { ...data.data };
    } catch (error) {
    } finally {
      commonStroe.commonLoading = false;
    }
  };

  return {
    commonStroe,
    rateMap,
    getThreePartyConfig,
    getCurrencyRate,
    getAgentConfig,
    getMiningConfig,
  };
}
