import { ListType, HotAnnouncementRequest } from 'src/common';
import { computed, reactive } from 'vue';

const infoMessageStroe = reactive({
  hotAnnounment: [] as any,
  loading: false,
});

/**
 * 信息公告
 */
export function useInfoMessage() {
  const hotText = computed(() =>
    infoMessageStroe.hotAnnounment
      .map((item: any, index: number) => `${index + 1}.${item.title}`)
      .join('  ')
  );
  // 热门
  const getHotInfoList = async () => {
    try {
      infoMessageStroe.loading = true;
      const { data } = await HotAnnouncementRequest<any, any>();
      infoMessageStroe.hotAnnounment = [...data.list];
    } catch {
    } finally {
      infoMessageStroe.loading = false;
    }
  };

  return {
    infoMessageStroe,
    hotText,
    getHotInfoList,
  };
}
