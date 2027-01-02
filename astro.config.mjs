// @ts-check
import { defineConfig } from 'astro/config';

// 배포 주소: GitHub Pages + KAIST 도메인
export default defineConfig({
  site: 'https://ecosmart.kaist.ac.kr',
  trailingSlash: 'always',
});
