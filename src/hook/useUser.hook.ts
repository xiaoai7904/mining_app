import { reactive, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  XA_TOKEN,
  RestPasswordRequest,
  UpdatePasswordRequest,
  AddIdentityRequest,
  GetBalanceRequest,
  getUserInfoRequest,
  UpdateUserRequest,
} from 'src/common';
import { useLocalStorage, useCustomRouter } from 'src/hook';
import { showToast } from 'vant';

const userStore = reactive({
  userInfo: {} as any,
});

/**
 * 用户相关
 */
export function useUser() {
  const { t } = useI18n();
  const router = useCustomRouter();
  const { localStore } = useLocalStorage();
  const isLogin = computed(() => !!localStore.get(XA_TOKEN));
  const userInfo = computed(() => userStore.userInfo);
  const store = reactive({
    loading: false,
    password: '',
    newPassword: '',

    userTodayIncome: {},

    safetyPwd: '',
    loginPwd: '',

    useAuth: {
      name: '',
      code: '',
      // country: '',
      image1: '',
      image2: '',
      image3: '',
    },

    restPessword: {
      email: '',
      password: '',
      password2: '',
      mobile: '',
      code: '',
      areacode: '+84',
    },

    userBalanceList: [] as any,
  });

  /**
   *获取用户信息
   */
  const getUserInfo = async () => {
    try {
      if (!isLogin.value) return;
      store.loading = true;
      const { data } = await getUserInfoRequest<any, any>();
      userStore.userInfo = data;
      // await getUserBalance();
    } catch (error) {
    } finally {
      store.loading = false;
    }
  };

  /**
   *获取用户余额
   */
  const getUserBalance = async () => {
    try {
      if (!isLogin.value) return;
      store.loading = true;
      const { data } = await GetBalanceRequest<any, any>();
      console.log(data);
      // userStore.userInfo.balance = data.balance;
      store.userBalanceList = data.list;
    } catch (error) {
    } finally {
      setTimeout(() => {
        store.loading = false;
      }, 2000);
    }
  };

  /**
   *修改用户密码
   */
  const updateUserPassword = async () => {
    try {
      store.loading = true;
      await UpdatePasswordRequest({
        password: store.password,
        newPassword: store.newPassword,
      });
      showToast(t('success'));
      router.back();

      setTimeout(() => {
        store.password = '';
        store.newPassword = '';
      }, 300);

      return Promise.resolve();
    } catch (error) {
      return Promise.reject();
    } finally {
      store.loading = false;
    }
  };

  /**
   *修改用户密码
   */
  const reseteUserPassword = async () => {
    try {
      store.loading = true;
      await RestPasswordRequest({
        ...store.restPessword,
        ...{ mobile: '84' + store.restPessword.mobile },
      });
      showToast(t('success'));
      return Promise.resolve();
    } catch (error) {
      return Promise.reject();
    } finally {
      store.loading = false;
    }
  };

  /**
   *用户认证
   */
  const userAuthentication = async () => {
    try {
      store.loading = true;
      await AddIdentityRequest(store.useAuth);
      return Promise.resolve();
    } catch (error) {
      return Promise.reject();
    } finally {
      store.loading = false;
    }
  };

  /**
   *绑定推广码
   */
  const bindUserCode = async (inviteCode: string) => {
    try {
      if (!inviteCode) {
        showToast(t('user_invite_code_empty'));
        return;
      }

      store.loading = true;
      await UpdateUserRequest({ inviteCode });
      return Promise.resolve();
    } catch (error) {
      return Promise.reject();
    } finally {
      store.loading = false;
    }
  };

  return {
    userStore,
    isLogin,
    userInfo,
    store,
    getUserInfo,
    getUserBalance,
    updateUserPassword,
    userAuthentication,
    reseteUserPassword,
    bindUserCode,
  };
}
