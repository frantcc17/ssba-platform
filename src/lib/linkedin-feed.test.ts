import { describe, expect, it } from "vitest";
import { parseFeed } from "./linkedin-feed";

const post = (over: Record<string, unknown> = {}) => ({
  id: "1",
  post_date_time: "2026-11-02 16:39:02",
  raw_text: "Hola comunidad",
  post_url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:1",
  image_urls: ["https://data-image.sociablekit.com/a.webp"],
  likes_count: 15,
  comments_count: 1,
  ...over,
});

describe("feed de LinkedIn", () => {
  it("convierte y ordena las publicaciones", () => {
    const r = parseFeed({ posts: [post(), post({ id: "2", post_date_time: "2026-11-03 10:00:00" })] });
    expect(r.map((p) => p.id)).toEqual(["2", "1"]);
    expect(r[1]).toEqual({
      id: "1",
      date: "2026-11-02T16:39:02.000Z",
      text: "Hola comunidad",
      image: "https://data-image.sociablekit.com/a.webp",
      url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:1",
      likes: 15,
      comments: 1,
    });
  });

  it("descarta enlaces e imágenes que no son de LinkedIn o SociableKIT", () => {
    expect(parseFeed({ posts: [post({ post_url: "https://evil.example/x" })] })).toEqual([]);
    const [p] = parseFeed({ posts: [post({ image_urls: ["https://evil.example/a.png"], thumbnail: "" })] });
    expect(p.image).toBeNull();
  });

  it("tolera un JSON inesperado", () => {
    expect(parseFeed(null)).toEqual([]);
    expect(parseFeed({ posts: "x" })).toEqual([]);
  });
});
