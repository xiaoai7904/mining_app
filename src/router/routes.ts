import { RouteRecordRaw } from 'vue-router';
import { RouterNameEnum } from 'src/common';
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    children: [
      {
        path: '',
        name: RouterNameEnum.HOME,
        component: () => import('src/pages/home/IndexPage.vue'),
        meta: {
          title: '首页',
          depth: 1,
          isFooter: true,
        },
      },
      {
        path: '/money',
        name: RouterNameEnum.MONEY,
        component: () => import('src/pages/money/indexPage.vue'),
        meta: {
          title: '金额',
          depth: 1,
          isFooter: true,
        },
      },
      {
        path: '/share',
        name: RouterNameEnum.SHARE,
        component: () => import('src/pages/invite/indexPage.vue'),
        meta: {
          title: '分享',
          depth: 1,
          isFooter: true,
        },
      },
      {
        path: '/my',
        name: RouterNameEnum.MY,
        component: () => import('src/pages/my/myPage.vue'),
        meta: {
          title: '我的',
          depth: 1,
          isFooter: true,
        },
      },
    ],
  },
  {
    path: '/Login',
    name: RouterNameEnum.LOGIN,
    component: () => import('pages/entry/EntyrIndex.vue'),
    meta: {
      title: '登录',
      depth: 2,
      isFooter: false,
    },
  },
  {
    path: '/Register',
    name: RouterNameEnum.REGISTER,
    component: () => import('pages/entry/EntyrIndex.vue'),
    meta: {
      title: '注册',
      depth: 2,
      isFooter: false,
    },
  },
  {
    path: '/forgetPassword',
    name: RouterNameEnum.FORGETPASSWORD,
    component: () => import('pages/forgetPassword/index.vue'),
    meta: {
      title: '忘记密码',
      depth: 3,
      isFooter: false,
    },
  },
  {
    path: '/kyc',
    name: RouterNameEnum.KYC,
    component: () => import('pages/my/MyKey.vue'),
    meta: {
      title: 'kyc验证',
      depth: 2,
      isFooter: false,
    },
  },
  {
    path: '/team',
    name: RouterNameEnum.TEAM,
    component: () => import('pages/my/MyTeam.vue'),
    meta: {
      title: '团队',
      depth: 2,
      isFooter: false,
    },
  },
  {
    path: '/about',
    name: RouterNameEnum.ABOUT,
    component: () => import('pages/my/MyAbout.vue'),
    meta: {
      title: '关于我们',
      depth: 2,
      isFooter: false,
    },
  },
  {
    path: '/pool',
    name: RouterNameEnum.POOL,
    component: () => import('pages/pool/indexPage.vue'),
    meta: {
      title: '矿池详情',
      depth: 2,
      isFooter: false,
    },
  },
  {
    path: '/setting',
    name: RouterNameEnum.SETTING,
    component: () => import('pages/setting/settingPage.vue'),
    meta: {
      title: '设置',
      depth: 3,
      isFooter: false,
    },
  },
  {
    path: '/settingPassword',
    name: RouterNameEnum.LOGINPASSWORD,
    component: () => import('pages/setting/settingPasswordPage.vue'),
    meta: {
      title: '修改登录密码',
      depth: 4,
      isFooter: false,
    },
  },
  {
    path: '/settingNickName',
    name: RouterNameEnum.NICKNAME,
    component: () => import('pages/setting/settingNickNamePage.vue'),
    meta: {
      title: '修改昵称',
      depth: 4,
      isFooter: false,
    },
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
