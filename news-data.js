/**
 * 株式会社キャン お知らせデータ層（WordPress REST API 連携想定モック）
 *
 * 将来 WordPress と接続する際は、NEWS_MOCK_DATA の代わりに
 * WordPress REST API（例: /wp-json/wp/v2/posts?_embed）から取得したデータを
 * 同じ構造にマッピングすることで、トップページ・詳細ページの双方をそのまま利用できます。
 */
(function (global) {
    'use strict';

    const NEWS_MOCK_DATA = [
        {
            id: 9,
            date: '2026-12-18',
            title: 'お住まい相談シート（賃貸・売買）',
            tags: ['不動産', 'お知らせ'],
            excerpt: 'あなたにぴったりのお家を一緒に見つけるために、今の暮らしやこれからのことを教えてください。書ける範囲で大丈夫です。',
            customUrl: './consultation-sheet.html',
            isFormArticle: true,
            isNew: true,
            content: [
                'あなたにぴったりのお家を一緒に見つけるために、今の暮らしやこれからのことを教えてください。書ける範囲で大丈夫です。'
            ]
        },
        {
            id: 1,
            date: '2026-12-10',
            title: '年末年始の休業日のお知らせ',
            tags: ['お知らせ'],
            excerpt: '誠に勝手ながら、2026年12月29日（火）〜2027年1月4日（月）まで年末年始休業とさせていただきます。',
            thumbnail: './image/top-bg.png',
            thumbnailAlt: '株式会社キャン キャンビレッジ開発 物件案内所 外観',
            highlight: {
                title: '年末年始休業期間のご案内',
                items: [
                    '休業期間：2026年12月29日（火）〜 2027年1月4日（月）',
                    '通常営業開始：2027年1月5日（火）10:00〜17:00'
                ]
            },
            content: [
                '平素は格別のご高配を賜り、厚く御礼申し上げます。',
                '株式会社キャン（キャンビレッジ開発）では、誠に勝手ながら上記の期間を年末年始休業とさせていただきます。',
                '休業期間中にいただきましたお問い合わせフォームおよびメールからのご連絡につきましては、2027年1月5日（火）10:00より順次ご対応いたします。',
                '本年も地域の皆さまより温かいご支援を賜り、心より感謝申し上げます。来年も「綺麗」を基準に、笑顔あふれる地域づくりに努めてまいりますので、変わらぬご愛顧のほどよろしくお願い申し上げます。'
            ],
            isNew: true
        },
        {
            id: 2,
            date: '2026-12-03',
            title: '郡山市内の古民家再生・空き家活用のご相談受付を強化しています',
            tags: ['不動産', '古民家再生'],
            excerpt: '空き家の解体をご検討の前に、建物の良さを生かして次のオーナー様へ繋ぐ再生プランをご提案いたします。',
            thumbnail: './image/canoffice.jpg',
            thumbnailAlt: '株式会社キャン オフィス内観',
            highlight: {
                title: 'このようなお悩みをご相談いただけます',
                items: [
                    '相続した実家・空き家の活用方法や売却相場を知りたい',
                    '解体ではなく、建物を生かして次のオーナー様へ引き継ぎたい',
                    '遠方に住んでおり、郡山市内の空き家管理に困っている'
                ]
            },
            content: [
                '株式会社キャンでは、「空き家を単に解体するのではなく、次のオーナー様を見つけ、建物と地域が生き返るお手伝いを最優先にする」という想いで古民家再生に取り組んでいます。',
                '近年、郡山市内でも相続やライフスタイルの変化に伴う空き家のご相談が増えています。弊社では地主様・所有者様との直接のご相談を大切にし、建物の状態や立地を踏まえた最適な売却・再生プランをご提案しております。',
                '「まずは話だけ聞いてみたい」「まだ売却するか決まっていない」という段階でも大歓迎です。お電話（024-954-8325）またはお問い合わせフォームより、お気軽にご相談ください。'
            ],
            link: {
                label: 'アットホームで取扱物件を見る',
                url: 'https://www.athome.co.jp/ahsd/can.html'
            },
            isNew: true
        },
        {
            id: 3,
            date: '2026-11-25',
            title: '12月のキッチンカー出店スケジュールのご案内（あったかおでん・焼き芋）',
            tags: ['キッチンカー'],
            excerpt: '寒い季節にぴったりの特製おでん・野菜スープ・焼き芋をご用意して郡山市内各所へ出店いたします。',
            thumbnail: './image/kitchencar.jpg',
            thumbnailAlt: '株式会社キャン キッチンカー Kitchnキャン2',
            highlight: {
                title: '冬のおすすめメニュー',
                items: [
                    'じっくり煮込んだ特製あったかおでん',
                    '素材の旨みたっぷり野菜スープ',
                    'ほくほく甘い焼き芋 ほか'
                ]
            },
            content: [
                'いつも「Kitchnキャン2」をご利用いただき誠にありがとうございます！',
                '12月も地域のイベントや公園を中心に、心も体も温まるメニューをご用意して郡山市内各所へ出店いたします。',
                '詳しい出店場所・日程・営業時間、および天候による変更などは公式Instagramにて随時発信しております。お近くにお越しの際は、ぜひお気軽にお立ち寄りください。'
            ],
            link: {
                label: 'キッチンカーInstagramを見る',
                url: 'https://www.instagram.com/can_can_0731/?igsh=NDRvY3I5NnZjMTNy&utm_source=qr#'
            },
            isNew: false
        },
        {
            id: 4,
            date: '2026-11-18',
            title: '地主様直接取引による新着売買物件を公開しました',
            tags: ['不動産'],
            excerpt: '郡山市エリアの土地・戸建てなど、地主様との直接取引によるおすすめ売買物件情報を更新いたしました。',
            thumbnail: './image/canoffice2.jpg',
            thumbnailAlt: '株式会社キャン キャンビレッジ開発 オフィスサイン',
            content: [
                '不動産事業「キャンビレッジ開発」の最新売買物件情報を更新いたしました。',
                '弊社の最大の強みである「地主様との直接取引」による物件を中心に、住まいづくりや事業用地としてご検討いただける魅力的な土地・建物をご紹介しております。',
                '物件の詳しい条件や写真につきましては、アットホーム掲載ページおよび不動産公式Instagramにてご覧いただけます。現地のご案内や資金計画のご相談も随時承っておりますので、お気軽にお問い合わせください。'
            ],
            link: {
                label: 'アットホームで物件一覧を見る',
                url: 'https://www.athome.co.jp/ahsd/can.html'
            },
            isNew: false
        },
        {
            id: 5,
            date: '2026-11-05',
            title: 'ヘアカラーサロン「atelier rak2」冬のツヤ髪ケアのご案内',
            tags: ['美容'],
            excerpt: '乾燥が気になる季節に向けて、髪と頭皮にやさしいヘアカラー＆トリートメントメニューをご案内しております。',
            thumbnail: './image/biyou3.jpg',
            thumbnailAlt: 'ヘアカラーサロン atelier rak2 施術風景',
            content: [
                '地域の皆さまを「綺麗」にするヘアカラーサロン「atelier rak2」からのお知らせです。',
                '空気が乾燥しやすい冬の時期は、髪や頭皮のうるおいケアがとても大切です。当サロンでは、季節に合わせたやさしいヘアカラーとツヤ感を保つケアメニューをご用意しております。',
                'ご予約方法・営業日・スタイル紹介などの最新情報は、atelier rak2 の公式WebサイトおよびInstagramにてご覧いただけます。皆さまのご来店を心よりお待ちしております。'
            ],
            link: {
                label: 'atelier rak2 Webサイトを見る',
                url: 'http://atelier-rak2.com/'
            },
            isNew: false
        },
        {
            id: 6,
            date: '2026-10-22',
            title: '厳選中古車の入庫情報と無料買取査定のご案内',
            tags: ['中古車'],
            excerpt: '日常使いに便利な軽自動車・コンパクトカーを中心に状態良好な車両が入庫しました。買取査定も承ります。',
            content: [
                '中古車買取販売事業（古物商許可取得）では、一台一台丁寧に仕上げた状態良好な厳選車両をご案内しております。',
                '通勤やお買い物に便利な軽自動車・コンパクトカーを中心に、お客様のご予算や用途に合わせた一台をご提案いたします。',
                'また、お乗り換えやご不要になったお車の無料買取査定も承っております。最新の入庫車両や活動の様子はInstagramにて随時ご紹介しておりますので、ぜひご覧ください。'
            ],
            link: {
                label: '公式Instagramを見る',
                url: 'https://www.instagram.com/can_can_0731/?igsh=NDRvY3I5NnZjMTNy&utm_source=qr#'
            },
            isNew: false
        },
        {
            id: 7,
            date: '2026-10-10',
            title: '空き家管理・不動産売却の個別無料相談会を開催いたします',
            tags: ['不動産', 'お知らせ'],
            excerpt: '富田東の物件案内所にて、不動産の売買・空き家活用に関する個別無料相談を随時受け付けております。',
            thumbnail: './image/top-bg.png',
            thumbnailAlt: '株式会社キャン 物件案内所',
            highlight: {
                title: '個別無料相談のご案内',
                items: [
                    '会場：株式会社キャン 物件案内所（福島県郡山市富田東5-263）',
                    '受付時間：10:00〜17:00（事前にお電話・メールでご予約いただくとスムーズです）',
                    '相談料：無料'
                ]
            },
            content: [
                '「所有している土地や家の売却相場を知りたい」「空き家の管理や今後の活用方法に悩んでいる」といったお悩みに、丁寧にお応えする個別無料相談を受け付けております。',
                '買い手様・売り手様が最も頼りにしたい不動産会社を目指し、お客様の状況に寄り添ったご提案を心がけております。',
                'ご予約のうえご来店いただけますと、お待ちいただくことなくご案内可能です。まずはお電話または本サイトのお問い合わせフォームよりお気軽にご連絡ください。'
            ],
            isNew: false
        },
        {
            id: 8,
            date: '2026-09-28',
            title: '地域イベントへキッチンカーを出店いたしました',
            tags: ['キッチンカー', 'お知らせ'],
            excerpt: '先週末に開催された地域イベントへ出店し、多くのお客様にご来店いただきました。誠にありがとうございました。',
            thumbnail: './image/kitchencar.jpg',
            thumbnailAlt: '地域イベントでのキッチンカー出店風景',
            content: [
                '先週末に開催された地域イベントでは、たくさんの地域の皆さまにお立ち寄りいただき誠にありがとうございました。',
                'お子様からご年配の方まで多くの方に笑顔でお食事を楽しんでいただき、スタッフ一同たいへん励みになりました。',
                'これからも「地域を活性化させ、笑顔あふれる地域づくりをする」という企業理念のもと、各事業を通じて地域の皆さまとの繋がりを大切にしてまいります。次回の出店情報も随時お知らせいたします。'
            ],
            isNew: false
        }
    ];

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatDate(isoDate) {
        return String(isoDate).replace(/-/g, '.');
    }

    function fetchAll() {
        return [...NEWS_MOCK_DATA].sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    function fetchById(id) {
        const numericId = Number(id);
        if (!Number.isFinite(numericId)) return null;
        return fetchAll().find(item => item.id === numericId) || null;
    }

    function getAdjacent(id) {
        const list = fetchAll();
        const index = list.findIndex(item => item.id === Number(id));
        if (index === -1) return { newer: null, older: null };
        return {
            newer: index > 0 ? list[index - 1] : null,
            older: index < list.length - 1 ? list[index + 1] : null
        };
    }

    function getRelated(item, limit) {
        const maxItems = typeof limit === 'number' ? limit : 3;
        if (!item) return [];
        const list = fetchAll().filter(other => other.id !== item.id);
        return list
            .map(other => {
                const sharedTags = other.tags.filter(tag => item.tags.includes(tag)).length;
                return { item: other, sharedTags };
            })
            .filter(entry => entry.sharedTags > 0)
            .sort((a, b) => {
                if (b.sharedTags !== a.sharedTags) return b.sharedTags - a.sharedTags;
                return new Date(b.item.date) - new Date(a.item.date);
            })
            .slice(0, maxItems)
            .map(entry => entry.item);
    }

    function getArticleUrl(item) {
        if (item && item.customUrl) return item.customUrl;
        return `./news-detail.html?id=${encodeURIComponent(item.id)}`;
    }

    global.CanNews = {
        NEWS_MOCK_DATA: NEWS_MOCK_DATA,
        escapeHtml: escapeHtml,
        formatDate: formatDate,
        fetchAll: fetchAll,
        fetchById: fetchById,
        getAdjacent: getAdjacent,
        getRelated: getRelated,
        getArticleUrl: getArticleUrl
    };
})(window);
