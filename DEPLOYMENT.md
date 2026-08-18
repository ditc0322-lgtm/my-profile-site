# 배포 가이드

## GitHub Pages 배포 설정

이 프로젝트는 GitHub Pages를 통해 자동으로 배포됩니다.

### 배포 URL
- 기본 URL: `https://ditc0322-lgtm.github.io/my-profile-site`
- 커스텀 도메인 사용 시 `CNAME` 파일을 저장소 루트에 추가

### 자동 배포 프로세스

1. **GitHub Actions 워크플로우**
   - `.github/workflows/deploy.yml`에서 관리
   - `main` 브랜치에 push될 때마다 자동 배포
   - GitHub Pages 환경에 배포

2. **배포 단계**
   - 저장소 체크아웃
   - 모든 파일을 artifact로 업로드
   - GitHub Pages에 배포

### 배포 상태 확인

GitHub 저장소의 **Actions** 탭에서 배포 상태를 확인할 수 있습니다.

### 배포 설정 활성화

GitHub 저장소의 **Settings** > **Pages**에서:

1. **Source**: Deploy from a branch
2. **Branch**: main (또는 gh-pages)
3. **Folder**: / (root)
4. **Save** 클릭

### 커스텀 도메인 설정 (선택사항)

도메인을 구매한 경우:

1. 저장소 루트에 `CNAME` 파일 생성
```
yourdomain.com
```

2. 도메인 DNS 설정:
   - A 레코드: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME 레코드: `ditc0322-lgtm.github.io`

3. GitHub Pages 설정에서 커스텀 도메인 입력 및 HTTPS 활성화

### 배포 체크리스트

- [ ] GitHub Pages 설정 활성화
- [ ] Actions 탭에서 배포 성공 확인
- [ ] 배포 URL에서 사이트 접속 확인
- [ ] 모바일 환경에서 정상 작동 확인
- [ ] (선택) 커스텀 도메인 설정
- [ ] (선택) Google Analytics 설정
- [ ] (선택) SEO 최적화

### SEO 최적화

현재 설정된 메타 태그:
- 제목: "김의곤 - 증권회사 리서치 내부통제관리자"
- 뷰포트: 반응형 디자인 최적화

추가 SEO 개선:
1. `meta description` 추가
2. Open Graph 메타 태그 추가
3. Schema.org 구조화된 데이터 추가
4. `robots.txt` 생성
5. `sitemap.xml` 생성

### 보안

GitHub Pages는 HTTPS를 기본으로 제공합니다.
- 저장소가 공개되어도 프로필 정보 보호를 위해 민감한 정보는 포함하지 않음
- 이메일, 전화번호 등은 안전한 별도 채널로 제공

### 성능 최적화

현재 사용 기술:
- Tailwind CSS CDN
- 정적 HTML/CSS/JS
- 최소한의 외부 의존성

추가 최적화 팁:
1. 이미지 최적화 (WebP 포맷 사용)
2. CSS/JS 번들링 및 축소
3. 캐싱 전략 설정

