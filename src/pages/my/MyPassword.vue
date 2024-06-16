<template>
  <div class="forget-password">
    <MainHeader :title="$t('user_change_password')" />
    <div class="forget-password-content">
      <div>
        <q-form ref="myForm" @submit="updateUserPassword" class="q-gutter-y-md column">
          <!-- <div class="forget-password-content-item">
            <h2>手机号</h2>
            <q-input placeholder="请输入手机号" v-model="store.restPessword.mobile" outlined :maxlength="11" lazy-rules
              :rules="[(val) => (val && val.length > 0) || '请输入手机号']">
              <template v-slot:prepend>
                <span class="inter-bold register-sms">+86</span>
                <span class="line"></span>
              </template>
</q-input>
</div>

<div class="forget-password-content-item">
  <h2>验证码</h2>
  <q-input placeholder="请输入验证码" v-model="store.restPessword.code" outlined :maxlength="6" lazy-rules
    :rules="[(val) => (val && val.length > 0) || '请输入验证码']">
    <template v-slot:append>
                <div :class="{ send: true, disbale: count }" @click.stop="sendSmsCode">
                  {{ count > 0 ? count + ' 秒' : '发送验证码' }}
                </div>
              </template>
  </q-input>
</div> -->

          <div class="forget-password-content-item">
            <h2>{{ $t("user_old_password") }}</h2>
            <q-input type="password" :placeholder="$t('user_old_password_tips')" v-model="store.password" outlined
              lazy-rules :rules="[(val) => (val && val.length > 0) || $t('user_old_password_tips')]" />
          </div>

          <div class="forget-password-content-item">
            <h2>{{ $t("user_new_password") }}</h2>
            <q-input type="password" :placeholder="$t('user_new_password_tips')" v-model="store.newPassword" outlined
              lazy-rules :rules="[(val) => (val && val.length > 0) || $t('user_new_password_tips')]" />
          </div>

          <q-btn :label="$t('submit')" type="submit" color="primary" />
        </q-form>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import MainHeader from 'src/layouts/Header/MainHeader.vue';
import { useUser } from 'src/hook'

const { store, updateUserPassword } = useUser();
</script>

<style lang="scss" scoped>
.forget-password {
  &-content {
    padding: 16px 16px 16px 16px;

    >div {
      width: 100%;
      border-radius: 12px;
      background-color: #fff;
      // box-shadow: 0px 0px 10px 0px rgba(109, 93, 244, 0.1);
      padding: 20px 16px;
      // margin-top: 20px;
    }

    &-item {
      >h2 {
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
            background-color: #EFEFEF;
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