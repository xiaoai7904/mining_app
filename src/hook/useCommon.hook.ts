import { reactive } from 'vue';
import { ThreePartyConfigRequest } from 'src/common';

const commonStroe = reactive({
  commonLoading: false,
  threePartyConfigList: [] as any,
});

export function useCommon() {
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

  return { commonStroe, getThreePartyConfig };
}
