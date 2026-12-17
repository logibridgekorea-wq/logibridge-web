# LOGIBRIDGE GEO 정비 (상품형 콘텐츠)

- 대상: 식스샵 상품(콘텐츠) 상세 설명. 원문은 그대로 두고 맨 앞에 '핵심 요약' 블록, 맨 뒤에 '자주 묻는 질문' 블록을 추가한다.
- 표식: `<!--LBGEO v1 START-->` … `<!--LBGEO v1 END-->`, `<!--LBGEO FAQ START-->` … `<!--LBGEO FAQ END-->` (되돌릴 때는 이 두 구간만 지우면 원문 복원)
- 적용 함수: `apply.js` → `lbgeoApply({id, cat, sum, pts:[3], faq:[[q,a]x3]})` (식스샵 상품 편집 페이지 `/_shop/editShopProduct/logibridge/{productNo}`에서 실행, 저장 버튼 `#saveShopProduct`)
- 확인: `/apis/mall/getShopProductByMemberNoAndProductNo?memberNo=92231&productNo={id}` 응답의 productDescription에 두 표식이 모두 있는지
- 우선순위: thedepths → market → shipper → analysis → interview → talk → pick → today → daily (service·en 제외)
- 작성 원칙: 원문에 있는 사실만 요약, 새 수치·주장 추가 금지, '1위·최고' 금지, 원문 오탈자는 바로잡아 표기
