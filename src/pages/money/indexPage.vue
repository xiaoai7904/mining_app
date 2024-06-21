<template>
  <div class="money">
    <div class="wallet-wrap px-32 pt-80">
      <div class="text-72">${{ totalAmount }}</div>
      <div class="mt-121 flex-around">
        <div class="flex-center flex-col" @click="dev">
          <img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGgAAABoCAYAAAAdHLWhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWiSURBVHic7Z3Ncds8FEWvPO7CRXxZaWu4hFQQN+CFK0hUQRb+CrArcAmBt1opRagOZUFAhMA/EHwA3iNxZjKyHUrk8PA+APwRdhDCm7oo86N9fXT+W2EYbV6/7O8veqf7F+XHrvQGDGGEKDQiVKLVHMwrW2msBBkpP5FOyBQHAHjRu1+F1t+huCAGUoY4gEGyigliLManaKqyCxIkpo9DblHZBAkX45NNVHJBKxPjkkVSUkFv6vILjZw1k1RUEkErTs0Q+kXvnlJ8MLmgjaRmCPI0kQrauBwLqSQyQW/q8gfbKWlTkEkiEVTl9ELSLi0StMHOwFw0mjTp2A+IFmTk/Il9/8Z4ipV0t2ClW+8MzCF6X0UlqLY5UUS1SbMTZLrSau77KlDmwJ7FLEF1nLMYZfZhMMElrsohJXicNEfQJXpzKn0E9eyCSlxM7axMElSNJgXVTkEygtqjyRJXS1tyRkvdaILm9jgqUYyWukFBtdeWDeXcNdthLEFVTj4G93WvoFrasjOYovuBN2w+PQ/fmn8AsP/RvJ5PwOdrslX+RHuj/5VOL26rbU+fkD4SS+r06IYStHqskIf/WjFz3nc+JdmsTopuErTmi3CxQvr4fE0mCPBS5CdIJVttZiiFuJxPSeUAXop8QWLbnv1z80otxOf4ke6zDcr95SpIWtc6lxCXDOkB0DQ1tsyJ6SSUEOKTIT2Wa5m79/7IBitkrMubmxzpMSj7wz1w8wR1MTgKccmYHgBtmbMJUnlXz1+Iz/E9+yoVAJ2lDQodpXMld3oMj0DbBpG3P9ISMkaB9ACmqpEnaP+8DimWjB2DDm/qou4oOwgP39YlByhW3q7cYUWnd6jJNTAdQS25eb5DqQFkKkqnB2gS9Di5VCDH9+JHHBkM0gMAj6QJAppT8SWPPKp1c0gP0PTiFPWH2iTtf+Qre8ePtju89Hwdk/QASHiy9HwCPk9tzy6VqOPH7Q7dPy9fF5f0AFDJzySkFOWmBqAZg3FKD5DxcgOlKF8MQDcGY5QeAAWuB1lRMUd7nxigkfP9N822cUoPsOwh4kUc34H/n8J2yPmUXg7ALz0Agyuqn6/jZW9IjIXq1BLH9ACNII3Cp3v89gkAzn+nzyJ//03X6eCYHoBBglysqBAo5XBNDwBdrA1aAsVYx4VreoCmk/A1uRQjUlxvYpoeAPgSlaAUcjinB2gSpEtvRAipLgYWupwdipw2KIkc5ul50Tt9V/qr70M5/6X/TObpAdCeSdAlN6IEjDsGlgPQCmLfk6M+2rmXN4uoBFHtVMYDUxcNGEFS2iEqJKTHOnF7cbrIlsyAoswJSY+dGexG0KFnQXYsPfolpMflKmgLZU5Iem4mk/IHqjrrlkSwpMwJSc9NJfMFiShzMSmQkh54IbkRZMrczQIciTmrICU9flPTdy6OfYrmljlB6enQESQmRTN2uJD09M40OXQ2m32KQsucoPT07vNeQRJSFLrTJacHGL8vjnWKQu+nk5weYESQhBRNpUNIeka/hX7qiqroFElIz9QUAaOCTIrYShoTICU9UwtM3pNgDGuCjUnCkAgBl7N1yAQboTeNsE1R33OxCb9TlIzQyZ5WMz2NvdNUQruDFNPTAPwlCWHWHKuz57Cr89ctYvYEuHWSwXxETTK4ZB7VKimc6FmJl9z6y7Znx5DofRUtyAxin8B4jMQAjQWzEAN1svWUkEy2TvJ0g9mQWvJaSOQAhI/hm+5jldR0pUnkAEQlzmXjg9nZ45wpyAVZNtYuafTckUNBMkHAZtJEnhqXpIIsKxWlkSg1LlkEAauSpJFBjCWbIItgURoZxViyC7I48xVxl6VRQIylmCCL+WJ1BX6iNAqKsRQX5MIgVRoMpLiwEuTiJAtIJ0yjecJdc5LiwlZQH540+4Xsqm9Zg3Z+/nL/xlWIzz9at09erq5WfwAAAABJRU5ErkJggg=="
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
              <div class="text-gray mt-8">Cuckoo</div>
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
            <div v-if="item.currency !== 'CK'" class="text-64 mr-28">
              <Icon
                :icon="`cryptocurrency-color:${item.currency.toLocaleLowerCase()}`"
              />
            </div>
            <img
              v-else
              src="data:image/png;base64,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"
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
            <div class="text-gray mt-8">$ {{ getUAmount(item) }}</div>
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
  commonStroe.currencyRateList.forEach((item: any) => {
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
