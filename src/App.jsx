import React, { useState } from "react";
import "./App.css";

const flashcards = [
    { pinyin: "gēge", hanzi: "哥哥", meaning: "anh trai" },
    { pinyin: "gěi", hanzi: "给", meaning: "cho, đưa cho" },
    { pinyin: "gōnggòng qìchē", hanzi: "公共汽车", meaning: "xe buýt" },
    { pinyin: "gōngjīn", hanzi: "公斤", meaning: "kilogram" },
    { pinyin: "gōngsī", hanzi: "公司", meaning: "công ty" },
    { pinyin: "guì", hanzi: "贵", meaning: "đắt" },
    { pinyin: "guò", hanzi: "过", meaning: "đã từng, trải qua" },
    { pinyin: "hái", hanzi: "还", meaning: "còn, vẫn còn" },
    { pinyin: "háizi", hanzi: "孩子", meaning: "đứa trẻ, con cái" },
    { pinyin: "hǎochī", hanzi: "好吃", meaning: "ngon" },
    { pinyin: "hào", hanzi: "号", meaning: "số, ngày" },
    { pinyin: "hēi", hanzi: "黑", meaning: "màu đen" },
    { pinyin: "hóng", hanzi: "红", meaning: "màu đỏ" },
    { pinyin: "huānyíng", hanzi: "欢迎", meaning: "hoan nghênh, chào mừng" },
    { pinyin: "huídá", hanzi: "回答", meaning: "trả lời" },
    { pinyin: "jīchǎng", hanzi: "机场", meaning: "sân bay" },
    { pinyin: "jīdàn", hanzi: "鸡蛋", meaning: "trứng gà" },
    { pinyin: "jiàn", hanzi: "件", meaning: "chiếc, cái (lượng từ cho quần áo)" },
    { pinyin: "jiějie", hanzi: "姐姐", meaning: "chị gái" },
    { pinyin: "jièshào", hanzi: "介绍", meaning: "giới thiệu" },
    { pinyin: "jìn", hanzi: "近", meaning: "gần" },
    { pinyin: "jìn", hanzi: "进", meaning: "vào" },
    { pinyin: "jiù", hanzi: "就", meaning: "thì, liền" },
    { pinyin: "juéde", hanzi: "觉得", meaning: "cảm thấy" },
    { pinyin: "kāfēi", hanzi: "咖啡", meaning: "cà phê" },
    { pinyin: "kāishǐ", hanzi: "开始", meaning: "bắt đầu" },
    { pinyin: "kǎoshì", hanzi: "考试", meaning: "kiểm tra, thi" },
    { pinyin: "kěnéng", hanzi: "可能", meaning: "có thể, có lẽ" },
    { pinyin: "kěyǐ", hanzi: "可以", meaning: "có thể, được phép" },
    { pinyin: "kè", hanzi: "课", meaning: "bài học, tiết học" },
    { pinyin: "kuài", hanzi: "快", meaning: "nhanh" },
    { pinyin: "kuàilè", hanzi: "快乐", meaning: "vui vẻ, hạnh phúc" },
    { pinyin: "lèi", hanzi: "累", meaning: "mệt" },
    { pinyin: "lí", hanzi: "离", meaning: "cách, xa rời" },
    { pinyin: "liǎng", hanzi: "两", meaning: "hai" },
    { pinyin: "lù", hanzi: "路", meaning: "đường" },
    { pinyin: "lǚyóu", hanzi: "旅游", meaning: "du lịch" },
    { pinyin: "mài", hanzi: "卖", meaning: "bán" },
    { pinyin: "màn", hanzi: "慢", meaning: "chậm" },
    { pinyin: "máng", hanzi: "忙", meaning: "bận" },
    { pinyin: "měi", hanzi: "每", meaning: "mỗi" },
    { pinyin: "mèimei", hanzi: "妹妹", meaning: "em gái" },
    { pinyin: "mén", hanzi: "门", meaning: "cửa" },
    { pinyin: "nánrén", hanzi: "男人", meaning: "đàn ông" },
    { pinyin: "nín", hanzi: "您", meaning: "ngài (lịch sự của 你)" },
    { pinyin: "niúnǎi", hanzi: "牛奶", meaning: "sữa bò" },
    { pinyin: "nǚrén", hanzi: "女人", meaning: "phụ nữ" },
    { pinyin: "pángbiān", hanzi: "旁边", meaning: "bên cạnh" },
    { pinyin: "pǎobù", hanzi: "跑步", meaning: "chạy bộ" },
    { pinyin: "piányi", hanzi: "便宜", meaning: "rẻ" },
    { pinyin: "piào", hanzi: "票", meaning: "vé" },
    { pinyin: "qīzi", hanzi: "妻子", meaning: "vợ" },
    { pinyin: "qǐchuáng", hanzi: "起床", meaning: "dậy, thức dậy" },
    { pinyin: "qiān", hanzi: "千", meaning: "nghìn" },
    { pinyin: "qíng", hanzi: "晴", meaning: "trời nắng, trời quang" },
    { pinyin: "qùnián", hanzi: "去年", meaning: "năm ngoái" },
    { pinyin: "ràng", hanzi: "让", meaning: "khiến, bảo, nhường" },
    { pinyin: "shàngbān", hanzi: "上班", meaning: "đi làm" },
    { pinyin: "shēntǐ", hanzi: "身体", meaning: "cơ thể, sức khỏe" },
    { pinyin: "shēngbìng", hanzi: "生病", meaning: "bị bệnh" }
];
flashcards.push(
    { pinyin: "shēngrì", hanzi: "生日", meaning: "sinh nhật" },
    { pinyin: "shíjiān", hanzi: "时间", meaning: "thời gian" },
    { pinyin: "shìqing", hanzi: "事情", meaning: "sự việc" },
    { pinyin: "shǒubiǎo", hanzi: "手表", meaning: "đồng hồ" },
    { pinyin: "shǒujī", hanzi: "手机", meaning: "điện thoại" },
    { pinyin: "sòng", hanzi: "送", meaning: "tặng, đưa, tiễn" },
    { pinyin: "suǒyǐ", hanzi: "所以", meaning: "vì vậy, cho nên" },
    { pinyin: "tā", hanzi: "它", meaning: "nó (vật)" },
    { pinyin: "tī zúqiú", hanzi: "踢足球", meaning: "đá bóng" },
    { pinyin: "tí", hanzi: "题", meaning: "đề (bài, câu hỏi)" },
    { pinyin: "tiàowǔ", hanzi: "跳舞", meaning: "nhảy múa" },
    { pinyin: "wài", hanzi: "外", meaning: "ngoài" },
    { pinyin: "wán", hanzi: "玩", meaning: "chơi" },
    { pinyin: "wán", hanzi: "完", meaning: "xong, hoàn thành" },
    { pinyin: "wǎnshang", hanzi: "晚上", meaning: "buổi tối" },
    { pinyin: "wèishénme", hanzi: "为什么", meaning: "tại sao" },
    { pinyin: "wèntí", hanzi: "问题", meaning: "vấn đề, câu hỏi" },
    { pinyin: "xīguā", hanzi: "西瓜", meaning: "dưa hấu" },
    { pinyin: "xīwàng", hanzi: "希望", meaning: "hy vọng, mong muốn" },
    { pinyin: "xǐ", hanzi: "洗", meaning: "giặt, rửa" },
    { pinyin: "xiàng", hanzi: "向", meaning: "hướng về, đối với" },
    { pinyin: "xiǎoshí", hanzi: "小时", meaning: "giờ" },
    { pinyin: "xiào", hanzi: "笑", meaning: "cười" },
    { pinyin: "xīn", hanzi: "新", meaning: "mới" },
    { pinyin: "xìng", hanzi: "姓", meaning: "họ tên" },
    { pinyin: "xiūxi", hanzi: "休息", meaning: "nghỉ ngơi" },
    { pinyin: "xuě", hanzi: "雪", meaning: "tuyết" },
    { pinyin: "yánsè", hanzi: "颜色", meaning: "màu sắc" },
    { pinyin: "yǎnjing", hanzi: "眼睛", meaning: "mắt" },
    { pinyin: "yángròu", hanzi: "羊肉", meaning: "thịt cừu" },
    { pinyin: "yào", hanzi: "要", meaning: "muốn, cần, sẽ" },
    { pinyin: "yuē", hanzi: "约", meaning: "hẹn, cuộc hẹn" },
    { pinyin: "yě", hanzi: "也", meaning: "cũng" },
    { pinyin: "yǐjīng", hanzi: "已经", meaning: "đã" },
    { pinyin: "yìqǐ", hanzi: "一起", meaning: "cùng nhau" },
    { pinyin: "yìsi", hanzi: "意思", meaning: "ý nghĩa" },
    { pinyin: "yīn", hanzi: "阴", meaning: "âm u" },
    { pinyin: "yīnwèi", hanzi: "因为", meaning: "bởi vì" },
    { pinyin: "yóuyǒng", hanzi: "游泳", meaning: "bơi lội" },
    { pinyin: "yòubiān", hanzi: "右边", meaning: "bên phải" },
    { pinyin: "yú", hanzi: "鱼", meaning: "cá" },
    { pinyin: "yuán", hanzi: "元", meaning: "đồng (nhân dân tệ)" },
    { pinyin: "yuǎn", hanzi: "远", meaning: "xa" },
    { pinyin: "yùndòng", hanzi: "运动", meaning: "thể thao" },
    { pinyin: "zài", hanzi: "再", meaning: "lại, nữa" },
    { pinyin: "zǎoshang", hanzi: "早上", meaning: "buổi sáng" },
    { pinyin: "zhāng", hanzi: "张", meaning: "lượng từ cho giấy, bàn..." },
    { pinyin: "zhàngfu", hanzi: "丈夫", meaning: "chồng" },
    { pinyin: "zhǎo", hanzi: "找", meaning: "tìm" },
    { pinyin: "zhe", hanzi: "着", meaning: "trợ từ chỉ trạng thái tiếp diễn" },
    { pinyin: "zhēn", hanzi: "真", meaning: "thật, thật sự" },
    { pinyin: "zhèngzài", hanzi: "正在", meaning: "đang" },
    { pinyin: "zhīdào", hanzi: "知道", meaning: "biết" },
    { pinyin: "zhǔnbèi", hanzi: "准备", meaning: "chuẩn bị" },
    { pinyin: "zìxíngchē", hanzi: "自行车", meaning: "xe đạp" },
    { pinyin: "zǒu", hanzi: "走", meaning: "đi bộ, rời khỏi" },
    { pinyin: "zuì", hanzi: "最", meaning: "nhất (so sánh)" },
    { pinyin: "zuǒbiān", hanzi: "左边", meaning: "bên trái" },
    { pinyin: "ba", hanzi: "吧", meaning: "nhé, đi, thôi" },
    { pinyin: "bái", hanzi: "白", meaning: "màu trắng" },
    { pinyin: "bǎi", hanzi: "百", meaning: "một trăm" },
    { pinyin: "bāngzhù", hanzi: "帮助", meaning: "giúp đỡ" },
    { pinyin: "bàozhǐ", hanzi: "报纸", meaning: "báo" },
    { pinyin: "bǐ", hanzi: "比", meaning: "so sánh hơn" },
    { pinyin: "bié", hanzi: "别", meaning: "đừng, không" },
    { pinyin: "cháng", hanzi: "长", meaning: "dài, lâu, bao lâu" },
    { pinyin: "chànggē", hanzi: "唱歌", meaning: "hát" },
    { pinyin: "chū", hanzi: "出", meaning: "ra, xuất" },
    { pinyin: "chuān", hanzi: "穿", meaning: "mặc, đi, xuyên qua" },
    { pinyin: "chuán", hanzi: "船", meaning: "thuyền, tàu" },
    { pinyin: "cì", hanzi: "次", meaning: "lần" },
    { pinyin: "cóng", hanzi: "从", meaning: "từ" },
    { pinyin: "cuò", hanzi: "错", meaning: "sai, lỗi" },
    { pinyin: "dǎ lánqiú", hanzi: "打篮球", meaning: "bóng rổ" },
    { pinyin: "dàjiā", hanzi: "大家", meaning: "mọi người" },
    { pinyin: "dànshì", hanzi: "但是", meaning: "nhưng" },
    { pinyin: "dào", hanzi: "到", meaning: "đến, tới, được" },
    { pinyin: "de", hanzi: "得", meaning: "trợ từ kết quả, mức độ" },
    { pinyin: "děng", hanzi: "等", meaning: "đợi, chờ đợi" },
    { pinyin: "dìdi", hanzi: "弟弟", meaning: "em trai" },
    { pinyin: "dìyī", hanzi: "第一", meaning: "thứ nhất" },
    { pinyin: "dǒng", hanzi: "懂", meaning: "hiểu" },
    { pinyin: "duì", hanzi: "对", meaning: "đối với" },
    { pinyin: "fángjiān", hanzi: "房间", meaning: "phòng" },
    { pinyin: "fēicháng", hanzi: "非常", meaning: "rất, vô cùng" },
    { pinyin: "fúwùyuán", hanzi: "服务员", meaning: "nhân viên phục vụ" },
    { pinyin: "gāo", hanzi: "高", meaning: "cao" },
    { pinyin: "gàosu", hanzi: "告诉", meaning: "nói cho biết, kể" }
);
flashcards.sort(() => 0.5 - Math.random())

function Flashcard({ card }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <div
            className={`card ${flipped ? "flipped" : ""}`}
            onClick={() => setFlipped(!flipped)}
        >
            <div className="card-inner">
                <div className="card-front">
                    <div className="hanzi">{card.hanzi}</div>
                </div>
                <div className="card-back">
                    <div className="pinyin">{card.pinyin}</div>
                    <div className="meaning">{card.meaning}</div>
                </div>
            </div>
        </div>
    );
}

export default function App() {
    return (
        <div className="container">
            <h1 className="title">HSK2 Flashcards</h1>
            <div className="grid">
                {flashcards.map((card, index) => (
                    <Flashcard key={index} card={card} />
                ))}
            </div>
        </div>
    );
}
