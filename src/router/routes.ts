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
    path: '/changePassword',
    name: RouterNameEnum.CHANGEPASSWORD,
    component: () => import('pages/my/MyPassword.vue'),
    meta: {
      title: '修改密码',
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
    path: '/agent',
    name: RouterNameEnum.AGENT,
    component: () => import('pages/my/MyAgent.vue'),
    meta: {
      title: '代理',
      depth: 2,
      isFooter: false,
    },
  },
  {
    path: '/changeLang',
    name: RouterNameEnum.CHANGELANG,
    component: () => import('pages/my/MyLang.vue'),
    meta: {
      title: '修改语言',
      depth: 3,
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
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
