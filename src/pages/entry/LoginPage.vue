<template>
  <div class="login">
    <q-form ref="myForm" @submit="onSubmit" class="q-gutter-y-md column">
      <!-- <q-input placeholder="请输入手机号" v-model="loginStore.form.phone" :maxlength="11" lazy-rules
        :rules="[(val) => (val && val.length > 0) || '请输入手机号']">
        <template v-slot:prepend>
          <span class="inter-bold login-sms">+86</span>
        </template>
</q-input> -->
      <div class="login-item">
        <h2>{{ $t('regiter_email') }}</h2>
        <q-input
          rounded
          outlined
          :placeholder="$t('register_email_tips')"
          v-model="loginStore.form.userName"
          lazy-rules
          :rules="[
            (val) => (val && val.length > 0) || $t('register_email_tips'),
          ]"
        />
      </div>

      <div class="login-item">
        <h2>{{ $t('regiter_password') }}</h2>
        <q-input
          rounded
          outlined
          type="password"
          :placeholder="$t('regiter_password_tips')"
          v-model="loginStore.form.password"
          lazy-rules
          :rules="[
            (val) => (val && val.length > 0) || $t('regiter_password_tips'),
          ]"
        />
        <div class="forget inter-regular">{{ $t('forget_password') }}?</div>
      </div>
      <q-btn
        :label="$t('login')"
        type="submit"
        color="primary"
        :loading="loginStore.loading"
      />
    </q-form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useLogin, useCustomRouter } from 'src/hook';
import { RouterNameEnum } from 'src/common';
export default defineComponent({
  setup() {
    const myForm = ref();
    const router = useCustomRouter();
    const { loginStore, login } = useLogin();
    // const arealist = [
    //   '+91',
    //   '+86',
    //   '+12',
    //   '+91',
    //   '+86',
    //   '+12',
    //   '+91',
    //   '+86',
    //   '+12',
    // ];
    const onSubmit = () => {
      myForm.value.validate().then((success: any) => {
        if (success) {
          login();
        }
      });
    };
    const forgetPassword = () =>
      router.push({ name: RouterNameEnum.FORGETPASSWORD });
    return {
      myForm,
      onSubmit,
      loginStore,
      forgetPassword,
    };
  },
});
</script>

<style lang="scss" scoped>
.login {
  .forget {
    width: 100%;
    text-align: right;
    margin-bottom: 16px;
    color: $primary;
    font-size: 14px;
  }

  &-sms {
    font-size: 18px;
    color: $title;
  }

  &-item {
    > h2 {
      font-family: inter-medium;
      margin-bottom: 8px;
      color: #333;
      font-weight: 600;
      font-size: 16px;
    }
  }

  ::v-deep(.q-form) {
    .q-field {
      margin-top: 0;
    }

    .q-field__control,
    .q-field--auto-height .q-field__native {
      height: 44px;
      min-height: 44px !important;
      background: #f5f7f7;
    }

    .q-field--outlined .q-field__control:before {
      border: none;
    }

    .q-field__marginal {
      height: 44px !important;
    }

    .q-field__native {
      font-family: inter-bold, inter-v;
      font-size: 18px;
      color: #1c2a51;
      padding: 0 0 0 10px;

      & > span {
        width: 44px;
        font-size: 18px;
        font-family: inter-bold;
        color: $title;
        padding-right: 10px;
        border-right: 1px solid rgba(0, 0, 0, 0.24);
      }
    }

    .q-field__native::placeholder {
      font-size: 16px;
      color: #1c2a51;
      font-family: Inter V-Regular, Inter V;
    }

    .q-select--without-input {
      .q-field__control:before {
        border: none;
      }

      .q-field__marginal {
        display: none;
      }
    }

    .q-btn {
      width: 315px;
      height: 48px;
      // background: $primary !important;
      border-radius: 8px;
      font-size: 18px;
    }
  }
}
</style>
