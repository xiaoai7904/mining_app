<template>
  <div class="about-us">
    <MainHeader title="About us" />
    <div class="about-us-content">
      <div class="about-us-wrap pt-34 px-32">
        <img src="~assets/logo.png" alt="" class="logo" />
        <div class="text-40 text-center mb-140 title">
          Dipper
          <p class="version">v{{ commonStroe.version || '1.0.0' }}</p>
        </div>

        <section class="about-us-content">
          <!-- <div class="flex-between">
            <div class="text-28">{{ $t('about_official_website') }}</div>
            <div class="flex-center">
              <div class="text-link text-24">www.Dipperger.com</div><img src="~assets/icons/arrow.svg" alt=""
                class="icon-arrow" />
            </div>
          </div> -->

          <div class="flex-between" @click="gotoLink('twitter')">
            <div class="text-28">Twitter</div>
            <div class="flex-center">
              <div class="text-link text-24">@Dipperger</div>
              <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
            </div>
          </div>

          <div
            class="flex items-center justify-between"
            @click="gotoLink('telegram')"
          >
            <div class="text-28">Telegram</div>
            <div class="flex-center">
              <div class="text-link text-24">@Dipperger</div>
              <img src="~assets/icons/arrow.svg" alt="" class="icon-arrow" />
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useCommon, useInAppBrowser } from 'src/hook';
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import { onBeforeMount } from 'vue';

const { commonStroe, getThreePartyConfig } = useCommon();
const { open } = useInAppBrowser();
const gotoLink = (code: string) => {
  if (commonStroe.threePartyConfigList.length) {
    const current = commonStroe.threePartyConfigList.find(
      (item: any) => item.code === code
    );
    if (current) {
      open(current.mark);
    }
  }
};

onBeforeMount(() => {
  // getThreePartyConfig();
});
</script>

<style scoped lang="scss">
.about-us {
  background-color: #fff;
  min-height: 100vh;

  &-content {
    // padding: 20px 20px 0 20px;

    > div {
      margin-bottom: 30px;
    }

    .logo {
      width: 80px;
      height: 80px;
      margin: 60px auto 30px auto;
    }
  }

  &-wrap {
    text-align: center;

    .text-40 {
      font-size: 20px;
    }

    .icon-arrow {
      width: 16px;
      transform: rotate(-90deg);
      margin-left: 14px;
    }

    .title {
      margin-bottom: 70px;
    }

    .text-link {
      color: #878b94;
    }
  }

  .version {
    text-align: center;
    font-size: 14px;
    color: #878b94;
    margin-top: 5px;
  }
}
</style>
