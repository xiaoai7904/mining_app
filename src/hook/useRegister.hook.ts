import { reactive } from 'vue';
import { showToast } from 'vant';
import { useCountDown } from '@vant/use';
import { useI18n } from 'vue-i18n';
import {
  RegisterRequest,
  SendCodeRequest,
  GetIdentityStatusRequest,
  GetCodeRequest,
} from 'src/common';
import { useCustomRouter, useNotify, useUser } from 'src/hook';

const registerDiskStore = reactive({
  identityStatus: '',
});
/**
 * 注册逻辑
 */
export function useRegister() {
  const { successNotify } = useNotify();
  const { isLogin } = useUser();
  const countDown = useCountDown({
    // 倒计时 60s
    time: 60 * 1000,
    onFinish() {
      registerStore.codeCountEnd = true;
      countDown.reset();
    },
  });
  const registerStore = reactive<any>({
    registerLoading: false,
    form: {
      // userName: '',
      // mobile: '',
      password: '',
      // userSalt: '',
      email: '',
      // realName: '',
      inviteCode: '',
      remark: '',
      code: '',
      // areacode: '+84',
    },
    check: false,
    checkError: false,
    codeCountEnd: true,
    sendCodeLoading: false,
    codeSrc: '',
    codeKey: '',
  });
  const { t } = useI18n();
  const router = useCustomRouter();
  const checkField = (errorInfo: any) => {
    if (errorInfo.errors?.length) {
      showToast(errorInfo.errors[0].message);
    }
  };
  const register = async () => {
    try {
      // if (!registerStore.check) {
      //   registerStore.checkError = true;
      //   setTimeout(() => {
      //     registerStore.checkError = false;
      //   }, 500);
      //   return;
      // }

      // if (!registerStore.form.inviteCode) {
      //   registerStore.form.inviteCode = "BSxcGpNCmG";
      // }

      registerStore.registerLoading = true;
      await RegisterRequest({
        ...registerStore.form,
        ...{
          // mobile:
          //   registerStore.form.areacode.replace('+', '') +
          //   registerStore.form.mobile,
          // userName: '84' + registerStore.form.mobile,
          verifyKey: registerStore.codeKey,
        },
      });
      successNotify(t('register_success'));
    } finally {
      registerStore.registerLoading = false;
    }
  };

  const sendCode = async (mobile?: string) => {
    try {
      registerStore.sendCodeLoading = true;
      await SendCodeRequest(
        Object.assign({
          mobile:
            registerStore.form.areacode.replace('+', '') +
            (mobile || registerStore.form.mobile),
        })
      );

      registerStore.codeCountEnd = false;
      countDown.start();
      showToast(t('sms_code_success'));
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    } finally {
      registerStore.sendCodeLoading = false;
    }
  };

  const getCode = async () => {
    const { data } = await GetCodeRequest<any, any>();
    registerStore.codeSrc = data.img;
    registerStore.codeKey = data.key;
  };

  const getIdentityStatus = async () => {
    try {
      if (!isLogin.value) return;
      const { data } = await GetIdentityStatusRequest<any, any>();
      registerDiskStore.identityStatus = data?.data?.status;
    } finally {
    }
  };

  return {
    registerStore,
    registerDiskStore,
    countDown,
    getIdentityStatus,
    register,
    checkField,
    sendCode,
    getCode,
  };
}
