import type { AxiosRequestConfig, AxiosResponse } from 'axios';

import instance from './instance';

interface ApiCallConfig<Params = object> extends AxiosRequestConfig {
  params?: Params;
}

async function _get<T, Params = object>(
  url: string,
  config?: ApiCallConfig<Params>,
): Promise<AxiosResponse<T>> {
  const response = await instance.get(url, config);

  return response;
}

async function _post<T, Body = object, Params = object>(
  url: string,
  data: Body,
  config?: ApiCallConfig<Params>,
): Promise<AxiosResponse<T>> {
  const response = await instance.post(url, data, config);

  return response;
}

async function _put<T, Body = object, Params = object>(
  url: string,
  data: Body,
  config?: ApiCallConfig<Params>,
): Promise<AxiosResponse<T>> {
  const response = await instance.put(url, data, config);

  return response;
}

async function _delete<T, Body = object, Params = object>(
  url: string,
  data: Body,
  config?: ApiCallConfig<Params>,
): Promise<AxiosResponse<T>> {
  const response = await instance.delete(url, { ...config, data });

  return response;
}

export { _get, _delete, _put, _post };
