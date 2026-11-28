import config from "@/config/config";

const normalizeSetCookie = (cookie) => {
  const parts = cookie
    .split(";")
    .map((part) => part.trim())
    .filter((part) => !/^domain=/i.test(part));

  if (!parts.some((part) => /^path=/i.test(part))) parts.push("Path=/");
  return parts.join("; ");
};

export async function POST(request, { params }) {
  const { auth } = await params;
  const path = auth.map(encodeURIComponent).join("/");
  const headers = new Headers();

  for (const name of ["content-type", "cookie", "authorization"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  let upstream;
  try {
    upstream = await fetch(`${config.apiUrl}/api/auth/${path}`, {
      method: "POST",
      headers,
      body: await request.text(),
      cache: "no-store",
    });
  } catch (error) {
    console.error(`Auth proxy request failed for ${path}:`, error);
    return Response.json(
      { message: "Authentication service is unavailable. Please try again." },
      { status: 502 },
    );
  }

  const responseHeaders = new Headers();
  const contentType = upstream.headers.get("content-type");
  if (contentType) responseHeaders.set("content-type", contentType);

  const setCookies = upstream.headers.getSetCookie?.() ??
    [upstream.headers.get("set-cookie")].filter(Boolean);
  for (const cookie of setCookies) {
    responseHeaders.append("set-cookie", normalizeSetCookie(cookie));
  }

  const body = await upstream.text();
  return new Response(
    upstream.status === 204 || upstream.status === 304 ? null : body,
    { status: upstream.status, headers: responseHeaders },
  );
}
