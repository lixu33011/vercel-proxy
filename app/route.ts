import { NextRequest, NextResponse } from 'next/server';

// 处理GET请求（根路径直接代理）
export async function GET(request: NextRequest) {
  // 1. 获取目标URL参数
  const targetUrl = request.nextUrl.searchParams.get('url');
  
  // 如果没有url参数，返回提示页面（或跳转到前端页面）
  if (!targetUrl) {
    return NextResponse.json(
      { 
        message: '请在URL后添加?url=目标地址使用代理',
        example: `${request.nextUrl.origin}?url=https://example.com`
      },
      { status: 200 }
    );
  }

  try {
    // 2. 验证目标URL合法性（避免恶意请求）
    let parsedUrl;
    try {
      parsedUrl = new URL(targetUrl);
      // 只允许http/https协议
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        throw new Error('仅支持HTTP/HTTPS协议');
      }
    } catch (err) {
      return NextResponse.json(
        { error: '无效的目标URL', details: (err as Error).message },
        { status: 400 }
      );
    }

    // 3. 构建代理请求头（转发必要信息）
    const proxyHeaders = new Headers();
    ['user-agent', 'accept', 'accept-language', 'referer'].forEach((key) => {
      const value = request.headers.get(key);
      if (value) proxyHeaders.set(key, value);
    });

    // 4. 发送请求到目标网站
    const response = await fetch(parsedUrl.toString(), {
      method: 'GET',
      headers: proxyHeaders,
      redirect: 'follow', // 自动跟随重定向
      cache: 'no-store',  // 禁用缓存
    });

    // 5. 构建响应并转发给客户端
    const proxyResponse = new NextResponse(response.body, {
      status: response.status,
      statusText: response.statusText,
    });

    // 转发目标网站的响应头
    response.headers.forEach((value, key) => {
      // 排除可能导致冲突的头信息
      if (!['content-security-policy', 'set-cookie', 'transfer-encoding'].includes(key)) {
        proxyResponse.headers.set(key, value);
      }
    });

    // 允许跨域访问
    proxyResponse.headers.set('Access-Control-Allow-Origin', '*');
    proxyResponse.headers.set('Access-Control-Allow-Methods', 'GET,OPTIONS');

    return proxyResponse;
  } catch (error) {
    return NextResponse.json(
      { 
        error: '代理请求失败', 
        details: (error as Error).message,
        target: targetUrl
      },
      { status: 500 }
    );
  }
}

// 处理跨域预检请求
export async function OPTIONS() {
  const response = new NextResponse(null, { status: 204 });
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET,OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type');
  return response;
}