import { reactive } from 'vue';
import { showToast } from 'vant';
import {
  LoginRequest,
  LogoutRequest,
  RouterNameEnum,
  XA_TOKEN,
  XA_USERINFO,
} from 'src/common';
import { useLocalStorage, useUser, useCustomRouter } from 'src/hook';

export function useLogin() {
  const loginStore = reactive<any>({
    loading: false,
    form: {
      userName: '',
      password: '',
    },
    rememberPassword: false,
    welcomeCheckBox: false,
    welcomeCheckError: false,
  });
  const router = useCustomRouter();
  const { localStore } = useLocalStorage();
  const { getUserInfo } = useUser();
  const checkField = (errorInfo: any) => {
    if (errorInfo.errors?.length) {
      showToast(errorInfo.errors[0].message);
    }
  };
  const login = async () => {
    try {
      loginStore.loading = true;
      const { data } = await LoginRequest<any, any>({
        ...loginStore.form,
        ...{ username: '84' + loginStore.form.username },
      });
      setLocalStore(data);
      await getUserInfo();
      router.push({ name: RouterNameEnum.HOME });
    } finally {
      loginStore.loading = false;
    }
  };

  const logout = async () => {
    try {
      loginStore.loading = true;
      await LogoutRequest();
      setLocalStore({ token: '', userInfo: {} });
      router.replace({ name: RouterNameEnum.LOGIN });
    } finally {
      loginStore.loading = false;
    }
  };

  const setLocalStore = (data: any) => {
    localStore.set(XA_TOKEN, data.token);
    localStore.set(XA_USERINFO, data.userInfo);
  };

  const goHome = () => {
    if (!loginStore.welcomeCheckBox) {
      loginStore.welcomeCheckError = true;
      setTimeout(() => {
        loginStore.welcomeCheckError = false;
      }, 500);
      return;
    }
    router.push({ name: RouterNameEnum.HOME });
  };

  return { loginStore, login, logout, checkField, goHome };
}
