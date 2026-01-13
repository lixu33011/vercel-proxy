'use client';
import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleProxy = async () => {
    if (!url) return;
    setLoading(true);
    setResult('');
    try {
      // 直接请求根路径+参数
      const res = await fetch(`/?url=${encodeURIComponent(url)}`);
      const data = await res.text();
      setResult(data);
    } catch (err) {
      setResult(`请求失败：${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Vercel 简易代理</h1>
      <div style={{ margin: '1rem 0' }}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="输入目标URL（如 https://example.com）"
          style={{ width: '100%', padding: '0.8rem', fontSize: '1rem' }}
        />
        <button 
          onClick={handleProxy}
          disabled={loading}
          style={{ 
            marginTop: '0.5rem', 
            padding: '0.8rem 2rem', 
            fontSize: '1rem',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? '代理请求中...' : '开始代理访问'}
        </button>
      </div>
      <div style={{ marginTop: '1.5rem' }}>
        <h3>响应结果：</h3>
        <pre style={{ 
          padding: '1rem', 
          backgroundColor: '#f5f5f5', 
          borderRadius: '4px',
          maxHeight: '500px',
          overflow: 'auto'
        }}>
          {result || '暂无响应'}
        </pre>
      </div>
    </div>
  );
}