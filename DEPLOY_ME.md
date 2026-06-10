# Deploy Len Domain `.me` (Khong Can Vercel)

Website nay da duoc cau hinh static export san (`next.config.ts` co `output: "export"`), ban co the deploy len Cloudflare Pages rat nhanh.

## 1) Build local

```bash
npm install
npm run build
```

Sau khi build xong se co thu muc `out/` (day la ban web de deploy).

## 2) Deploy len Cloudflare Pages

1. Day code len GitHub.
2. Vao Cloudflare Dashboard -> `Workers & Pages` -> `Create` -> `Pages` -> `Connect to Git`.
3. Chon repo nay.
4. Build settings:
   - Build command: `npm run build`
   - Build output directory: `out`
   - Node version: `20` (neu co o phan Environment Variables thi dat `NODE_VERSION=20`)
5. Bam `Save and Deploy`.

Sau buoc nay, ban se co domain tam dang:
`<project-name>.pages.dev`

## 3) Gan domain `.me`

Vi du ban muon dung `tanminh.me`:

1. Mua domain `.me` (Namecheap, Porkbun, Cloudflare Registrar...).
2. Neu domain chua quan ly DNS tren Cloudflare:
   - Them domain vao Cloudflare.
   - Cap nhat nameserver tai nha dang ky domain theo huong dan Cloudflare.
3. Trong project Pages -> `Custom domains` -> `Set up a custom domain`.
4. Them:
   - `tanminh.me`
   - `www.tanminh.me` (khuyen nghi)
5. Cloudflare se tu tao DNS record can thiet.

## 4) Redirect `www` -> root (khuyen nghi)

Trong Cloudflare:
- `Rules` -> `Redirect Rules` -> tao rule 301 tu `www.tanminh.me/*` sang `https://tanminh.me/$1`.

## 5) Moi lan cap nhat web

Chi can push code len GitHub, Cloudflare Pages se auto build va deploy lai.

---

Neu ban muon, minh co the tao them file checklist production (SEO + OpenGraph + favicon + analytics + security headers) de website `.me` trau chuot hon.
