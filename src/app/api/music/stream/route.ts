import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bvid = searchParams.get("bvid");
  if (!bvid) return NextResponse.json({ error: "missing bvid" }, { status: 400 });

  try {
    // 1. 获取 cid
    const infoRes = await fetch(
      `https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`,
      { headers: { "User-Agent": "Europe-Blog/1.0", Referer: "https://www.bilibili.com/" } }
    );
    const infoJson = await infoRes.json();
    const cid = infoJson.data?.cid;
    if (!cid) return NextResponse.json({ error: "no cid" }, { status: 404 });

    // 2. 获取音频 URL
    const playRes = await fetch(
      `https://api.bilibili.com/x/player/playurl?bvid=${bvid}&cid=${cid}&fnval=16&qn=0&fnver=0&fourk=1`,
      { headers: { "User-Agent": "Europe-Blog/1.0", Referer: "https://www.bilibili.com/" } }
    );
    const playJson = await playRes.json();
    const audios = playJson.data?.dash?.audio;
    if (!audios?.length) return NextResponse.json({ error: "no audio" }, { status: 404 });
    const audioUrl = audios[0].baseUrl || audios[0].base_url;
    if (!audioUrl) return NextResponse.json({ error: "no url" }, { status: 404 });

    // 3. Range 支持 — 如果客户端请求了 Range，转发并返回 206
    const rangeHeader = request.headers.get("range");
    const fetchHeaders: Record<string, string> = {
      "User-Agent": "Mozilla/5.0",
      "Referer": "https://www.bilibili.com/",
    };
    if (rangeHeader) fetchHeaders["Range"] = rangeHeader;

    const audioRes = await fetch(audioUrl, { headers: fetchHeaders });

    if (!audioRes.ok && audioRes.status !== 206) {
      return NextResponse.json({ error: "fetch failed" }, { status: 502 });
    }

    const headers = new Headers();
    headers.set("Accept-Ranges", "bytes");
    headers.set("Access-Control-Allow-Origin", "*");

    if (audioRes.status === 206) {
      headers.set("Content-Range", audioRes.headers.get("Content-Range") || "");
      headers.set("Content-Length", audioRes.headers.get("Content-Length") || "0");
      return new NextResponse(audioRes.body, { status: 206, headers });
    }

    const ct = audioRes.headers.get("Content-Type") || "audio/mp4";
    headers.set("Content-Type", ct);
    const cl = audioRes.headers.get("Content-Length");
    if (cl) headers.set("Content-Length", cl);

    return new NextResponse(audioRes.body, { status: 200, headers });
  } catch (err) {
    console.error("music stream: proxy failed", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "proxy failed" }, { status: 502 });
  }
}
