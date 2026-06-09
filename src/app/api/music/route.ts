import { NextResponse } from "next/server";

// 手动验证过的 BV 号（直接从B站搜索结果中确认）
const VERIFIED: Record<string, { bvid: string; title: string; artist: string; gradient: string }> = {
  "idol":             { bvid: "BV1Ws4y1A7fS", title: "アイドル",             artist: "YOASOBI",       gradient: "from-pink-600 to-rose-800" },
  "haruhikage":       { bvid: "BV1JHLUz4EUy", title: "春日影",               artist: "MyGO!!!!!",     gradient: "from-blue-600 to-indigo-800" },
  "kickback":         { bvid: "BV1pt4y1T7V3", title: "KICK BACK",            artist: "米津玄師",       gradient: "from-amber-500 to-orange-700" },
  "aonosumika":       { bvid: "BV1jk4y1K75m", title: "青のすみか",           artist: "キタニタツヤ",    gradient: "from-cyan-500 to-blue-700" },
  "zankyousanka":     { bvid: "BV1gb4y1i7eZ", title: "残響散歌",             artist: "Aimer",         gradient: "from-red-600 to-rose-800" },
  "cruelangelthesis": { bvid: "BV1cV6UBgEnA", title: "残酷な天使のテーゼ",    artist: "高橋洋子",       gradient: "from-purple-600 to-violet-800" },
};

const SONG_LIST = Object.entries(VERIFIED).map(([id, v]) => ({
  id,
  title: v.title,
  artist: v.artist,
  gradient: v.gradient,
}));

interface SongResult {
  id: string;
  title: string;
  artist: string;
  gradient: string;
  cover: string;
  audioUrl: string;
  bvid: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const songId = searchParams.get("id");

  // 返回所有歌曲
  if (!songId) {
    return NextResponse.json({ songs: SONG_LIST });
  }

  const verified = VERIFIED[songId];
  if (!verified) return NextResponse.json({ error: "unknown song" }, { status: 400 });

  const result: SongResult = {
    id: songId,
    title: verified.title,
    artist: verified.artist,
    gradient: verified.gradient,
    bvid: verified.bvid,
    cover: "",
    audioUrl: "",
  };

  // 从 B站 API 获取封面和 cid
  try {
    const infoUrl = `https://api.bilibili.com/x/web-interface/view?bvid=${verified.bvid}`;
    const infoRes = await fetch(infoUrl, {
      headers: { "User-Agent": "Europe-Blog/1.0", Referer: "https://www.bilibili.com/" },
    });
    const infoJson = await infoRes.json();
    let cover = infoJson.data?.pic || "";
    if (cover.startsWith("//")) cover = "https:" + cover;
    if (cover.startsWith("http:")) cover = cover.replace("http:", "https:");
    result.cover = cover;
    const cid = infoJson.data?.cid;

    if (cid) {
      const playUrl = `https://api.bilibili.com/x/player/playurl?bvid=${verified.bvid}&cid=${cid}&fnval=16&qn=0&fnver=0&fourk=1`;
      const playRes = await fetch(playUrl, {
        headers: { "User-Agent": "Europe-Blog/1.0", Referer: "https://www.bilibili.com/" },
      });
      const playJson = await playRes.json();
      const audios = playJson.data?.dash?.audio;
      if (audios?.length > 0) {
        result.audioUrl = audios[0].baseUrl || audios[0].base_url || "";
      }
    }
  } catch {
    console.error("music api: failed to resolve bvid", verified.bvid);
  }

  return NextResponse.json(result);
}

