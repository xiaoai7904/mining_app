<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="forget-password">
    <MainHeader :title="$t('forget_password')" />
    <div class="forget-password-content">
      <div>
        <q-form ref="myForm" @submit="onSubmit" class="q-gutter-y-md column">
          <div class="forget-password-content-item">
            <h2>{{ $t('regiter_email') }}</h2>
            <q-input
              rounded
              outlined
              :placeholder="$t('register_email_tips')"
              v-model="store.restPessword.email"
              :maxlength="11"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('register_email_tips'),
              ]"
            >
            </q-input>
          </div>

          <!-- <div class="forget-password-content-item">
                        <h2>手机号</h2>
                        <q-input placeholder="请输入手机号" v-model="store.restPessword.mobile" outlined :maxlength="11"
                            lazy-rules :rules="[(val) => (val && val.length > 0) || '请输入手机号']">
                            <template v-slot:prepend>
                                <q-select class="area-code" behavior="menu" v-model="store.restPessword.areacode"
                                    :options="arealist" transition-show="scale" transition-hide="scale"
                                    style="width: 40px" />
                            </template>
</q-input>
</div> -->

          <!-- <div class="forget-password-content-item">
            <h2>{{ $t('regiter_code') }}</h2>
            <q-input
              :placeholder="$t('regiter_code_tips')"
              v-model="store.restPessword.code"
              outlined
              :maxlength="6"
              lazy-rules
              :rules="[(val) => (val && val.length > 0) || '请输入验证码']"
            >
              <template v-slot:append>
                <div
                  :class="{ send: true, disbale: count }"
                  @click.stop="sendSmsCode"
                >
                  {{ count > 0 ? count + ' 秒' : '发送验证码' }}
                </div>
              </template>
            </q-input>
          </div> -->

          <!-- <div class="forget-password-content-item">
            <h2>{{ $t('regiter_code') }}</h2>
            <q-input
              rounded
              outlined
              :placeholder="$t('regiter_code_tips')"
              v-model="store.restPessword.code"
              :maxlength="6"
              lazy-rules
              :rules="[
                (val) => (val && val.length > 0) || $t('regiter_code_tips'),
              ]"
            >
              <template v-slot:append>
                <img
                  class="code"
                  :src="registerStore.codeSrc"
                  alt=""
                  @click="getCode"
                />
              </template>
            </q-input>
          </div> -->

          <div class="forget-password-content-item">
            <h2>新密码</h2>
            <q-input
              type="password"
              placeholder="请输入新密码"
              v-model="store.restPessword.password"
              outlined
              lazy-rules
              :rules="[(val) => (val && val.length > 0) || '请输入新密码']"
            />
          </div>

          <q-btn label="提 交" type="submit" color="primary" />
        </q-form>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import { useRegister, useCountDown, useNotify, useUser } from 'src/hook';

export default defineComponent({
  components: { MainHeader },
  setup() {
    const arealist = ['+84', '+1', '+86', '+12', '+91'];

    const { count, start } = useCountDown();
    const { errorNotify } = useNotify();
    const { store, reseteUserPassword } = useUser();
    const { sendCode } = useRegister();
    const onSubmit = async () => {
      await reseteUserPassword();
    };

    // const sendSmsCode = async () => {
    //   if (!store.restPessword.mobile) {
    //     errorNotify('请输入手机号');
    //     return;
    //   }

    //   await sendCode(store.restPessword.mobile);
    //   start(60);
    // };

    return { arealist, store, count, start, onSubmit };
  },
});
</script>

<style lang="scss" scoped>
.forget-password {
  &-content {
    padding: 16px 16px 16px 16px;

    > div {
      width: 100%;
      border-radius: 12px;
      background-color: #fff;
      // box-shadow: 0px 0px 10px 0px rgba(109, 93, 244, 0.1);
      padding: 20px 16px;
      // margin-top: 20px;
    }

    &-item {
      > h2 {
        font-family: inter-medium;
        font-size: 16px;
        color: $title;
        margin-bottom: 8px;
        font-weight: 600;
      }

      :deep(.q-field__control) {
        height: 44px;
        font-size: 16px;
        border-radius: 30px;
        background: #f5f7f7;

        &::before {
          border: none;
        }

        .q-field__marginal {
          height: 44px;

          .register-sms {
            font-size: 18px;
          }

          .line {
            display: inline-block;
            width: 1px;
            height: 60%;
            border-radius: 5px;
            background-color: #efefef;
            margin-left: 12px;
          }
        }
      }

      .send {
        width: 80px;
        height: 32px;
        text-align: center;
        line-height: 32px;
        background-color: $primary;
        color: #fff;
        font-family: inter-medium;
        font-size: 13px;
        border-radius: 20px;
      }
    }

    :deep(.q-btn) {
      height: 48px;
      border-radius: 8px;
      font-family: inter-bold;
      font-size: 16px;
    }
  }
}
</style>
