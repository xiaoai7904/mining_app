<template>
  <div class="pool">
    <MainHeader :title="$t('pool_details_title')">
      <!-- <img
        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAOKSURBVHic7VvBleMgDJVmp4tcpgdxH9LJdhKnlKkkzB2/tyXsKW2wF3uW2AILDNjxyz8lxjbSRwIhYYAXXtgESimtlNJby4G1O1BKaefcxbukZ0IgXq21XW1ZOFQhwFNaiwVBPFtrTQ15Yngv+TKlVOecuzjnkp8dCDMl5ZGgCAHjiDvndIn3tcQqAp5Z8RFvuQ8O5n4DuZ8bRLwi4hk2MPUQsixg9HXBrWaY4Y1/kYgkzzZBMgFEdFsy+a1m9BwkEUBESyZv+r4/r5KoMcRzgFKqg7DyBhHPz6Y8gNACFnz+6Ubdx6IFxJRHxOszKw+wQMCS8lvF7yURJcA598ldP4ryABECYpPeUZQHiBAQM/164rQHS8Aw+jMcyfRHsASERv9oygMwBMRGv7o0G0AcCR5x9AEYAjjzP+roA0wIaJGlHfr4YJq4a9UxtQDN3VTK/L0kygfT/EFELjQH1cIDAVzkV8r8pUkU59ylJQkiC1iLhAwSALQlQbIKmLWdpCjvP9NiTspOikqxMJJ/AOAr0q4LyaCJ6MbJ8u7flFPQyEXf935V6jcRzToP7UZT4Lufc04T0aefw1i0gLXJzYS4YlU/Cf0/FGWruwAwigVWm2/mWV1BngdIUmI1hJi9s0YEKpH9Zw6w1hoiWtMfC0T85uoIROQQ8TpYw6y9Jny33sQFRiyV0AtEoMF3j5gSYHJeEoO11uSYcqsN2KIFlFiKrLVdikKVM0/G/yNxAV2iVykJJZUPTKwPq83bpJEVsNRKYK3t+r7HoUzu9/VTOi+58ww0Gf/P7IwQF5HBE5a/QhuwSQTKuoBhrukyYrWDNK6YERBxg66IZA2QIit7TC7gBjPz2StS5GdXgZAVDAckdo3UtH5wREOnQfZ8/GXY0rODFLLeYBwQYizUwR4Qki0WfwQJGEbZcG17dIWITCYWW0QjwQhzek+rQqyUH8gz/OBXrPF+v/89nU4YeLk+nU54v9+NRMhaWHuKRbSs7fWQVOzYnnRPIV7Xl84ItlwdYrP9IIt4Q5UU2AhIqH6AovRhzeTITlLlqUGEsLqU7I5Zoa201DWuIrlkpHx5kkt6dmyfWu+b7v8B/icnJ/kGnZooXWNxqzY3AwnNs7oe2OP4KSiyu0u1hgJYrfiIotvbFkSUnmBrfTbXAeSVxQMoNuJTNPlwEtImNjP+qKW0j80yPNNM815zDC8cHf8AqXYDhKJJawYAAAAASUVORK5CYII="
        alt=""
        class="w-32"
      /> -->
    </MainHeader>

    <div class="pool-content">
      <PageList ref="pageListRef" isInit :requestApi="getMiningList" :list="miningStroe.miningDetails.list"
        :total="miningStroe.miningDetails.total" :pages="miningStroe.miningDetails.pages"
        v-model:current="miningStroe.miningDetails.pageNum">
        <template v-slot="{ list }">
          <div v-for="(item, index) in list" :key="index" class="pool-item flex-between">
            <div>
              <p class="title">{{ typeMap[item.type] }}</p>
              <span class="time">{{ item.createdAt }}</span>
            </div>
            <span class="amount">{{ item.amount }} {{ item.currency }}</span>
          </div>
        </template>
      </PageList>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n'
import { useMining } from 'src/hook';
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import PageList from 'src/components/PageList/PageList.vue';

const { t } = useI18n();
const pageListRef = ref<any>(null);

const { miningStroe, getMiningList } = useMining();


const typeMap: any = {
  120: t('pool_type_120'),
  121: t('pool_type_121'),
  122: t('pool_type_122'),
  124: t('pool_type_124'),
  125: t('pool_type_125')
}

</script>

<style lang="scss" scoped>
.pool {
  background-color: #fff;

  &-content {
    min-height: 100vh;
    padding: 16px 15px 0 15px;
  }

  &-item {
    padding: 14px 0;
    border-bottom: 1px solid #ebedf0;

    .title {
      font-size: 16px;
      color: #333;
    }

    .time {
      font-size: 12px;
    }

    .amount {
      font-size: 12px;
      color: $primary;
    }
  }
}
</style>
