import axios from 'axios';
import { ApiResponse, PaginationParams } from '@/types/api';
import { 
  BattlePair, 
  RankingResponse, 
  CandidateDetailResponse 
} from '@/types/candidate';
import { 
  VoteResponse 
} from '@/types/comparison';

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里添加认证token等
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Error:', error);
    
    // 处理网络错误
    if (!error.response) {
      return Promise.reject({
        success: false,
        error: {
          code: 'NETWORK_ERROR',
          message: '网络连接失败，请检查网络设置',
        },
      });
    }

    // 处理HTTP错误
    const { status, data } = error.response;
    
    if (status === 429) {
      return Promise.reject({
        success: false,
        error: {
          code: 'RATE_LIMITED',
          message: '请求过于频繁，请稍后再试',
        },
      });
    }

    return Promise.reject(data || {
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: '服务器错误，请稍后再试',
      },
    });
  }
);

// 获取用户IP地址
const getUserIP = async (): Promise<string> => {
  try {
    // 在实际应用中，可能需要通过其他方式获取用户IP
    // 这里简化处理
    return 'unknown';
  } catch {
    return 'unknown';
  }
};

// 对战相关API
export const battleApi = {
  // 获取对战候选人对
  async getBattle(): Promise<ApiResponse<BattlePair>> {
    return api.get('/battle');
  },

  // 提交投票
  async vote(winnerId: number, loserId: number): Promise<ApiResponse<VoteResponse>> {
    const userIP = await getUserIP();
    return api.post('/vote', {
      winner_id: winnerId,
      loser_id: loserId,
      user_ip: userIP,
    });
  },
};

// 候选人相关API
export const candidateApi = {
  // 获取排行榜
  async getRanking(params: PaginationParams = {}): Promise<ApiResponse<RankingResponse>> {
    return api.get('/ranking', { params });
  },

  // 获取候选人详情
  async getDetail(id: number): Promise<ApiResponse<CandidateDetailResponse>> {
    return api.get(`/candidate/${id}`);
  },
};

export default api;
