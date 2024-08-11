<template>
  <div class="invite">
    <div class="invite-wrap">
      <div class="h-88 flex-center title">{{ $t('invite_title') }}</div>
      <!---->
      <div class="mt-124 mb-20 flex-center">
        <QrcodeVue :value="userInfo.inviteCode" :size="150" level="H" />
      </div>
      <div class="text-32 flex-center mt-24">
        <div>{{ userInfo.inviteCode }}</div>
        <!-- <img data-clipboard-text="TH8m2a5K" src="https://h5.Dipperger.com/assets/icon-cpy-9bf641d9.svg" alt=""
          class="copy-btn w-28 ml-10" /> -->
      </div>
      <section class="w-full px-32 mt-84" form-wrap="inviteForm">
        <div class="mb-20 text-28">{{ $t('invite_bind_code') }}</div>
        <div class="inp-container">
          <div class="inp-comp-wrap inv-inp" data-same="inviteForm">
            <div class="w-full relative">
              <input
                v-model="inviteCode"
                type="text"
                :placeholder="$t('invite_input_placehoder')"
                class="inp"
              />
            </div>
          </div>
          <!-- <svg
            xmlns="http://www.w3.org/2000/svg"
            xmlns:xlink="http://www.w3.org/1999/xlink"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            class="ml-50 w-32 h-32"
          >
            <path
              d="M5.75 0.5C6.16422 0.5 6.5 0.835781 6.5 1.25C6.5 1.66422 6.16422 2 5.75 2L3 2C2.44766 2 2 2.44766 2 3L2 5.74953C2 6.16375 1.66422 6.49969 1.25 6.49984C0.860313 6.5 0.539844 6.20281 0.503438 5.8225L0.5 5.75016L0.5 3C0.5 1.65563 1.56109 0.559062 2.89156 0.502344L3 0.5L5.75 0.5ZM11.75 7.25C12.1642 7.25 12.5 7.58578 12.5 8C12.5 8.41422 12.1642 8.75 11.75 8.75L4.25 8.75C3.83578 8.75 3.5 8.41422 3.5 8C3.5 7.58578 3.83578 7.25 4.25 7.25L11.75 7.25ZM13 0.5C14.3444 0.5 15.4409 1.56109 15.4977 2.89156L15.5 3L15.5 5.75C15.5 6.16422 15.1642 6.5 14.75 6.5C14.3358 6.5 14 6.16422 14 5.75L14 3C14 2.44766 13.5523 2 13 2L10.25 2C9.83578 2 9.5 1.66422 9.5 1.25C9.5 0.835781 9.83578 0.5 10.25 0.5L13 0.5ZM15.5 10.25L15.5 13C15.5 14.3444 14.4389 15.4409 13.1084 15.4977L13 15.5L10.25 15.5C9.83578 15.5 9.5 15.1642 9.5 14.75C9.5 14.3358 9.83578 14 10.25 14L13 14C13.5523 14 14 13.5523 14 13L14 10.25C14 9.83578 14.3358 9.5 14.75 9.5C15.1642 9.5 15.5 9.83578 15.5 10.25ZM1.25 9.5C1.66422 9.5 2 9.83578 2 10.25L2 13C2 13.5523 2.44766 14 3 14L5.75 14C6.16422 14 6.5 14.3358 6.5 14.75C6.5 15.1642 6.16422 15.5 5.75 15.5L3 15.5C1.65563 15.5 0.559062 14.4389 0.502344 13.1084L0.5 13L0.5 10.25C0.5 9.83578 0.835781 9.5 1.25 9.5Z"
              fill-rule="evenodd"
              fill="#242831"
            ></path>
          </svg> -->
        </div>
        <!-- <button class="btn w-full mt-121" style="position: relative;">Confirm
          <div class="bp-load-wrapper light" data-v-app="" style="border-radius: 50px; display: none;">
            <div class="bp-load-wrap light" style="--2218763b: 30px;">
              <div></div>
              <div></div>
            </div>
          </div>
        </button> -->
        <div class="btn">
          <q-btn
            label="Confirm"
            color="primary"
            :loading="store.loading"
            @click="() => bindUserCode(inviteCode)"
          />
        </div>
      </section>
      <div class="tips px-58 text-24 text-red mt-68">
        <li>
          {{
            $t('invite_tips1', {
              minutes: commonStroe.miningConfig?.speedTime ?? 0,
            })
          }}
        </li>
        <li>{{ $t('invite_tips2') }}</li>
        <li v-for="(item, index) of commonStroe.agentConfigList" :key="index">
          <span class="mr-10">V{{ index + 1 }}</span> {{ item.ratio }}%
        </li>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import QrcodeVue from 'qrcode.vue';
import { useUser, useCommon } from 'src/hook';

const { userInfo, store, bindUserCode } = useUser();
const { commonStroe, getAgentConfig, getMiningConfig } = useCommon();

const inviteCode = ref('');
getAgentConfig();
getMiningConfig();
</script>

<style lang="scss">
.invite {
  font-size: 14px;
  padding-bottom: 65px !important;

  .title {
    font-size: 18px;
    font-family: Inter V-Regular, Inter V;
    font-weight: 500;
  }

  .inp-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: solid 1px #6484f6;
    border-radius: 10px;
    padding-right: 16px;

    .inv-inp {
      flex: auto;

      .inp {
        width: 100%;
        height: 44px;
        border-radius: 50px;
        padding: 0 16px;
        background-color: #f5f7f7;
        border: none;
        font-size: 14px;
        box-sizing: border-box;
        background-color: transparent;
      }
    }

    .text-red {
      color: rgba(227, 60, 100, 1);
    }

    .relative {
      position: relative;
    }

    .absolute {
      position: absolute;
    }
  }

  .btn {
    margin-top: 30px;

    .q-btn {
      width: 100%;
      height: 50px;
      font-size: 16px;
      font-weight: 600;
    }
  }

  .tips {
    > li {
      margin-bottom: 5px;
    }
  }
}
</style>
