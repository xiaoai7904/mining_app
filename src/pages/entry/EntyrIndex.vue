<template>
  <div class="entry">
    <div class="logoCon">
      <img
        src="https://h5.cuckooger.com/logo.png"
        alt=""
        class="w-162 mb-28 mx-auto logo"
      />
      <div class="title inter-bold">Cuckoo</div>
    </div>

    <div class="q-pa-md">
      <div class="q-gutter-y-md">
        <q-card>
          <q-tabs v-model="tab" align="justify" narrow-indicator>
            <q-tab
              class="login-tab"
              name="Login"
              :label="$t('login')"
              :ripple="false"
            />
            <q-tab
              class="register-tab"
              name="Register"
              :label="$t('register')"
              :ripple="false"
            />
          </q-tabs>

          <q-tab-panels v-model="tab" animated>
            <q-tab-panel name="Login">
              <LoginPage />
            </q-tab-panel>
            <q-tab-panel name="Register">
              <RegisterPage @register-success="registerSuccess" />
            </q-tab-panel>
          </q-tab-panels>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import LoginPage from './LoginPage.vue';
import RegisterPage from './RegisterPage.vue';
import { RouterNameEnum } from 'src/common';
export default defineComponent({
  components: {
    LoginPage,
    RegisterPage,
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const tab = ref(route.name as string);
    watch(
      () => tab.value,
      () => {
        router.push(`/${tab.value as string}`);
      }
    );

    const goHome = () => {
      router.push('/');
    };

    const registerSuccess = () => {
      tab.value = RouterNameEnum.LOGIN;
    };

    return {
      tab,
      goHome,
      registerSuccess,
    };
  },
});
</script>

<style lang="scss" scoped>
.entry {
  min-height: calc(100vh);
  background: #dcecfc;

  .logoCon {
    width: 100%;
    height: 178px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;

    .close {
      width: 24px;
      position: absolute;
      top: 20px;
      right: 20px;
    }

    .logo {
      width: 80px;
    }

    .title {
      margin-top: 15px;
      font-size: 18px;
      color: $title;
    }
  }

  ::v-deep(.q-pa-md) {
    margin-top: 30px;

    .q-tabs {
      background-color: #f2f7fa;
      height: 58px;
    }

    .q-card {
      box-shadow: none;
      border-radius: 12px;
      padding: 0 0 30px 0;
    }

    .q-tab {
      .q-tab__label {
        font-size: 16px !important;
        font-family: inter-regular;
        color: rgba(28, 42, 81, 0.5);
      }

      &[aria-selected='true'] {
        // background: #fff;

        .q-tab__label {
          font-size: 16px !important;
          font-family: inter-bold;
          color: $title;
        }
      }
    }

    .q-tab--active {
      .q-tab__indicator {
        background: linear-gradient(
          90deg,
          rgb(65, 167, 250) 0%,
          rgb(180, 145, 250) 100%
        );
        height: 4px;
        bottom: 8px;
      }
    }

    .login-tab.q-tab--active {
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: -40px;
        left: 0;
        right: -30px;
        transform-origin: bottom left;
        // bottom: 0;
        // z-index: -1;
        border-top-left-radius: 5px;
        border-top-right-radius: 5px;
        transform: perspective(2em) rotateX(10deg);
        height: 100px;
        background-color: #fff;
      }
    }

    .register-tab.q-tab--active {
      position: relative;

      &::before {
        content: '';
        position: absolute;
        top: -40px;
        left: -30px;
        right: 0;
        transform-origin: bottom right;
        // z-index: -1;
        border-top-left-radius: 5px;
        border-top-right-radius: 5px;
        transform: perspective(2em) rotateX(10deg);
        height: 100px;
        background-color: #fff;
      }
    }

    .q-tab-panels {
      margin-top: 20px;
    }
  }
}
</style>
<style lang="scss">
.q-menu {
  width: 311px !important;
  height: 200px !important;
  overflow: scroll;
}
</style>
