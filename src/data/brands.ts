import zhonghuaYanhe from "../assets/yanhe/中华.png";
import zhonghuaYanzui from "../assets/yanzui/中华.png";
import furongYanhe from "../assets/yanhe/芙蓉王.png";
import furongYanzui from "../assets/yanzui/芙蓉王.png";
import huangheluYanhe from "../assets/yanhe/黄鹤楼.png";
import huangheluYanzui from "../assets/yanzui/黄鹤楼.png";
import yunyaYanhe from "../assets/yanhe/云烟.png";
import yunyaYanzui from "../assets/yanzui/云烟.png";
import hongtashanYanhe from "../assets/yanhe/红塔山.png";
import hongtashanYanzui from "../assets/yanzui/红塔山.png";
import chunjingYanhe from "../assets/yanhe/纯境.png";
import chunjingYanzui from "../assets/yanzui/纯境.png";

export interface Brand {
  id: string;
  name: string;
  yanheImg: string;
  yanzuiImg: string;
  bandColor: string;
  description: string;
  // 图片顶部透明区占图片高度的比例，调大烟体往下移，调小往上移
  imgTransparentRatio: number;
  // 烟管白色部分宽度占 IMG_WIDTH(52px) 的比例，调大烟体变宽
  imgBodyWidthRatio: number;
}

export const BRANDS: Brand[] = [
  {
    id: "zhonghua",
    name: "中华",
    yanheImg: zhonghuaYanhe,
    yanzuiImg: zhonghuaYanzui,
    bandColor: "#D4001A",
    description: "上海烟草 · 经典红色",
    imgTransparentRatio: 0.44,
    imgBodyWidthRatio: 0.52,
  },
  {
    id: "furong",
    name: "芙蓉王",
    yanheImg: furongYanhe,
    yanzuiImg: furongYanzui,
    bandColor: "#8B0000",
    description: "湖南烟草 · 尊贵暗红",
    imgTransparentRatio: 0.54,
    imgBodyWidthRatio: 0.52,
  },
  {
    id: "huanghelu",
    name: "黄鹤楼",
    yanheImg: huangheluYanhe,
    yanzuiImg: huangheluYanzui,
    bandColor: "#8B4513",
    description: "湖北烟草 · 楼阁棕金",
    imgTransparentRatio: 0.56,
    imgBodyWidthRatio: 0.58,
  },
  {
    id: "yunya",
    name: "云烟",
    yanheImg: yunyaYanhe,
    yanzuiImg: yunyaYanzui,
    bandColor: "#2E5A88",
    description: "云南烟草 · 云岭蓝",
    imgTransparentRatio: 0.56,
    imgBodyWidthRatio: 0.54,
  },
  {
    id: "hongtashan",
    name: "红塔山",
    yanheImg: hongtashanYanhe,
    yanzuiImg: hongtashanYanzui,
    bandColor: "#C0392B",
    description: "云南烟草 · 红山经典",
    imgTransparentRatio: 0.62,
    imgBodyWidthRatio: 0.56,
  },
  {
    id: "chunjing",
    name: "纯境",
    yanheImg: chunjingYanhe,
    yanzuiImg: chunjingYanzui,
    bandColor: "#2F6B3A",
    description: "云南烟草 · 清雅纯境",
    imgTransparentRatio: 0.68,
    imgBodyWidthRatio: 0.24,
  },
];
