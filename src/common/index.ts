import Utils from './utils/Utils';
import Observer from './observer/Observer';
import api from '../boot/axios';
export * from './request';
export * from './types';
export * from './utils/Utils';

export { Utils, Observer, api };
export enum RouterNameEnum {
  // 首页
  HOME = 'Home',
  // 登录
  LOGIN = 'Login',
  // 注册
  REGISTER = 'Register',
  // 金额
  MONEY = 'money',
  // 分享
  SHARE = 'share',
  // 我的
  MY = 'my',
  // KYC
  KYC = 'kyc',
  // team
  TEAM = 'team',
  // agent
  AGENT = 'agent',
  // about
  ABOUT = 'about',
  // pool
  POOL = 'pool',
  // 忘记密码
  FORGETPASSWORD = 'forgetPassword',
  // 修改密码
  CHANGEPASSWORD = 'changePassword',
  // 修改语言
  CHANGELANG = 'changeLang',
  // 设置
  SETTING = 'setting',
  // 登录密码
  LOGINPASSWORD = 'loginPassword',
  // 昵称
  NICKNAME = 'nickName',
  // 银行卡
  BANK = 'bank',
  // 添加银行卡
  ADDBANK = 'addBank',
  // 实名认证
  REALNAME = 'realName',
}

// 语言标识
export const XA_LANG = 'XA_LANG';
// 登陆状态
export const XA_LOGIN_STATUS = 'XA_LOGIN_STATUS';
// Token
export const XA_TOKEN = 'XA_TOKEN';
// loginExpired
export const XA_LOGIN_EXPIRED = 'XA_LOGIN_EXPIRED';
// 用户信息
export const XA_USERINFO = 'XA_USERINFO';

// sse事件
export const XA_SSE_UPDATE = 'XA_SSE_UPDATE';
// sse关闭事件
export const XA_SSE_CLOSE = 'XA_SSE_CLOSE';
// 下载进度
export const XA_DOWNLOAD = 'XA_DOWNLOAD';
// 短信权限状态
export const XA_SMS_STATUS = 'XA_SMS_STATUS';

// 选择联赛
export const XA_MATCH_SELECT_FOOTBALL = 'XA_MATCH_SELECT_FOOTBALL';
// 选择联赛
export const XA_MATCH_SELECT_BASKETTBALL =
  'XA_MATCH_SELECT_XA_MATCH_SELECT_BASKETTBALL';
// 删除投注数据
export const XA_DEL_BET = 'XA_DEL_BET';
// 搜索历史
export const XA_SEARCH_HISTORY = 'XA_SEARCH_HISTORY';

export enum ERROR_CODES {
  'INSUFFICIENT_BALANCE' = 1013,
  'UPI_ERROR' = 1014,
}

export const SMS_AREACODE = '84';
