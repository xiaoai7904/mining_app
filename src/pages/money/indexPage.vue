<template>
  <div class="money">
    <div class="wallet-wrap px-32 pt-80">
      <!-- <div class="text-72">${{ totalAmount }}</div> -->
      <div class="mt-121 flex-around">
        <div class="flex-center flex-col" @click="dev">
          <img
            src="data:image/png;base64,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"
            alt=""
            class="w-52 mb-8"
          />
          <div class="text-32">{{ $t('pool_type_121') }}</div>
        </div>
        <div class="flex-center flex-col" @click="dev">
          <img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGgAAABoCAYAAAAdHLWhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAStSURBVHic7Z1bluogEEVPsu68mh6QYzAZgwOSHpn3BxQjRB4FFEntH7t9RM22igokMGEgbuqhzJ8KwM/mYYVPtPP3n73voif9+VSeTL0/QAhHxhX+nU/Bam7ZSmMlyEi5mn9Vh4+wAsBFT0uH9/bSXRADKSFWMIisboIcMarXZ4ika1Q1FzSQGB9ra1HNBA0uZkszUdUFHUyMSxNJVQXd1GPBqwA4KlVFVRF04KgJoS96+q2xYXJBRs6deruDQB5NM+XGTEo7qxwAuJp9QAZZBN3U447zpLRvkEUSiSCR44WkXSoWJHJ2KZZUJEjkxHHRU/Z+zi4SRE48Zl9lkSXIGasR4lC5kkpT3ILj9xRQktwmFR0HmVJy/fY84YlKPU6iKrMXSCSl8Bs7EEh5oLpAJKUQJYmsq0fSXTJRP2bSvjiRlERUe1RruGGBpLtYdlPdbgTd1GPJqd8lkpLY/SEHBTlRkHWQJZKiUXsH/v8SNnJPPci66Gm5qQeQnu6anz2zpXFX1hXvpyk/8UZQoA1pGUnkA18pdOhnDEZRKMWFfvGHl9SxE9i7zz8EReyUw0rq3EPvjSJfBG0v6wht7FCSmAyffESRT5CK3NhhJDGRA3ii6E1Qxk4YXhIjOZa3KNpGUM7R/7CSGMr54Cmo8IsPJ4mxnLc0R9lZOowkxnIsz0w2++4sYBhJozAD5CeBsJdkuqx06usa8kxzNoJUhTcQSQSQDthtEEllXIGXoJjegxxEUj4KqJfi3t5IJOUzNbzgKutE8szh86zxJIbl9++Mdh9IIimDmkWCD5GUhmotCBBJKfzMqFfB7SGSIukRQRaRFEFPQYBI+krLKi6ESArTpUjwIZICcBEEiCQvnAQBIumDueWbRSKSXmhuEWQRSQauggCRBIC3IEAkYcZrRnaunFnSH8ciwcdpJXFPcS5nlKQnALipx4Nwo7U5zcjsRU/TSBFkOVUkWUEkG2vIGSRp4CVoxKuxs6pPI0knvqyHpD9grCLBpegq8Mwd11qSBpyZRhiechSC7BL9zO/cpHCw02iOFkGk8ycwjqRnkzP77mRKlcktGEsCsJlMiXGaqz7zCKd0584SPEKKazItDKNIestkW0Hc0lzTOXs4SNp+33nzoPa9qBNdJlTqLOkjQHwpjkMUdZ3tikMkWbwzLjIuFkYgu3DwdQKHBCmcex2gUsgygLeKY9YWjQjZFAF7ZTaHtmhkSCQFBUkUkVAs6duBqkRROUWSdgWZKBJJ5WRLiprYXMpuMpKru9i+OIkiGpIjKXppADk2IiV6eZro3mxpj8hYY+UAGYtrSHtURHIblLX6iUjKIuuEy+zlaURSGrlrqZauAjnSKcO9KFqNuHQVyAnSHbRH36WiLZLuvJAstk5y0oj5IFKCvyCRA8gqkDVYqeQAFRYZzLwO5yhE9xDEUmUVSOB07RJZSttS7cTFE7VLpCltS7UIcjlo2tNI7FfLoYkg4FCSNBqIsTQTZBlYlEZDMZbmgizOwBV3WRodxFi6CbKYgUAFfqI0OoqxdBfk0jmqtLntLsWFlSAXJ7KAOsK0uV2B54gxO9gK8rGR5s73rbbPhb+XnbUMH/8BULc+0I4tMYQAAAAASUVORK5CYII="
            alt=""
            class="w-52 mb-8"
          />
          <div class="text-32">{{ $t('pool_type_122') }}</div>
        </div>
      </div>
      <section class="wallet-content">
        <!-- <div class="coin-info-wrap">
          <div class="flex-center"><img
              src="data:image/png;base64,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"
              alt="" class="w-64 mr-28">
            <div>
              <div class="font-bold">CK</div>
              <div class="text-gray mt-8">Dipper</div>
            </div>
          </div>
          <div class="text-right">
            <div>20000</div>
            <div class="text-gray mt-8">$ 52.2</div>
          </div>
        </div> -->
        <div
          v-for="(item, index) in store.userBalanceList"
          :key="index"
          :class="`coin-info-wrap ${
            index === store.userBalanceList.length - 1 ? '' : 'mb-70'
          }`"
        >
          <div class="flex-center">
            <div v-if="item.currency !== 'DD'" class="text-64 mr-28">
              <Icon
                :icon="`cryptocurrency-color:${item.currency.toLocaleLowerCase()}`"
              />
            </div>
            <img
              v-else
              src="data:image/vnd.microsoft.icon;base64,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"
              alt=""
              class="w-64 mr-28"
            />
            <div>
              <div class="font-bold">{{ item.currency }}</div>
              <div class="text-gray mt-8">
                {{ item.displayName || item.currency }}
              </div>
            </div>
          </div>
          <div class="text-right">
            <div>{{ item.balance }}</div>
            <!-- <div class="text-gray mt-8">$ {{ getUAmount(item) }}</div> -->
          </div>
        </div>
        <!-- <div class="coin-info-wrap mt-70">
          <div class="flex-center">
            <img
              src="data:image/png;base64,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"
              alt="" class="w-64 mr-28" />
            <div>
              <div class="font-bold">BNB</div>
              <div class="text-gray mt-8">Binance Coin</div>
            </div>
          </div>
          <div class="text-right">
            <div>0</div>
            <div class="text-gray mt-8">$ 0</div>
          </div>
        </div> -->
      </section>
      <div class="my-bottom-pop-wrap"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useUser, useCommon, useNotify } from 'src/hook';
import { Utils } from 'src/common';
import { onBeforeMount } from 'vue';
import { Icon } from '@iconify/vue';
import { computed } from 'vue';

const { t } = useI18n();

const { store, getUserBalance } = useUser();
const { commonStroe, rateMap } = useCommon();
const { showComfirmDialog } = useNotify();
const totalAmount = computed(() => {
  let total = 0;
  store.userBalanceList.forEach((item: any) => {
    total += Utils.mathTimes(item.balance || 0, rateMap.value[item.currency]);
  });

  return total;
});

const getUAmount = (data: any) => {
  return Utils.mathTimes(
    data.balance || 0,
    rateMap.value?.[data.currency] ?? 1
  );
};

const dev = () => {
  showComfirmDialog({
    title: t('INFO'),
    content: 'Under development...',
  });
};

onBeforeMount(() => {
  getUserBalance();
});
</script>

<style lang="scss">
.money {
  padding-bottom: 65px !important;

  .wallet-wrap {
    padding: 40px 16px 0 16px;
  }

  .wallet-content {
    background-color: #fff;
    border-radius: 24px;
    padding: 24px;
    margin-top: 62px;
    width: 100%;

    .coin-info-wrap {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
    }

    .text-gray {
      color: rgba(156, 163, 175, 1);
      margin-top: 4px;
    }
  }
}
</style>
