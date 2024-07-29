import { api } from 'src/boot/axios';

export function UploadRequest<T, R>(params = {} as T, config: any) {
  return api.post<T, R>('/api/v1/singleImg', params, config);
}
/**
 * 登录
 * @param params { "phone": "string","password": "string" }
 * @returns Promise<any>
 */
export function LoginRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/login', params);
}

/**
 * 退出
 * @param params {}
 * @returns Promise<any>
 */
export function LogoutRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/logout', { params });
}

/**
 * 注册
 * @param params {
    "phone":"18822829501",
    "smscode":"666666",
    "password":"a12345678",
    "inviteCode":""
}
 * @returns Promise<any>
 */
export function RegisterRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/reg', params);
}

/**
 * 重置用户密码
 * @param params {"Id": number, "Password": "string"}
 * @returns Promise<any>
 */
export function RestPasswordRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/resetPwd', params);
}

/**
 * 重置用户密码
 * @param params {"Id": number, "Password": "string"}
 * @returns Promise<any>
 */
export function UpdatePasswordRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/updatePwd', params);
}

export function SendCodeRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/sendCode', params);
}

/**
 * 获取是否身份验证
 */
export function GetIdentityStatusRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/getIdentity', { params });
}

/**
 * 获取用户信息
 * @param params {}
 * @returns
 */
export function getUserInfoRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/user/info', { params });
}

/**
 * 获取用户余额
 * @param params {}
 * @returns Promise<any>
 */
export function GetBalanceRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/user/balance', { params });
}

/**
 * 热门公告
 * @param params {}
 * @returns Promise<any>
 */
export function HotAnnouncementRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/announcement/topList', { params });
}

/**
 * 用户认证
 * @param params {}
 * @returns
 */
export function AddIdentityRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/addIdentity', params);
}

/**
 * 绑定推广码
 */
export function UpdateUserRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/updateAgent', params);
}

/**
 * 三方客服链接
 * @param params {}
 * @returns
 */
export function ThreePartyConfigRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/config/getThreeParty', { params });
}

/**
 * 挖矿信息
 * @param params {}
 * @returns
 */
export function GetMiningInfoRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/getMining', params);
}

/**
 * 挖矿明细
 * @param params {}
 * @returns
 */
export function GetMiningListRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/walletLog/miningList', params);
}

/**
 * 开始挖矿
 * @param params {}
 * @returns
 */
export function StartMiningRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/startMining', params);
}

/**
 * 停止挖矿
 * @param params {}
 * @returns
 */
export function StopMiningRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/stopMining', params);
}

/**
 * 获取汇率
 * @param params {}
 * @returns Promise<any>
 */
export function GetCurrencyRateRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/currency/rate', { params });
}

/**
 * 我的团队
 * @param params {}
 * @returns
 */
export function MyTeamRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/user/getMyTeam', params);
}

/**
 * 我的代理
 * @param params {}
 * @returns
 */
export function UserIncomeRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/report/userIncome', params);
}

/**
 * 代理配置
 * @param params {}
 * @returns
 */
export function AgentConfigRequest<T, R>(params = {} as T) {
  return api.post<T, R>('/api/v1/agent/getAgentConfig', params);
}

/**
 * 获取验证码
 * @param params {}
 * @returns Promise<any>
 */
export function GetCodeRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/get', { params });
}

/**
 * 获取加速配置
 */
export function GetMiningConfigRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/home/getMiningConfig', { params });
}

/**
 * app版本号
 * @param params {}
 * @returns Promise<any>
 */
export function AppVersionRequest<T, R>(params = {} as T) {
  return api.get<T, R>('/api/v1/config/getVersion', { params });
}
