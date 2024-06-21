<template>
  <div class="footer">
    <q-tabs
      v-model="routerActive"
      active-class="routerActive"
      indicator-color="transparent"
    >
      <q-tab
        v-for="(item, key) in footer"
        :key="key"
        :name="item.path"
        :icon="routerActive === item.path ? item.activeIcon : item.icon"
        :label="item.name"
        @click="handleClick(item)"
      >
      </q-tab>
    </q-tabs>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { XA_SSE_UPDATE } from 'src/common';
import { useRoute, useRouter } from 'vue-router';
import { useGlobalStore } from 'src/stores/global-store';

interface Ifooter {
  name: string;
  icon: any;
  path: string;
}
const globalStore = useGlobalStore();
const router = useRouter();
const route = useRoute();
const routerActive = ref<string>(route.path as string);

const footer = ref([
  {
    name: '',
    icon: `img:${require('./assets/home.svg')}`,
    activeIcon: `img:${require('./assets/homeActive.svg')}`,
    path: '/',
  },
  {
    name: '',
    icon: `img:${require('./assets/money.svg')}`,
    activeIcon: `img:${require('./assets/moneyActive.svg')}`,
    path: '/money',
  },
  {
    name: '',
    icon: `img:${require('./assets/share.svg')}`,
    activeIcon: `img:${require('./assets/shareActive.svg')}`,
    path: '/share',
  },
  {
    name: '',
    icon: `img:${require('./assets/my.svg')}`,
    activeIcon: `img:${require('./assets/myActive.svg')}`,
    path: '/my',
  },
]);

const handleClick = (item: Ifooter) => {
  router.push(item.path);
};

onMounted(() => {
  window.xaCustomEvent.on(XA_SSE_UPDATE, (value: boolean) => {
    console.log('XA_SSE_UPDATE Eevnt', value);
    globalStore.update(value);
  });
});
</script>
<style scoped lang="scss">
.footer {
  width: 100%;
  height: 55px;
  line-height: 55px;
  max-width: 329px;
  border-radius: 24px;
  display: flex;
  justify-content: space-between;
  position: fixed;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: #fff;
  padding: 0 30px;
  // margin: 30px auto 0 auto;
  z-index: 1000;

  .q-tabs {
    width: 100%;

    .q-tab {
      font-size: 12px;
      color: rgba(0, 0, 0, 0.4);
      font-family: inter-medium;
      padding: 0;
    }

    .routerActive {
      :deep(.q-tab__label) {
        color: $primary;
      }

      :deep(.q-tab__icon) {
        padding: 8px;
        border-radius: 8px;
        background: rgb(245, 249, 254);
      }
    }

    :deep(.q-tabs__content) {
      justify-content: space-between;
    }

    :deep(.q-tab__icon) {
      width: 21px;
      height: 21px;
    }

    :deep(.q-tab__label) {
      font-size: 14px;
    }

    :deep(.q-ripple) {
      display: none;
    }

    :deep(.q-focus-helper) {
      display: none;
    }
  }
}
</style>
