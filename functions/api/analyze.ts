import { executeAnalyzeRequest } from '../../server/analyzeCore.ts';

interface PagesEnv {
  GEMINI_API_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: PagesEnv;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
};

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    const rawBody = await context.request.text();
    if (!rawBody.trim()) {
      return new Response(
        JSON.stringify({ error: '요청 본문이 비어 있습니다. 기업 소개와 JD를 입력해 주세요.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return new Response(
        JSON.stringify({ error: '요청 JSON 형식이 올바르지 않습니다.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const result = await executeAnalyzeRequest(body, context.env?.GEMINI_API_KEY);
    return new Response(JSON.stringify(result.data), {
      status: result.status,
      headers: JSON_HEADERS,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : '서버 내부 오류가 발생했습니다.';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: JSON_HEADERS,
    });
  }
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS',
    },
  });
}
