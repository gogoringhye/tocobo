/* 상품 데이터: 제공된 프로토타입의 상품명/가격 기준. 서버와 통신하지 않습니다. */
const PRODUCTS = [
 ['apple-set','Apple Dewy Fit Cushion','애플 듀이 핏 쿠션 기획 (본품+리필)',32300,'MakeUp',38000],
 ['apple','Apple Dewy Fit Cushion','애플 듀이 핏 쿠션',25200,'MakeUp',28000],
 ['bio-sun','Bio Watery Sun Cream','바이오 워터리 선 크림',24000,'Sun',26400],
 ['toner-mini','Toner Deluxe Mini Duo','토너 디럭스 미니 듀오',9900,'Set/Etc',11000],
 ['vegan-sun','Vegan Sun Care Duo','비건 선케어 듀오',44000,'Sun'],
 ['cica-sun','Cica Calming Sun Serum','시카 카밍 선세럼',24000,'Sun'],
 ['vita-primer','Vita Airy Sun Primer','비타 에어리 선 프라이머',22000,'Sun'],
 ['vita-tone','Vita Tone Up Sun Cream','비타 톤업 선 크림',25000,'Sun'],
 ['lip-mask','Overnight Vegan Lip Mask Duo','오버나이트 비건 립 마스크 듀오',40000,'Lip'],
 ['lip-oil','Juicy Berry Plumping Lip Oil','쥬시 베리 플럼핑 립 오일',18000,'Lip'],
 ['powder-lip','Powder Cream Lip Balm','파우더 크림 립밤',14000,'Lip'],
 ['lip-trio','Lip Balm Collection Trio','립밤 컬렉션 트리오',42000,'Lip'],
 ['cica-toner','Cica Calming Aqua Toner','시카 카밍 아쿠아 토너',20000,'Skincare',0,3,35],
 ['cica-serum','Cica Calming Serum','시카 카밍 세럼',30000,'Skincare',0,4,95],
 ['cica-gel','Cica Calming Gel Cream','시카 카밍 젤 크림',28000,'Skincare',0,5,325],
 ['cica-pad','Cica Calming Aqua Pad','시카 카밍 아쿠아 패드',27000,'Skincare',0,4,145],
 ['ceramide','Multi Ceramide Cream','멀티 세라마이드 크림',30000,'Skincare',0,5,65],
 ['bifida','Bifida Biome Essence','비피다 바이옴 에센스',32000,'Skincare',0,5,35],
 ['vita-berry','Vita Berry Pore Toner','비타 베리 포어 토너',20000,'Skincare',0,4.5,55],
 ['eye-cream','Collagen Brightening Eye Cream','콜라겐 브라이트닝 아이 크림',25000,'Skincare',0,4.5,55],
 ['cica-wash','Cica Calming Powder Wash','시카 카밍 파우더 워시',22000,'Cleansing'],
 ['coconut','Coconut Clay Cleansing Foam','코코넛 클레이 클렌징 폼',12000,'Cleansing'],
 ['calamine','Calamine Pore Control Cleansing Oil','칼라민 포어 컨트롤 클렌징 오일',26000,'Cleansing'],
 ['lemon','AHA BHA Lemon Toner','아하 바하 레몬 토너',25000,'Skincare'],
 ['glow-trio','Glow & Moist Trio','글로우 & 모이스트 트리오',76000,'Set/Etc'],
 ['cica-kit','Cica Calming Travel Kit','시카 카밍 트래블 키트',20000,'Set/Etc']
].map(([id,en,ko,price,category,old=0,rating=0,reviews=0])=>({id,en,ko,price,category,old,rating,reviews,image:id+'.webp'}));
const productById = id => PRODUCTS.find(p=>p.id===id);
const GROUPS={sale:['apple-set','apple','bio-sun','toner-mini'],sun:['vegan-sun','cica-sun','vita-primer','vita-tone','bio-sun'],lip:['lip-mask','lip-oil','powder-lip','lip-trio'],skin:['cica-toner','cica-serum','cica-gel','cica-pad','ceramide','bifida','vita-berry','eye-cream'],recommended:['glow-trio','cica-kit','lip-trio','lip-mask']};
