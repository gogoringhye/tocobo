/* TOCOBO portfolio — offline country / language selector. No translation API. */
'use strict';
const TOCOBO_LOCALES=['ko','ja','zh-CN','en'];
const TOCOBO_TRANSLATIONS={
 "회원 가입 시 무료배송 + 3,000원 할인 쿠폰 증정": {
  "ja": "会員登録で送料無料＋3,000ウォン割引クーポン",
  "zh-CN": "注册会员享免运费及3,000韩元优惠券",
  "en": "Sign up for free shipping + a KRW 3,000 coupon"
 },
 "배송비만 내고 토코보 스타터 키트를 받아보세요!": {
  "ja": "送料だけでTOCOBOスターターキットをゲット！",
  "zh-CN": "仅付运费即可领取TOCOBO入门套装！",
  "en": "Get a TOCOBO starter kit for the cost of shipping!"
 },
 "본문 바로가기": {
  "ja": "本文へスキップ",
  "zh-CN": "跳转至正文",
  "en": "Skip to content"
 },
 "국가 설정": {
  "ja": "国・言語を選択",
  "zh-CN": "选择国家及语言",
  "en": "Choose country and language"
 },
 "메뉴 열기": {
  "ja": "メニューを開く",
  "zh-CN": "打开菜单",
  "en": "Open menu"
 },
 "TOCOBO 홈": {
  "ja": "TOCOBO ホーム",
  "zh-CN": "TOCOBO 首页",
  "en": "TOCOBO home"
 },
 "주 메뉴": {
  "ja": "メインメニュー",
  "zh-CN": "主菜单",
  "en": "Main navigation"
 },
 "검색 열기": {
  "ja": "検索を開く",
  "zh-CN": "打开搜索",
  "en": "Open search"
 },
 "상품 검색": {
  "ja": "商品検索",
  "zh-CN": "商品搜索",
  "en": "Product search"
 },
 "What are you looking for?": {
  "ja": "何をお探しですか？",
  "zh-CN": "您在寻找什么？",
  "en": "What are you looking for?"
 },
 "검색": {
  "ja": "検索",
  "zh-CN": "搜索",
  "en": "Search"
 },
 "관심 상품": {
  "ja": "お気に入り",
  "zh-CN": "收藏商品",
  "en": "Wishlist"
 },
 "장바구니": {
  "ja": "カート",
  "zh-CN": "购物车",
  "en": "Shopping bag"
 },
 "마이페이지": {
  "ja": "マイページ",
  "zh-CN": "个人中心",
  "en": "My account"
 },
 "맨 위로 이동": {
  "ja": "ページ上部へ",
  "zh-CN": "返回顶部",
  "en": "Back to top"
 },
 "닫기": {
  "ja": "閉じる",
  "zh-CN": "关闭",
  "en": "Close"
 },
 "Brand": {
  "ja": "ブランド",
  "zh-CN": "品牌",
  "en": "Brand"
 },
 "Brand Story": {
  "ja": "ブランドストーリー",
  "zh-CN": "品牌故事",
  "en": "Brand Story"
 },
 "Collection": {
  "ja": "コレクション",
  "zh-CN": "系列",
  "en": "Collection"
 },
 "Shop": {
  "ja": "ショップ",
  "zh-CN": "商城",
  "en": "Shop"
 },
 "MakeUp": {
  "ja": "メイクアップ",
  "zh-CN": "彩妆",
  "en": "Makeup"
 },
 "Cleansing": {
  "ja": "クレンジング",
  "zh-CN": "清洁",
  "en": "Cleansing"
 },
 "Skincare": {
  "ja": "スキンケア",
  "zh-CN": "护肤",
  "en": "Skincare"
 },
 "Sun": {
  "ja": "日焼け止め",
  "zh-CN": "防晒",
  "en": "Sun care"
 },
 "Suncare": {
  "ja": "サンケア",
  "zh-CN": "防晒护理",
  "en": "Sun care"
 },
 "Lip": {
  "ja": "リップ",
  "zh-CN": "唇部护理",
  "en": "Lip"
 },
 "LIP": {
  "ja": "リップ",
  "zh-CN": "唇部护理",
  "en": "Lip care"
 },
 "Set/Etc": {
  "ja": "セット・その他",
  "zh-CN": "套装及其他",
  "en": "Sets & more"
 },
 "Sale": {
  "ja": "セール",
  "zh-CN": "特惠",
  "en": "Sale"
 },
 "Community": {
  "ja": "コミュニティ",
  "zh-CN": "社区",
  "en": "Community"
 },
 "Promotion": {
  "ja": "プロモーション",
  "zh-CN": "活动",
  "en": "Promotion"
 },
 "1:1 CS": {
  "ja": "お問い合わせ",
  "zh-CN": "一对一客服",
  "en": "Contact us"
 },
 "FAQ / Notice": {
  "ja": "FAQ・お知らせ",
  "zh-CN": "常见问题及公告",
  "en": "FAQ / Notice"
 },
 "FAQ": {
  "ja": "よくある質問",
  "zh-CN": "常见问题",
  "en": "FAQ"
 },
 "Notice": {
  "ja": "お知らせ",
  "zh-CN": "公告",
  "en": "Notice"
 },
 "Review": {
  "ja": "レビュー",
  "zh-CN": "评价",
  "en": "Review"
 },
 "Sign Up": {
  "ja": "会員登録",
  "zh-CN": "注册",
  "en": "Sign Up"
 },
 "Log In": {
  "ja": "ログイン",
  "zh-CN": "登录",
  "en": "Log In"
 },
 "Log in": {
  "ja": "ログイン",
  "zh-CN": "登录",
  "en": "Log in"
 },
 "My Account": {
  "ja": "マイページ",
  "zh-CN": "个人中心",
  "en": "My Account"
 },
 "Account": {
  "ja": "アカウント",
  "zh-CN": "账户",
  "en": "Account"
 },
 "Wishlist": {
  "ja": "お気に入り",
  "zh-CN": "收藏",
  "en": "Wishlist"
 },
 "Customer Center": {
  "ja": "カスタマーサポート",
  "zh-CN": "客户服务",
  "en": "Customer Center"
 },
 "PORTFOLIO PROJECT": {
  "ja": "ポートフォリオ作品",
  "zh-CN": "作品集项目",
  "en": "PORTFOLIO PROJECT"
 },
 "독립적인 웹 디자인 및 퍼블리싱 포트폴리오입니다.": {
  "ja": "独立したWebデザイン・コーディングのポートフォリオ作品です。",
  "zh-CN": "独立制作的网页设计与前端开发作品集。",
  "en": "An independent web design and front-end development portfolio project."
 },
 "TOCOBO 공식 홈페이지가 아닙니다.": {
  "ja": "TOCOBO公式サイトではありません。",
  "zh-CN": "本网站并非TOCOBO官方网站。",
  "en": "This is not the official TOCOBO website."
 },
 "실제 상품 판매, 결제, 배송 및 회원 서비스는 제공하지 않습니다.": {
  "ja": "実際の商品販売・決済・配送・会員サービスは提供していません。",
  "zh-CN": "不提供真实商品销售、支付、配送或会员服务。",
  "en": "No real sales, payments, shipping or membership services are provided."
 },
 "브랜드명 및 제품 이미지의 권리는 원저작권자에게 있습니다.": {
  "ja": "ブランド名および商品画像の権利は各権利者に帰属します。",
  "zh-CN": "品牌名称及产品图片的权利归原权利人所有。",
  "en": "Brand names and product images belong to their respective rights holders."
 },
 "PORTFOLIO DEMO": {
  "ja": "ポートフォリオデモ",
  "zh-CN": "作品集演示",
  "en": "PORTFOLIO DEMO"
 },
 "Design & Publishing Practice": {
  "ja": "デザイン・コーディング制作",
  "zh-CN": "网页设计与前端开发练习",
  "en": "Design & Publishing Practice"
 },
 "비상업적 포트폴리오용 데모 웹사이트": {
  "ja": "非商用ポートフォリオ用デモサイト",
  "zh-CN": "非商业作品集演示网站",
  "en": "Non-commercial portfolio demo website"
 },
 "DEMO CONTACT": {
  "ja": "お問い合わせデモ",
  "zh-CN": "联系表单演示",
  "en": "DEMO CONTACT"
 },
 "문의 양식 체험": {
  "ja": "お問い合わせフォーム体験",
  "zh-CN": "体验联系表单",
  "en": "Try the contact form"
 },
 "실제 고객센터가 운영되지 않습니다.": {
  "ja": "実際のカスタマーサポートは提供していません。",
  "zh-CN": "本网站不提供真实客服服务。",
  "en": "No real customer support is available."
 },
 "문의는 입력값 검사만 진행하며 메시지를 전송하지 않습니다.": {
  "ja": "入力内容の確認のみ行い、メッセージは送信されません。",
  "zh-CN": "仅验证表单输入，不会发送消息。",
  "en": "The form validates input only; no message is sent."
 },
 "Call To Us": {
  "ja": "電話でのお問い合わせ",
  "zh-CN": "电话咨询",
  "en": "Call us"
 },
 "Write To US": {
  "ja": "メールでのお問い合わせ",
  "zh-CN": "邮件咨询",
  "en": "Write to us"
 },
 "Home": {
  "ja": "ホーム",
  "zh-CN": "首页",
  "en": "Home"
 },
 "Contact": {
  "ja": "お問い合わせ",
  "zh-CN": "联系我们",
  "en": "Contact"
 },
 "현재 위치": {
  "ja": "現在の位置",
  "zh-CN": "当前位置",
  "en": "Current location"
 },
 "NEW! Glow Skin": {
  "ja": "NEW! ツヤ肌",
  "zh-CN": "全新！水光肌",
  "en": "NEW! Glow Skin"
 },
 "Apple Cushion": {
  "ja": "アップルクッション",
  "zh-CN": "苹果气垫",
  "en": "Apple Cushion"
 },
 "생기 넘치는 사과처럼 빛나는 애플광 쿠션": {
  "ja": "みずみずしいリンゴのように輝くアップルクッション",
  "zh-CN": "如鲜活苹果般闪耀的水光气垫",
  "en": "A dewy cushion for a fresh, apple-like glow"
 },
 "애플광 쿠션 보러가기": {
  "ja": "アップルクッションを見る",
  "zh-CN": "查看苹果气垫",
  "en": "Explore Apple Cushion"
 },
 "Juicy Berry": {
  "ja": "ジューシーベリー",
  "zh-CN": "鲜莓果",
  "en": "Juicy Berry"
 },
 "Plumping Lip Oil": {
  "ja": "プランピングリップオイル",
  "zh-CN": "丰盈唇油",
  "en": "Plumping Lip Oil"
 },
 "Cica Calming": {
  "ja": "シカカーミング",
  "zh-CN": "积雪草舒缓",
  "en": "Cica Calming"
 },
 "Vegan": {
  "ja": "ヴィーガン",
  "zh-CN": "纯素",
  "en": "Vegan"
 },
 "Sun Care Duo": {
  "ja": "サンケアデュオ",
  "zh-CN": "防晒双件套",
  "en": "Sun Care Duo"
 },
 "립 오일 보러가기": {
  "ja": "リップオイルを見る",
  "zh-CN": "查看唇油",
  "en": "Explore Lip Oil"
 },
 "시카 카밍 스킨케어": {
  "ja": "シカカーミングスキンケア",
  "zh-CN": "积雪草舒缓护肤",
  "en": "Cica calming skincare"
 },
 "시카 카밍 세럼 보러가기": {
  "ja": "シカセラムを見る",
  "zh-CN": "查看积雪草精华",
  "en": "Explore Cica Serum"
 },
 "선케어 보러가기": {
  "ja": "サンケアを見る",
  "zh-CN": "查看防晒护理",
  "en": "Explore Sun Care"
 },
 "메인 프로모션": {
  "ja": "メインプロモーション",
  "zh-CN": "首页活动",
  "en": "Main promotion"
 },
 "애플광 쿠션 메인 캠페인": {
  "ja": "アップルクッションキャンペーン",
  "zh-CN": "苹果气垫主视觉",
  "en": "Apple Cushion campaign"
 },
 "이전 배너": {
  "ja": "前のバナー",
  "zh-CN": "上一张横幅",
  "en": "Previous banner"
 },
 "다음 배너": {
  "ja": "次のバナー",
  "zh-CN": "下一张横幅",
  "en": "Next banner"
 },
 "자동 재생 일시정지": {
  "ja": "自動再生を一時停止",
  "zh-CN": "暂停自动播放",
  "en": "Pause autoplay"
 },
 "자동 재생 시작": {
  "ja": "自動再生を開始",
  "zh-CN": "开始自动播放",
  "en": "Start autoplay"
 },
 "자동 재생 제어": {
  "ja": "自動再生コントロール",
  "zh-CN": "自动播放控制",
  "en": "Autoplay controls"
 },
 "View All": {
  "ja": "すべて見る",
  "zh-CN": "查看全部",
  "en": "View All"
 },
 "View All Products": {
  "ja": "すべての商品を見る",
  "zh-CN": "查看全部商品",
  "en": "View All Products"
 },
 "토코보 멤버십 회원 샘플링 이벤트": {
  "ja": "TOCOBO会員向けサンプリングイベント",
  "zh-CN": "TOCOBO会员试用活动",
  "en": "TOCOBO membership sampling event"
 },
 "MEMBERSHIP": {
  "ja": "メンバーシップ",
  "zh-CN": "会员",
  "en": "MEMBERSHIP"
 },
 "PROMOTION": {
  "ja": "プロモーション",
  "zh-CN": "专享活动",
  "en": "PROMOTION"
 },
 "2025.1.1 (WED) ~ 2025.12.31 (WED)": {
  "ja": "2025.1.1（水）〜2025.12.31（水）",
  "zh-CN": "2025.1.1（周三）至2025.12.31（周三）",
  "en": "2025.1.1 (WED) ~ 2025.12.31 (WED)"
 },
 "토코보 스타터 키트 구성": {
  "ja": "TOCOBOスターターキットの内容",
  "zh-CN": "TOCOBO入门套装内容",
  "en": "TOCOBO starter kit contents"
 },
 "토코보 스타터 키트 신청하기": {
  "ja": "スターターキットを申し込む",
  "zh-CN": "申请TOCOBO入门套装",
  "en": "Request a starter kit"
 },
 "FREE DELIVERY 토코보 공식몰에서는 단 하나만 구매해도 무료배송": {
  "ja": "送料無料・1点から送料無料",
  "zh-CN": "免运费・单件也免邮",
  "en": "FREE DELIVERY — free shipping even for one item"
 },
 "TOCOBO EXCLUSIVE BENEFIT 신규 가입 회원 할인 및 무료배송 혜택": {
  "ja": "新規会員限定・割引と送料無料",
  "zh-CN": "新会员专享折扣及免运费",
  "en": "TOCOBO EXCLUSIVE BENEFIT — new member discounts and free shipping"
 },
 "FREE DELIVERY": {
  "ja": "送料無料",
  "zh-CN": "免运费",
  "en": "FREE DELIVERY"
 },
 "단 하나만 구매해도 무료배송": {
  "ja": "1点から送料無料",
  "zh-CN": "单件也免邮",
  "en": "Free shipping even for one item"
 },
 "TOCOBO EXCLUSIVE BENEFIT": {
  "ja": "TOCOBO会員限定特典",
  "zh-CN": "TOCOBO专享福利",
  "en": "TOCOBO EXCLUSIVE BENEFIT"
 },
 "신규 가입 회원 할인 및 무료배송 혜택": {
  "ja": "新規会員限定の割引と送料無料",
  "zh-CN": "新会员专享折扣及免运费",
  "en": "New member discounts and free shipping"
 },
 "Suncare 다음 상품": {
  "ja": "サンケアの次の商品",
  "zh-CN": "下一组防晒商品",
  "en": "Next sun care products"
 },
 "Suncare 이전 상품": {
  "ja": "サンケアの前の商品",
  "zh-CN": "上一组防晒商品",
  "en": "Previous sun care products"
 },
 "LIP 다음 상품": {
  "ja": "リップの次の商品",
  "zh-CN": "下一组唇部商品",
  "en": "Next lip products"
 },
 "LIP 이전 상품": {
  "ja": "リップの前の商品",
  "zh-CN": "上一组唇部商品",
  "en": "Previous lip products"
 },
 "멤버십 혜택": {
  "ja": "会員特典",
  "zh-CN": "会员福利",
  "en": "Membership benefits"
 },
 "MEMBERSHIP COUPON": {
  "ja": "会員クーポン",
  "zh-CN": "会员优惠券",
  "en": "MEMBERSHIP COUPON"
 },
 "MEMBERSHIP POINT": {
  "ja": "会員ポイント",
  "zh-CN": "会员积分",
  "en": "MEMBERSHIP POINT"
 },
 "토코보가 처음인 당신을 위한 쿠폰 혜택": {
  "ja": "TOCOBOが初めての方へのクーポン特典",
  "zh-CN": "为初次体验TOCOBO的您准备的优惠券",
  "en": "Coupon benefits for new TOCOBO members"
 },
 "토코보가 처음인 당신을 위한 포인트 혜택": {
  "ja": "TOCOBOが初めての方へのポイント特典",
  "zh-CN": "为初次体验TOCOBO的您准备的积分福利",
  "en": "Point benefits for new TOCOBO members"
 },
 "신규회원 웰컴쿠폰": {
  "ja": "新規会員ウェルカムクーポン",
  "zh-CN": "新会员欢迎券",
  "en": "New member welcome coupon"
 },
 "토코보 멤버십 할인쿠폰": {
  "ja": "会員割引クーポン",
  "zh-CN": "会员折扣券",
  "en": "Membership discount coupon"
 },
 "토코보 멤버십 생일쿠폰": {
  "ja": "会員誕生日クーポン",
  "zh-CN": "会员生日券",
  "en": "Membership birthday coupon"
 },
 "신규회원 모두에게 즉시 사용 가능한 쿠폰을 드립니다.": {
  "ja": "新規会員全員にすぐに使えるクーポンをご用意。",
  "zh-CN": "所有新会员均可领取即时使用的优惠券。",
  "en": "All new members receive a coupon ready to use."
 },
 "다양한 할인 혜택으로 즐거운 쇼핑되세요♥": {
  "ja": "お得な特典でショッピングをお楽しみください♥",
  "zh-CN": "愿您享受丰富优惠，购物愉快♥",
  "en": "Enjoy shopping with exclusive savings ♥"
 },
 "회원가입 바로가기": {
  "ja": "会員登録へ",
  "zh-CN": "立即注册",
  "en": "Sign up now"
 },
 "제품 구매 적립금": {
  "ja": "商品購入ポイント",
  "zh-CN": "商品购买积分",
  "en": "Purchase rewards"
 },
 "텍스트 리뷰 적립금": {
  "ja": "テキストレビューポイント",
  "zh-CN": "文字评价积分",
  "en": "Text review rewards"
 },
 "포토 리뷰 적립금": {
  "ja": "写真付きレビューポイント",
  "zh-CN": "图片评价积分",
  "en": "Photo review rewards"
 },
 "토코보 제품을 구매하고 리뷰를 작성해 주시는 분들에게 감사한 마음을 담아": {
  "ja": "TOCOBOの商品をご購入・レビューしてくださった皆様へ感謝を込めて",
  "zh-CN": "感谢购买TOCOBO产品并撰写评价的您",
  "en": "As a thank-you for purchasing and reviewing TOCOBO products,"
 },
 "최대 3,000원의 적립금을 지급해 드려요♥": {
  "ja": "最大3,000ウォン分のポイントをプレゼント♥",
  "zh-CN": "赠送最高3,000韩元的积分♥",
  "en": "Earn up to KRW 3,000 in reward points ♥"
 },
 "마이페이지 바로가기": {
  "ja": "マイページへ",
  "zh-CN": "进入个人中心",
  "en": "Go to my account"
 },
 "All Products": {
  "ja": "すべての商品",
  "zh-CN": "全部商品",
  "en": "All Products"
 },
 "All": {
  "ja": "すべて",
  "zh-CN": "全部",
  "en": "All"
 },
 "Sort": {
  "ja": "並び替え",
  "zh-CN": "排序",
  "en": "Sort"
 },
 "상품 정렬": {
  "ja": "商品を並び替え",
  "zh-CN": "商品排序",
  "en": "Sort products"
 },
 "Featured": {
  "ja": "おすすめ順",
  "zh-CN": "推荐排序",
  "en": "Featured"
 },
 "Price: Low to High": {
  "ja": "価格の安い順",
  "zh-CN": "价格从低到高",
  "en": "Price: Low to High"
 },
 "Price: High to Low": {
  "ja": "価格の高い順",
  "zh-CN": "价格从高到低",
  "en": "Price: High to Low"
 },
 "Name: A–Z": {
  "ja": "名前順（A–Z）",
  "zh-CN": "名称排序（A–Z）",
  "en": "Name: A–Z"
 },
 "Search:": {
  "ja": "検索：",
  "zh-CN": "搜索：",
  "en": "Search:"
 },
 "Search results": {
  "ja": "検索結果",
  "zh-CN": "搜索结果",
  "en": "Search results"
 },
 "View All Results →": {
  "ja": "すべての検索結果を見る →",
  "zh-CN": "查看全部搜索结果 →",
  "en": "View All Results →"
 },
 "상품 검색 추천": {
  "ja": "商品検索候補",
  "zh-CN": "商品搜索建议",
  "en": "Product search suggestions"
 },
 "검색 결과가 없습니다.": {
  "ja": "検索結果がありません。",
  "zh-CN": "未找到相关商品。",
  "en": "No products found."
 },
 "Add To Cart": {
  "ja": "カートに入れる",
  "zh-CN": "加入购物车",
  "en": "Add to cart"
 },
 "View Details": {
  "ja": "商品詳細を見る",
  "zh-CN": "查看详情",
  "en": "View Details"
 },
 "확인": {
  "ja": "確認",
  "zh-CN": "确定",
  "en": "OK"
 },
 "관심 상품에서 제거": {
  "ja": "お気に入りから削除",
  "zh-CN": "取消收藏",
  "en": "Remove from wishlist"
 },
 "관심 상품에 추가": {
  "ja": "お気に入りに追加",
  "zh-CN": "添加至收藏",
  "en": "Add to wishlist"
 },
 "관심 상품 삭제": {
  "ja": "お気に入りを削除",
  "zh-CN": "删除收藏",
  "en": "Remove wishlist item"
 },
 "관심 상품에서 삭제했습니다.": {
  "ja": "お気に入りから削除しました。",
  "zh-CN": "已取消收藏。",
  "en": "Removed from your wishlist."
 },
 "관심 상품에 추가했습니다.": {
  "ja": "お気に入りに追加しました。",
  "zh-CN": "已添加至收藏。",
  "en": "Added to your wishlist."
 },
 "장바구니에 추가했습니다.": {
  "ja": "カートに追加しました。",
  "zh-CN": "已加入购物车。",
  "en": "Added to your bag."
 },
 "장바구니에 추가": {
  "ja": "カートに追加",
  "zh-CN": "加入购物车",
  "en": "Add to bag"
 },
 "상품을 삭제했습니다.": {
  "ja": "商品を削除しました。",
  "zh-CN": "已删除商品。",
  "en": "Item removed."
 },
 "장바구니에 상품을 담아주세요.": {
  "ja": "カートに商品を追加してください。",
  "zh-CN": "请先将商品加入购物车。",
  "en": "Please add an item to your bag."
 },
 "데모 쿠폰 코드를 확인해주세요: TOCOBO3000": {
  "ja": "デモクーポンコードをご確認ください：TOCOBO3000",
  "zh-CN": "请确认演示优惠码：TOCOBO3000",
  "en": "Check the demo coupon code: TOCOBO3000"
 },
 "3,000원 데모 쿠폰이 적용되었습니다.": {
  "ja": "3,000ウォンのデモクーポンを適用しました。",
  "zh-CN": "已使用3,000韩元演示优惠券。",
  "en": "KRW 3,000 demo coupon applied."
 },
 "관심 상품이 없습니다.": {
  "ja": "お気に入りの商品がありません。",
  "zh-CN": "暂无收藏商品。",
  "en": "Your wishlist is empty."
 },
 "Move All To Bag": {
  "ja": "すべてカートへ",
  "zh-CN": "全部加入购物车",
  "en": "Move All To Bag"
 },
 "Just For You": {
  "ja": "あなたへのおすすめ",
  "zh-CN": "为您推荐",
  "en": "Just For You"
 },
 "모든 관심 상품을 장바구니에 담았습니다.": {
  "ja": "お気に入りの商品をすべてカートに追加しました。",
  "zh-CN": "已将全部收藏商品加入购物车。",
  "en": "All wishlist items were added to your bag."
 },
 "Cart": {
  "ja": "カート",
  "zh-CN": "购物车",
  "en": "Cart"
 },
 "Product": {
  "ja": "商品",
  "zh-CN": "商品",
  "en": "Product"
 },
 "Price": {
  "ja": "価格",
  "zh-CN": "价格",
  "en": "Price"
 },
 "Quantity": {
  "ja": "数量",
  "zh-CN": "数量",
  "en": "Quantity"
 },
 "Subtotal": {
  "ja": "小計",
  "zh-CN": "小计",
  "en": "Subtotal"
 },
 "Subtotal:": {
  "ja": "小計：",
  "zh-CN": "小计：",
  "en": "Subtotal:"
 },
 "Shipping:": {
  "ja": "送料：",
  "zh-CN": "运费：",
  "en": "Shipping:"
 },
 "Coupon:": {
  "ja": "クーポン：",
  "zh-CN": "优惠券：",
  "en": "Coupon:"
 },
 "Total:": {
  "ja": "合計：",
  "zh-CN": "合计：",
  "en": "Total:"
 },
 "TOTAL": {
  "ja": "合計",
  "zh-CN": "合计",
  "en": "TOTAL"
 },
 "Total": {
  "ja": "合計",
  "zh-CN": "合计",
  "en": "Total"
 },
 "Free": {
  "ja": "無料",
  "zh-CN": "免费",
  "en": "Free"
 },
 "Return To Shop": {
  "ja": "ショップへ戻る",
  "zh-CN": "返回商城",
  "en": "Return To Shop"
 },
 "Update Cart": {
  "ja": "カートを更新",
  "zh-CN": "更新购物车",
  "en": "Update Cart"
 },
 "Cart Total": {
  "ja": "カート合計",
  "zh-CN": "购物车合计",
  "en": "Cart Total"
 },
 "Proceed to checkout": {
  "ja": "購入手続きへ",
  "zh-CN": "前往结算",
  "en": "Proceed to checkout"
 },
 "Coupon Code": {
  "ja": "クーポンコード",
  "zh-CN": "优惠码",
  "en": "Coupon Code"
 },
 "Apply Coupon": {
  "ja": "クーポンを適用",
  "zh-CN": "使用优惠券",
  "en": "Apply Coupon"
 },
 "Demo coupon: TOCOBO3000": {
  "ja": "デモクーポン：TOCOBO3000",
  "zh-CN": "演示优惠码：TOCOBO3000",
  "en": "Demo coupon: TOCOBO3000"
 },
 "데모 쿠폰 3,000원 적용됨": {
  "ja": "3,000ウォンのデモクーポン適用済み",
  "zh-CN": "已使用3,000韩元演示优惠券",
  "en": "KRW 3,000 demo coupon applied"
 },
 "장바구니가 비어 있습니다.": {
  "ja": "カートが空です。",
  "zh-CN": "购物车为空。",
  "en": "Your bag is empty."
 },
 "장바구니가 업데이트되었습니다.": {
  "ja": "カートを更新しました。",
  "zh-CN": "购物车已更新。",
  "en": "Your bag has been updated."
 },
 "수량": {
  "ja": "数量",
  "zh-CN": "数量",
  "en": "Quantity"
 },
 "수량 감소": {
  "ja": "数量を減らす",
  "zh-CN": "减少数量",
  "en": "Decrease quantity"
 },
 "수량 증가": {
  "ja": "数量を増やす",
  "zh-CN": "增加数量",
  "en": "Increase quantity"
 },
 "삭제": {
  "ja": "削除",
  "zh-CN": "删除",
  "en": "Remove"
 },
 "Shopping Bag": {
  "ja": "ショッピングバッグ",
  "zh-CN": "购物袋",
  "en": "Shopping Bag"
 },
 "장바구니 닫기": {
  "ja": "カートを閉じる",
  "zh-CN": "关闭购物车",
  "en": "Close shopping bag"
 },
 "Remove": {
  "ja": "削除",
  "zh-CN": "删除",
  "en": "Remove"
 },
 "당신에게 어울리는 제품을 찾아보세요.": {
  "ja": "あなたにぴったりの商品を見つけましょう。",
  "zh-CN": "寻找适合您的商品。",
  "en": "Find the products that suit you."
 },
 "무료배송": {
  "ja": "送料無料",
  "zh-CN": "免运费",
  "en": "Free shipping"
 },
 "쿠폰 적용됨": {
  "ja": "クーポン適用済み",
  "zh-CN": "已使用优惠券",
  "en": "Coupon applied"
 },
 "포트폴리오 주문 데모": {
  "ja": "注文デモ（ポートフォリオ）",
  "zh-CN": "作品集下单演示",
  "en": "Portfolio order demo"
 },
 "View Cart": {
  "ja": "カートを見る",
  "zh-CN": "查看购物车",
  "en": "View Cart"
 },
 "Checkout": {
  "ja": "購入手続き",
  "zh-CN": "结算",
  "en": "Checkout"
 },
 "CheckOut": {
  "ja": "購入手続き",
  "zh-CN": "结算",
  "en": "Checkout"
 },
 "Continue Shopping": {
  "ja": "ショッピングを続ける",
  "zh-CN": "继续购物",
  "en": "Continue Shopping"
 },
 "Billing Details": {
  "ja": "ご注文者情報",
  "zh-CN": "账单信息",
  "en": "Billing Details"
 },
 "First Name": {
  "ja": "名",
  "zh-CN": "名字",
  "en": "First Name"
 },
 "Last Name": {
  "ja": "姓",
  "zh-CN": "姓氏",
  "en": "Last Name"
 },
 "Company Name": {
  "ja": "会社名",
  "zh-CN": "公司名称",
  "en": "Company Name"
 },
 "Street Address": {
  "ja": "住所",
  "zh-CN": "街道地址",
  "en": "Street Address"
 },
 "Apartment, floor, etc. (optional)": {
  "ja": "建物名・階など（任意）",
  "zh-CN": "公寓、楼层等（选填）",
  "en": "Apartment, floor, etc. (optional)"
 },
 "Town/City": {
  "ja": "市区町村",
  "zh-CN": "城市",
  "en": "Town/City"
 },
 "Phone Number": {
  "ja": "電話番号",
  "zh-CN": "电话号码",
  "en": "Phone Number"
 },
 "Email Address": {
  "ja": "メールアドレス",
  "zh-CN": "电子邮箱",
  "en": "Email Address"
 },
 "Save this information for faster check-out next time": {
  "ja": "次回の購入手続きのために情報を保存する（デモ）",
  "zh-CN": "保存信息以便下次快速结算（演示）",
  "en": "Save this information for faster check-out next time"
 },
 "포트폴리오용 주문 화면입니다. 실제 결제 및 개인정보 전송·저장은 진행되지 않습니다.": {
  "ja": "ポートフォリオ用の注文画面です。実際の決済や個人情報の送信・保存は行いません。",
  "zh-CN": "本页面仅为作品集订单演示，不会实际支付、传输或保存个人信息。",
  "en": "Portfolio checkout demo. No actual payments or transmission or storage of personal data."
 },
 "주문할 상품이 없습니다.": {
  "ja": "注文する商品がありません。",
  "zh-CN": "没有可下单的商品。",
  "en": "No items to order."
 },
 "Bank": {
  "ja": "銀行振込",
  "zh-CN": "银行转账",
  "en": "Bank"
 },
 "Cash on delivery": {
  "ja": "代金引換",
  "zh-CN": "货到付款",
  "en": "Cash on delivery"
 },
 "Place Order": {
  "ja": "注文する（デモ）",
  "zh-CN": "提交订单（演示）",
  "en": "Place Order"
 },
 "Order Complete": {
  "ja": "注文デモ完了",
  "zh-CN": "订单演示完成",
  "en": "Order Complete"
 },
 "주문 데모가 완료되었습니다.": {
  "ja": "注文デモが完了しました。",
  "zh-CN": "订单演示已完成。",
  "en": "Your demo order is complete."
 },
 "주문 금액:": {
  "ja": "注文金額：",
  "zh-CN": "订单金额：",
  "en": "Order total:"
 },
 "실제 결제·배송은 진행되지 않습니다.": {
  "ja": "実際の決済・配送は行われません。",
  "zh-CN": "不会进行实际支付或配送。",
  "en": "No actual payment or shipping will occur."
 },
 "Product Details": {
  "ja": "商品詳細",
  "zh-CN": "商品详情",
  "en": "Product Details"
 },
 "Toner": {
  "ja": "トナー",
  "zh-CN": "爽肤水",
  "en": "Toner"
 },
 "Balancing Toner": {
  "ja": "バランシングトナー",
  "zh-CN": "平衡爽肤水",
  "en": "Balancing Toner"
 },
 "대표 이미지": {
  "ja": "メイン画像",
  "zh-CN": "主图",
  "en": "Main image"
 },
 "상품 이미지": {
  "ja": "商品画像",
  "zh-CN": "商品图片",
  "en": "Product image"
 },
 "상품 상세": {
  "ja": "商品詳細",
  "zh-CN": "商品详情",
  "en": "Product details"
 },
 "미리보기": {
  "ja": "プレビュー",
  "zh-CN": "预览",
  "en": "Quick view"
 },
 "시원한 쿨링감으로 늘어진 모공의 탄력을 세우고": {
  "ja": "ひんやりとした使用感で毛穴を引き締め、",
  "zh-CN": "清凉触感，帮助紧致松弛毛孔，",
  "en": "A cooling sensation helps refine the appearance of pores,"
 },
 "매끈한 피부결을 선사하는 비타민 모공 수축 토너": {
  "ja": "なめらかな肌へ導くビタミン配合トナー",
  "zh-CN": "维他命毛孔紧致爽肤水，令肌肤平滑细腻。",
  "en": "with a vitamin toner for smoother-looking skin."
 },
 "구매하기": {
  "ja": "購入する",
  "zh-CN": "立即购买",
  "en": "Buy now"
 },
 "▣ Pay": {
  "ja": "▣ 決済",
  "zh-CN": "▣ 支付",
  "en": "▣ Pay"
 },
 "상품정보 제공고시": {
  "ja": "商品情報",
  "zh-CN": "商品信息",
  "en": "Product information"
 },
 "상품명:": {
  "ja": "商品名：",
  "zh-CN": "商品名称：",
  "en": "Product name:"
 },
 "용량: 150ml": {
  "ja": "容量：150ml",
  "zh-CN": "容量：150ml",
  "en": "Volume: 150ml"
 },
 "이 페이지의 정보는 제공된 디자인에 기반한 샘플입니다.": {
  "ja": "このページの情報は提供されたデザインに基づくサンプルです。",
  "zh-CN": "本页信息为基于所提供设计的示例。",
  "en": "This page contains sample information based on the supplied design."
 },
 "배송/교환/반품 안내": {
  "ja": "配送・交換・返品について",
  "zh-CN": "配送、换货与退货说明",
  "en": "Shipping, exchanges & returns"
 },
 "무료배송 디자인 예시입니다. 포트폴리오 사이트로 실제 상품 주문, 배송, 교환 및 반품은 처리되지 않습니다.": {
  "ja": "送料無料のデザイン例です。実際の商品注文・配送・交換・返品は行いません。",
  "zh-CN": "此为免运费设计示例。本作品集网站不处理真实订单、配送、换货或退货。",
  "en": "Free-shipping design example. Actual orders, delivery, exchanges and returns are not processed."
 },
 "Related Item": {
  "ja": "関連商品",
  "zh-CN": "相关商品",
  "en": "Related items"
 },
 "실제 결제 연동은 지원하지 않습니다. 구매하기 버튼으로 장바구니 및 주문 데모를 체험해 주세요.": {
  "ja": "実際の決済には対応していません。「購入する」から注文デモをお試しください。",
  "zh-CN": "不支持实际支付。请点击购买按钮体验购物车和订单演示。",
  "en": "Real payment integration is not available. Use Buy now to try the cart and checkout demo."
 },
 "Zoom": {
  "ja": "拡大",
  "zh-CN": "放大",
  "en": "Zoom"
 },
 "상품 사진 확대": {
  "ja": "商品画像を拡大",
  "zh-CN": "放大商品图片",
  "en": "Enlarge product image"
 },
 "Fill in your info below": {
  "ja": "以下に情報を入力してください",
  "zh-CN": "请填写以下信息",
  "en": "Fill in your info below"
 },
 "Name": {
  "ja": "名前",
  "zh-CN": "姓名",
  "en": "Name"
 },
 "Email or Phone Number": {
  "ja": "メールアドレスまたは電話番号",
  "zh-CN": "电子邮箱或手机号码",
  "en": "Email or Phone Number"
 },
 "Password": {
  "ja": "パスワード",
  "zh-CN": "密码",
  "en": "Password"
 },
 "Create Account": {
  "ja": "アカウントを作成",
  "zh-CN": "创建账户",
  "en": "Create Account"
 },
 "Sign up with Google": {
  "ja": "Googleで登録",
  "zh-CN": "使用Google注册",
  "en": "Sign up with Google"
 },
 "Already have account?": {
  "ja": "すでにアカウントをお持ちですか？",
  "zh-CN": "已有账户？",
  "en": "Already have an account?"
 },
 "Log in to Shine": {
  "ja": "ログインして輝く毎日へ",
  "zh-CN": "登录，绽放光彩",
  "en": "Log in to Shine"
 },
 "Forget Password?": {
  "ja": "パスワードをお忘れですか？",
  "zh-CN": "忘记密码？",
  "en": "Forgot password?"
 },
 "New to TOCOBO?": {
  "ja": "TOCOBOは初めてですか？",
  "zh-CN": "首次使用TOCOBO？",
  "en": "New to TOCOBO?"
 },
 "Juicy Berry 브랜드 캠페인": {
  "ja": "Juicy Berry ブランドキャンペーン",
  "zh-CN": "Juicy Berry 品牌宣传",
  "en": "Juicy Berry brand campaign"
 },
 "Juicy Berry 립 오일 브랜드 캠페인": {
  "ja": "Juicy Berry リップオイルキャンペーン",
  "zh-CN": "Juicy Berry 唇油宣传",
  "en": "Juicy Berry lip oil campaign"
 },
 "비밀번호 보기": {
  "ja": "パスワードを表示",
  "zh-CN": "显示密码",
  "en": "Show password"
 },
 "비밀번호 숨기기": {
  "ja": "パスワードを非表示",
  "zh-CN": "隐藏密码",
  "en": "Hide password"
 },
 "이름을 입력해 주세요.": {
  "ja": "名前を入力してください。",
  "zh-CN": "请输入姓名。",
  "en": "Please enter your name."
 },
 "올바른 이메일 또는 전화번호를 입력해 주세요.": {
  "ja": "有効なメールアドレスまたは電話番号を入力してください。",
  "zh-CN": "请输入有效的电子邮箱或电话号码。",
  "en": "Please enter a valid email or phone number."
 },
 "비밀번호를 8자 이상 입력해 주세요.": {
  "ja": "パスワードは8文字以上で入力してください。",
  "zh-CN": "请输入至少8位字符的密码。",
  "en": "Please enter a password of at least 8 characters."
 },
 "Welcome to TOCOBO!": {
  "ja": "TOCOBOへようこそ！",
  "zh-CN": "欢迎来到TOCOBO！",
  "en": "Welcome to TOCOBO!"
 },
 "회원가입 입력값 검사를 완료했습니다. 실제 계정은 생성되지 않습니다.": {
  "ja": "登録フォームの確認が完了しました。実際のアカウントは作成されません。",
  "zh-CN": "注册表单验证已完成，不会创建真实账户。",
  "en": "Sign-up validation is complete. No real account is created."
 },
 "Google 계정 연동은 포트폴리오 범위에서 제외되었습니다. 일반 회원가입 화면을 이용해 주세요.": {
  "ja": "Googleアカウント連携はデモ対象外です。通常の登録画面をご利用ください。",
  "zh-CN": "Google账户连接不属于本演示范围，请使用普通注册页面。",
  "en": "Google account integration is outside the portfolio scope. Please use the regular sign-up form."
 },
 "이메일 또는 전화번호를 입력해 주세요.": {
  "ja": "メールアドレスまたは電話番号を入力してください。",
  "zh-CN": "请输入电子邮箱或电话号码。",
  "en": "Please enter your email or phone number."
 },
 "Reset Password": {
  "ja": "パスワードを再設定",
  "zh-CN": "重置密码",
  "en": "Reset Password"
 },
 "입력 확인 완료": {
  "ja": "入力確認完了",
  "zh-CN": "输入验证完成",
  "en": "Input validated"
 },
 "데모 사이트이므로 실제 비밀번호 재설정 메일이나 문자는 전송하지 않습니다.": {
  "ja": "デモサイトのため、実際の再設定メールやSMSは送信しません。",
  "zh-CN": "本网站为演示站，不会发送真实的密码重置邮件或短信。",
  "en": "This demo does not send password reset emails or SMS messages."
 },
 "Hello♥ We are TOCOBO!": {
  "ja": "こんにちは♥ TOCOBOです！",
  "zh-CN": "您好♥ 我们是TOCOBO！",
  "en": "Hello♥ We are TOCOBO!"
 },
 "Manage My Account": {
  "ja": "アカウント管理",
  "zh-CN": "管理我的账户",
  "en": "Manage My Account"
 },
 "My Profile": {
  "ja": "プロフィール",
  "zh-CN": "个人资料",
  "en": "My Profile"
 },
 "Address Book": {
  "ja": "住所録",
  "zh-CN": "地址簿",
  "en": "Address Book"
 },
 "My Payment Options": {
  "ja": "支払い方法",
  "zh-CN": "支付方式",
  "en": "My Payment Options"
 },
 "My Orders": {
  "ja": "注文履歴",
  "zh-CN": "我的订单",
  "en": "My Orders"
 },
 "My Returns": {
  "ja": "返品履歴",
  "zh-CN": "我的退货",
  "en": "My Returns"
 },
 "My Cancellations": {
  "ja": "キャンセル履歴",
  "zh-CN": "我的取消订单",
  "en": "My Cancellations"
 },
 "My Wishlist": {
  "ja": "お気に入り",
  "zh-CN": "我的收藏",
  "en": "My Wishlist"
 },
 "Log Out": {
  "ja": "ログアウト",
  "zh-CN": "退出登录",
  "en": "Log Out"
 },
 "Edit Your Profile": {
  "ja": "プロフィールを編集",
  "zh-CN": "编辑个人资料",
  "en": "Edit Your Profile"
 },
 "Email": {
  "ja": "メールアドレス",
  "zh-CN": "电子邮箱",
  "en": "Email"
 },
 "Address": {
  "ja": "住所",
  "zh-CN": "地址",
  "en": "Address"
 },
 "Password Changes": {
  "ja": "パスワード変更",
  "zh-CN": "修改密码",
  "en": "Password Changes"
 },
 "Current Password": {
  "ja": "現在のパスワード",
  "zh-CN": "当前密码",
  "en": "Current Password"
 },
 "New Password": {
  "ja": "新しいパスワード",
  "zh-CN": "新密码",
  "en": "New Password"
 },
 "Confirm New Password": {
  "ja": "新しいパスワードを確認",
  "zh-CN": "确认新密码",
  "en": "Confirm New Password"
 },
 "Cancel": {
  "ja": "キャンセル",
  "zh-CN": "取消",
  "en": "Cancel"
 },
 "Save Changes": {
  "ja": "変更を保存",
  "zh-CN": "保存修改",
  "en": "Save Changes"
 },
 "현재 비밀번호를 입력해 주세요.": {
  "ja": "現在のパスワードを入力してください。",
  "zh-CN": "请输入当前密码。",
  "en": "Please enter your current password."
 },
 "새 비밀번호는 8자 이상 입력해 주세요.": {
  "ja": "新しいパスワードは8文字以上で入力してください。",
  "zh-CN": "新密码至少需要8位字符。",
  "en": "Enter a new password of at least 8 characters."
 },
 "새 비밀번호가 일치하지 않습니다.": {
  "ja": "新しいパスワードが一致しません。",
  "zh-CN": "两次输入的新密码不一致。",
  "en": "The new passwords do not match."
 },
 "입력값 검사를 완료했습니다. 실제 회원 정보 또는 비밀번호는 변경되지 않습니다.": {
  "ja": "入力確認が完了しました。実際の会員情報やパスワードは変更されません。",
  "zh-CN": "输入验证已完成，不会修改真实会员信息或密码。",
  "en": "Input validation is complete. No actual profile or password is changed."
 },
 "주소 입력은 My Profile에서 확인해 주세요. 실제 주소록은 저장하지 않습니다.": {
  "ja": "住所入力はプロフィールから確認できます。実際の住所録は保存しません。",
  "zh-CN": "请在个人资料中体验地址输入，不会保存真实地址簿。",
  "en": "Try address input in My Profile. No real address book is saved."
 },
 "포트폴리오 데모에서는 실제 결제 정보 및 주문 이력을 조회하지 않습니다.": {
  "ja": "ポートフォリオデモでは実際の決済情報・注文履歴を取得しません。",
  "zh-CN": "本作品集演示不查询真实支付信息或订单历史。",
  "en": "The portfolio demo does not retrieve real payment information or order history."
 },
 "Your Name": {
  "ja": "お名前",
  "zh-CN": "您的姓名",
  "en": "Your Name"
 },
 "Your Name *": {
  "ja": "お名前 *",
  "zh-CN": "您的姓名 *",
  "en": "Your Name *"
 },
 "Your Email": {
  "ja": "メールアドレス",
  "zh-CN": "您的邮箱",
  "en": "Your Email"
 },
 "Your Email *": {
  "ja": "メールアドレス *",
  "zh-CN": "您的邮箱 *",
  "en": "Your Email *"
 },
 "Your Phone": {
  "ja": "電話番号",
  "zh-CN": "您的电话",
  "en": "Your Phone"
 },
 "Your Phone *": {
  "ja": "電話番号 *",
  "zh-CN": "您的电话 *",
  "en": "Your Phone *"
 },
 "Your Message": {
  "ja": "お問い合わせ内容",
  "zh-CN": "您的留言",
  "en": "Your Message"
 },
 "Send Message": {
  "ja": "送信（デモ）",
  "zh-CN": "发送留言（演示）",
  "en": "Send Message"
 },
 "이름과 문의 내용을 입력해 주세요.": {
  "ja": "お名前とお問い合わせ内容を入力してください。",
  "zh-CN": "请输入姓名和留言内容。",
  "en": "Please enter your name and message."
 },
 "Thank you!": {
  "ja": "ありがとうございます！",
  "zh-CN": "谢谢！",
  "en": "Thank you!"
 },
 "문의 양식 입력을 확인했습니다. 데모 사이트이므로 실제 메시지는 전송되지 않습니다.": {
  "ja": "フォームの入力を確認しました。デモサイトのため実際のメッセージは送信されません。",
  "zh-CN": "已验证联系表单输入。此为演示站，不会发送真实消息。",
  "en": "Your form has been validated. No real message is sent from this demo."
 },
 "Follow Your": {
  "ja": "あなたの",
  "zh-CN": "追随你的",
  "en": "Follow Your"
 },
 "Intuition": {
  "ja": "直感を信じて",
  "zh-CN": "直觉",
  "en": "Intuition"
 },
 "통찰력을 바탕으로 명료한 제품을 만듭니다": {
  "ja": "洞察をもとに、明快な製品をつくります。",
  "zh-CN": "以洞察力为基础，打造简明的产品。",
  "en": "We create clear, considered products based on insight."
 },
 "토코보의 가치": {
  "ja": "TOCOBOの価値観",
  "zh-CN": "TOCOBO的价值观",
  "en": "TOCOBO values"
 },
 "Healthy": {
  "ja": "健やかな",
  "zh-CN": "健康",
  "en": "Healthy"
 },
 "Beauty": {
  "ja": "美しさ",
  "zh-CN": "之美",
  "en": "Beauty"
 },
 "건강한 아름다움": {
  "ja": "健やかな美しさ",
  "zh-CN": "健康之美",
  "en": "Healthy beauty"
 },
 "맑고 투명하게 빛나는 피부 본연의": {
  "ja": "澄んだ輝きを放つ肌本来の",
  "zh-CN": "追求肌肤本来的清澈光泽，",
  "en": "We pursue the natural radiance of clear skin"
 },
 "건강한 아름다움을 추구합니다.": {
  "ja": "健やかな美しさを追求します。",
  "zh-CN": "以及健康之美。",
  "en": "and healthy beauty."
 },
 "Slow Aging": {
  "ja": "スローエイジング",
  "zh-CN": "慢龄护理",
  "en": "Slow Aging"
 },
 "슬로우 에이징": {
  "ja": "スローエイジング",
  "zh-CN": "慢龄护理",
  "en": "Slow aging"
 },
 "아름다움을 유지할 수 있도록": {
  "ja": "美しさを保てるように",
  "zh-CN": "为延续肌肤之美，",
  "en": "To help maintain beauty,"
 },
 "기능성 제품을 제안합니다.": {
  "ja": "機能性のある製品を提案します。",
  "zh-CN": "提供功能性护理产品。",
  "en": "we offer functional skincare products."
 },
 "Clarity": {
  "ja": "明快さ",
  "zh-CN": "简明",
  "en": "Clarity"
 },
 "명료성": {
  "ja": "明快さ",
  "zh-CN": "简明",
  "en": "Clarity"
 },
 "한눈에 좋은 제품을 파악할 수 있도록": {
  "ja": "ひと目で良い製品だとわかるように",
  "zh-CN": "让优质产品一目了然，",
  "en": "So good products can be understood at a glance,"
 },
 "직관적이고 명료하게 기획합니다.": {
  "ja": "直感的で明快な製品を企画します。",
  "zh-CN": "坚持直观、简明的设计理念。",
  "en": "we design with intuition and clarity."
 },
 "Philosophy": {
  "ja": "フィロソフィー",
  "zh-CN": "品牌理念",
  "en": "Philosophy"
 },
 "토코보는 본질을 중시하며, 직관을 바탕으로 만든 브랜드 입니다.": {
  "ja": "TOCOBOは本質を大切にし、直感をもとに生まれたブランドです。",
  "zh-CN": "TOCOBO重视本质，是基于直觉创立的品牌。",
  "en": "TOCOBO is a brand built on intuition and a focus on essentials."
 },
 "당신은 직감적으로 좋은 제품을 알아봅니다.": {
  "ja": "あなたは直感で良い製品を見分けます。",
  "zh-CN": "您能够凭直觉识别优质产品。",
  "en": "You instinctively recognize good products."
 },
 "토코보 팀의 뷰티 인사이트는 과거부터 현재까지 계속 업데이트되고 있으며": {
  "ja": "TOCOBOチームの美容への洞察は常に進化し続け、",
  "zh-CN": "TOCOBO团队持续更新对美的洞察，",
  "en": "The TOCOBO team's beauty insights continue to evolve,"
 },
 "전 제품에는 아름다움에 대한 통찰이 담겨있습니다.": {
  "ja": "すべての製品に美しさへの洞察が込められています。",
  "zh-CN": "所有产品都蕴含对美的理解。",
  "en": "and each product reflects our understanding of beauty."
 },
 "주문·배송·반품 관련 문의는 Contact 페이지에서 확인할 수 있습니다. 실제 구매는 진행되지 않는 데모 사이트입니다.": {
  "ja": "注文・配送・返品の案内はお問い合わせページをご覧ください。実際の購入はできないデモサイトです。",
  "zh-CN": "有关订单、配送及退货的说明请查看联系页面。本网站为演示站，不支持实际购买。",
  "en": "See the Contact page for order, shipping and return guidance. This demo does not process real purchases."
 },
 "이 사이트는 제공된 디자인을 기반으로 만든 포트폴리오입니다. 실제 판매·배송 이벤트는 운영되지 않습니다.": {
  "ja": "提供されたデザインをもとに制作したポートフォリオです。実際の販売・配送イベントは行っていません。",
  "zh-CN": "本网站为基于所提供设计制作的作品集，不举办实际销售或配送活动。",
  "en": "This portfolio is based on the supplied design. No actual sales or shipping promotions are operated."
 },
 "상품 카드의 리뷰 수와 평점은 제공된 디자인의 샘플 데이터입니다. 실제 리뷰 등록은 지원하지 않습니다.": {
  "ja": "レビュー数・評価はデザインのサンプルデータです。実際のレビュー投稿には対応していません。",
  "zh-CN": "商品评价数量及评分为设计示例数据，不支持实际发布评价。",
  "en": "Review counts and ratings are sample design data. Real review submissions are not supported."
 },
 "애플 듀이 핏 쿠션 기획 (본품+리필)": {
  "ja": "アップルデューイフィットクッション（本体＋リフィル）",
  "zh-CN": "苹果水光贴肤气垫（正装＋替换芯）",
  "en": "Apple Dewy Fit Cushion (with refill)"
 },
 "애플 듀이 핏 쿠션": {
  "ja": "アップルデューイフィットクッション",
  "zh-CN": "苹果水光贴肤气垫",
  "en": "Apple Dewy Fit Cushion"
 },
 "바이오 워터리 선 크림": {
  "ja": "バイオウォータリーサンクリーム",
  "zh-CN": "生物水感防晒霜",
  "en": "Bio Watery Sun Cream"
 },
 "토너 디럭스 미니 듀오": {
  "ja": "トナーデラックスミニデュオ",
  "zh-CN": "爽肤水迷你双件套",
  "en": "Toner Deluxe Mini Duo"
 },
 "비건 선케어 듀오": {
  "ja": "ヴィーガンサンケアデュオ",
  "zh-CN": "纯素防晒双件套",
  "en": "Vegan Sun Care Duo"
 },
 "시카 카밍 선세럼": {
  "ja": "シカカーミングサンセラム",
  "zh-CN": "积雪草舒缓防晒精华",
  "en": "Cica Calming Sun Serum"
 },
 "비타 에어리 선 프라이머": {
  "ja": "ビタエアリーサンプライマー",
  "zh-CN": "维他轻盈防晒妆前乳",
  "en": "Vita Airy Sun Primer"
 },
 "비타 톤업 선 크림": {
  "ja": "ビタトーンアップサンクリーム",
  "zh-CN": "维他提亮防晒霜",
  "en": "Vita Tone Up Sun Cream"
 },
 "오버나이트 비건 립 마스크 듀오": {
  "ja": "オーバーナイトヴィーガンリップマスクデュオ",
  "zh-CN": "纯素夜间唇膜双件套",
  "en": "Overnight Vegan Lip Mask Duo"
 },
 "쥬시 베리 플럼핑 립 오일": {
  "ja": "ジューシーベリープランピングリップオイル",
  "zh-CN": "鲜莓丰盈唇油",
  "en": "Juicy Berry Plumping Lip Oil"
 },
 "파우더 크림 립밤": {
  "ja": "パウダークリームリップバーム",
  "zh-CN": "柔雾奶油润唇膏",
  "en": "Powder Cream Lip Balm"
 },
 "립밤 컬렉션 트리오": {
  "ja": "リップバームコレクショントリオ",
  "zh-CN": "润唇膏系列三件套",
  "en": "Lip Balm Collection Trio"
 },
 "시카 카밍 아쿠아 토너": {
  "ja": "シカカーミングアクアトナー",
  "zh-CN": "积雪草舒缓水润爽肤水",
  "en": "Cica Calming Aqua Toner"
 },
 "시카 카밍 세럼": {
  "ja": "シカカーミングセラム",
  "zh-CN": "积雪草舒缓精华",
  "en": "Cica Calming Serum"
 },
 "시카 카밍 젤 크림": {
  "ja": "シカカーミングジェルクリーム",
  "zh-CN": "积雪草舒缓凝胶面霜",
  "en": "Cica Calming Gel Cream"
 },
 "시카 카밍 아쿠아 패드": {
  "ja": "シカカーミングアクアパッド",
  "zh-CN": "积雪草舒缓水润棉片",
  "en": "Cica Calming Aqua Pad"
 },
 "멀티 세라마이드 크림": {
  "ja": "マルチセラミドクリーム",
  "zh-CN": "多重神经酰胺面霜",
  "en": "Multi Ceramide Cream"
 },
 "비피다 바이옴 에센스": {
  "ja": "ビフィダバイオームエッセンス",
  "zh-CN": "二裂酵母微生态精华",
  "en": "Bifida Biome Essence"
 },
 "비타 베리 포어 토너": {
  "ja": "ビタベリーポアトナー",
  "zh-CN": "维他莓果毛孔爽肤水",
  "en": "Vita Berry Pore Toner"
 },
 "콜라겐 브라이트닝 아이 크림": {
  "ja": "コラーゲンブライトニングアイクリーム",
  "zh-CN": "胶原蛋白焕亮眼霜",
  "en": "Collagen Brightening Eye Cream"
 },
 "시카 카밍 파우더 워시": {
  "ja": "シカカーミングパウダーウォッシュ",
  "zh-CN": "积雪草舒缓洁面粉",
  "en": "Cica Calming Powder Wash"
 },
 "코코넛 클레이 클렌징 폼": {
  "ja": "ココナッツクレイクレンジングフォーム",
  "zh-CN": "椰子泥洁面泡沫",
  "en": "Coconut Clay Cleansing Foam"
 },
 "칼라민 포어 컨트롤 클렌징 오일": {
  "ja": "カラミンポアコントロールクレンジングオイル",
  "zh-CN": "炉甘石净澈卸妆油",
  "en": "Calamine Pore Control Cleansing Oil"
 },
 "아하 바하 레몬 토너": {
  "ja": "AHA BHA レモントナー",
  "zh-CN": "AHA BHA 柠檬爽肤水",
  "en": "AHA BHA Lemon Toner"
 },
 "글로우 & 모이스트 트리오": {
  "ja": "グロウ＆モイストトリオ",
  "zh-CN": "焕亮保湿三件套",
  "en": "Glow & Moist Trio"
 },
 "시카 카밍 트래블 키트": {
  "ja": "シカカーミングトラベルキット",
  "zh-CN": "积雪草舒缓旅行套装",
  "en": "Cica Calming Travel Kit"
 },
 "Follow Your Intuition Hello": {
  "ja": "直感を信じて こんにちは",
  "zh-CN": "追随直觉 您好",
  "en": "Follow Your Intuition Hello"
 },
 "We are TOCOBO!": {
  "ja": "TOCOBOです！",
  "zh-CN": "我们是TOCOBO！",
  "en": "We are TOCOBO!"
 },
 "Follow Your Intuition Hello We are TOCOBO!": {
  "ja": "直感を信じて こんにちは、TOCOBOです！",
  "zh-CN": "追随直觉 您好，我们是TOCOBO！",
  "en": "Follow Your Intuition Hello We are TOCOBO!"
 },
 "국가 및 언어": {
  "ja": "国・言語",
  "zh-CN": "国家及语言",
  "en": "Country and language"
 },
 "PORTFOLIO / NON-COMMERCIAL DEMO": {
  "ja": "ポートフォリオ / 非商用デモ",
  "zh-CN": "作品集 / 非商业演示",
  "en": "PORTFOLIO / NON-COMMERCIAL DEMO"
 },
 "2025년 프로모션 디자인 예시": {
  "ja": "2025年のプロモーションデザイン例",
  "zh-CN": "2025年活动设计示例",
  "en": "2025 promotion design example"
 }
};
Object.assign(TOCOBO_TRANSLATIONS, {
 "TOCOBO 디자인 프로토타입 기반 포트폴리오 쇼핑몰 데모": {ja:"TOCOBOデザインプロトタイプをもとにしたポートフォリオ用ショップデモ", "zh-CN":"基于TOCOBO设计原型的作品集商城演示", en:"Portfolio shopping demo based on a TOCOBO design prototype"},
 "Hello ♥ We are TOCOBO!":{ja:"こんにちは ♥ TOCOBOです！","zh-CN":"您好 ♥ 我们是TOCOBO！",en:"Hello ♥ We are TOCOBO!"},
 "Follow Your Intuition Hello ♥ We are TOCOBO!":{ja:"直感を信じて こんにちは ♥ TOCOBOです！","zh-CN":"追随直觉 您好 ♥ 我们是TOCOBO！",en:"Follow Your Intuition Hello ♥ We are TOCOBO!"}
});
const TOCOBO_LANG_KEY='tocobo_demo_locale';
function initialLocale(){try{const q=new URLSearchParams(location.search).get('lang');if(TOCOBO_LOCALES.includes(q))return q;const s=localStorage.getItem(TOCOBO_LANG_KEY);return TOCOBO_LOCALES.includes(s)?s:'ko'}catch{return 'ko'}}
let tocoboLocale=initialLocale();
function dictionaryText(text,lang){return Object.hasOwn(TOCOBO_TRANSLATIONS,text)?TOCOBO_TRANSLATIONS[text][lang]||text:text}
// Dynamic strings preserve quantities, prices, and the visitor's search query.
function translateText(raw,lang=tocoboLocale){
 if(lang==='ko'||!raw||!raw.trim())return raw;
 const ws=raw.match(/^(\s*)([\s\S]*?)(\s*)$/),s=ws[2];let out=dictionaryText(s,lang);const tr=t=>dictionaryText(t,lang);
 if(out===s){let m;
  if((m=s.match(/^([−-]?)([\d,]+)(?:원|won)$/i)))out=(m[1]||'')+(lang==='en'?'KRW '+m[2]:m[2]+(lang==='ja'?'ウォン':'韩元'));
  else if((m=s.match(/^(\d+) Products$/)))out=lang==='ja'?m[1]+'件の商品':lang==='zh-CN'?m[1]+' 件商品':s;
  else if((m=s.match(/^Search:\s*(.*)$/)))out=tr('Search:')+' '+m[1];
  else if((m=s.match(/^Search results\s*·\s*(\d+)$/)))out=tr('Search results')+' · '+m[1];
  else if((m=s.match(/^Wishlist\s*\($/)))out=tr('Wishlist')+' (';
  else if((m=s.match(/^평점\s*(.+)$/)))out=(lang==='ja'?'評価 ':lang==='zh-CN'?'评分 ':'Rating ')+m[1];
  else if((m=s.match(/^(상품 이미지|수량)\s+(\d+)$/)))out=tr(m[1])+' '+m[2];
  else if((m=s.match(/^(상품명:|주문 금액:)\s*(.+)$/)))out=tr(m[1])+' '+translateText(m[2],lang);
  else if((m=s.match(/^(.+?)\s+(상품 상세|미리보기|수량 감소|수량 증가|삭제|장바구니에 추가)$/)))out=tr(m[1])+' '+tr(m[2]);
  else if((m=s.match(/^(.+?)(\s*×\s*\d+|\s*·\s*TOCOBO)$/)))out=tr(m[1])+m[2];
  else if(s.includes(' · ')&&s.split(' · ').every(v=>Object.hasOwn(TOCOBO_TRANSLATIONS,v)))out=s.split(' · ').map(tr).join(' · ');
  else if(s.endsWith(' | TOCOBO'))out=tr(s.slice(0,-9))+' | TOCOBO';
  else if(s.endsWith(' *'))out=tr(s.slice(0,-2))+' *';
  else if(s.includes(' ')&&s.startsWith('Sign up with Google'))out=tr(s);
 }
 return ws[1]+out+ws[3];
}
function localizedProductSearch(p){return [p.en,p.ko,p.category,...TOCOBO_LOCALES.flatMap(lang=>[translateText(p.ko,lang),translateText(p.category,lang)])].join(' ').toLocaleLowerCase()}
function localeHref(href){try{const u=new URL(href,location.href);if(tocoboLocale==='ko')u.searchParams.delete('lang');else u.searchParams.set('lang',tocoboLocale);return u.href}catch{return href}}
const textSources=new WeakMap(),attrSources=new WeakMap(),hrefSources=new WeakMap();
const translatedAttributes=['aria-label','alt','placeholder','title','content'];
function translateNode(node){
 if(!node.parentElement||node.parentElement.closest('script,style,svg,textarea,[data-no-translate]'))return;
 const current=node.nodeValue;if(!current||!current.trim())return;
 let r=textSources.get(node);if(!r||current!==r.last){r={source:current,last:current};textSources.set(node,r)}
 const translated=translateText(r.source);r.last=translated;if(current!==translated)node.nodeValue=translated;
}
function translateElement(el){
 if(el.closest('script,style,svg,[data-no-translate]'))return;
 let attrs=attrSources.get(el);if(!attrs){attrs={};attrSources.set(el,attrs)}
 for(const name of translatedAttributes){if(!el.hasAttribute(name))continue;if(name==='content'&&el.getAttribute('name')!=='description')continue;
  const current=el.getAttribute(name);let r=attrs[name];if(!r||current!==r.last){r={source:current,last:current};attrs[name]=r}const out=translateText(r.source);r.last=out;if(current!==out)el.setAttribute(name,out);
 }
 if(el.matches('a[href]')){const href=el.getAttribute('href');let r=hrefSources.get(el);if(!r||href!==r.last){r={source:href,last:href};hrefSources.set(el,r)}
  if(/^(?:\.\/)?[\w-]+\.html(?:[?#].*)?$/.test(r.source)){const u=new URL(r.source,'https://demo.invalid/');if(tocoboLocale==='ko')u.searchParams.delete('lang');else u.searchParams.set('lang',tocoboLocale);const target=u.pathname.slice(1)+u.search+u.hash;r.last=target;if(href!==target)el.setAttribute('href',target)}
 }
}
function translateTree(root){if(root.nodeType===Node.TEXT_NODE){translateNode(root);return}if(root.nodeType!==Node.ELEMENT_NODE&&root.nodeType!==Node.DOCUMENT_FRAGMENT_NODE)return;if(root.nodeType===Node.ELEMENT_NODE)translateElement(root);const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.nodeType===Node.TEXT_NODE)translateNode(n);else translateElement(n)}}
function applyLocale(lang,{updateURL=false}={}){if(!TOCOBO_LOCALES.includes(lang))return;tocoboLocale=lang;document.documentElement.lang=lang;document.documentElement.dataset.locale=lang;try{localStorage.setItem(TOCOBO_LANG_KEY,lang)}catch{};if(updateURL)try{history.replaceState(null,'',localeHref(location.href))}catch{};
 const select=document.getElementById('locale-select');if(select)select.value=lang;
 translateTree(document.head);translateTree(document.body);
}
// The common header and all page scripts finish first, then the page and subsequently added UI are localized.
document.addEventListener('DOMContentLoaded',()=>{
 const select=document.getElementById('locale-select');if(!select)return;
 select.setAttribute('data-no-translate-options',''); // country labels remain bilingual
 applyLocale(tocoboLocale);
 select.addEventListener('change',()=>applyLocale(select.value,{updateURL:true}));
 const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')translateNode(r.target);else if(r.type==='attributes')translateElement(r.target);else for(const node of r.addedNodes)translateTree(node)}});
 observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...translatedAttributes,'href']});
});
