<template>
  <div class="register">
    <q-form ref="myForm" @submit="onSubmit" class="q-gutter-y-md column">
      <div class="register-item">
        <h2>用户名</h2>
        <q-input rounded outlined placeholder="请输入用户名" v-model="registerStore.form.userName" lazy-rules
          :rules="[(val) => (val && val.length > 0) || '请输入用户名']" />
      </div>

      <!-- <div class="register-item">
        <h2>手机号</h2>
        <q-input rounded outlined placeholder="请输入手机号" v-model="registerStore.form.mobile" :maxlength="11" lazy-rules
          :rules="[(val) => (val && val.length > 0) || '请输入手机号']">
          <template v-slot:prepend>
            <q-select class="area-code" behavior="menu" v-model="registerStore.form.areacode" :options="arealist"
              transition-show="scale" transition-hide="scale" style="width: 40px" />
          </template>
</q-input>
</div> -->

      <div class="register-item">
        <h2>邮箱</h2>
        <q-input rounded outlined placeholder="请输入邮箱账号" v-model="registerStore.form.email" :maxlength="11" lazy-rules
          :rules="[(val) => (val && val.length > 0) || '请输入邮箱账号']">
        </q-input>
      </div>

      <div class="register-item">
        <h2>验证码</h2>
        <q-input rounded outlined placeholder="验证码" v-model="registerStore.form.code" :maxlength="6" lazy-rules
          :rules="[(val) => (val && val.length > 0) || '请输入验证码']">
          <template v-slot:append>
            <!-- <div :class="{ send: true, disbale: !registerStore.codeCountEnd }" @click.stop="sendSmsCode">
              {{ registerStore.codeCountEnd ? '发送验证码' : countDown.current.value.seconds + ' s' }}
            </div> -->
            <img src="/api/v1/get" alt="">
          </template>
        </q-input>
      </div>

      <div class="register-item">
        <h2>密码</h2>
        <q-input rounded outlined type="password" placeholder="请输入密码" v-model="registerStore.form.password" lazy-rules
          :rules="[(val) => (val && val.length > 0) || '请输入密码']" />
      </div>

      <div class="register-item">
        <h2>确认密码</h2>
        <q-input rounded outlined type="password" placeholder="请再次输入密码" v-model="registerStore.form.password1"
          lazy-rules
          :rules="[(val) => (val && val.length > 0) || '请再次输入密码', (val) => val === registerStore.form.password || '两次密码不一致']" />
      </div>

      <q-btn label="注 册" type="submit" color="primary" :loading="registerStore.registerLoading" />
    </q-form>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { useRegister, useNotify } from 'src/hook';
export default defineComponent({
  emits: ['registerSuccess'],
  setup(_, { emit }) {
    const myForm = ref();
    const { registerStore, countDown, register, sendCode } = useRegister()
    const { errorNotify } = useNotify()
    const arealist = [
      '+84',
      '+1',
      '+86',
      '+12',
      '+91',
    ];
    const onSubmit = () => {
      myForm.value.validate().then(async (success: any) => {
        if (success) {
          await register()
          emit('registerSuccess')
        }
      });
    };

    const sendSmsCode = async () => {
      if (!registerStore.form.mobile) {
        errorNotify('请输入手机号码');
        return;
      }

      await sendCode(registerStore.form.mobile)
    }

    return {
      myForm,
      arealist,
      onSubmit,
      registerStore,
      sendSmsCode,
      countDown
    };
  },
});
</script>

<style lang="scss" scoped>
.register {
  .forget {
    width: 100%;
    text-align: center;
    margin-top: 40px;
    color: $tips;
  }

  &-sms {
    font-size: 18px;
    color: $title;
  }

  &-item {
    >h2 {
      font-family: inter-medium;
      margin-bottom: 8px;
      color: #333;
      font-weight: 600;
      font-size: 16px;
    }

    .area-code {
      :deep(.q-field__control) {
        padding: 0 !important;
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

    &.disbale {
      background: rgba(0, 0, 0, 0.24);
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

    .q-field__control:after {
      // display: none;
    }

    .q-field__marginal {
      height: 44px !important;
    }

    .q-field__native {
      font-family: inter-bold, inter-v;
      font-size: 18px;
      color: #1c2a51;
      padding-left: 10px !important;

      &>span {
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
      color: #1C2A51;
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
      border-radius: 8px;
      font-size: 18px;
    }
  }
}
</style>
