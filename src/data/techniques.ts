import type { Technique, TechniqueCategory } from '@/types'
import { techCover, techDemo, techBad, techGood } from '@/lib/assets'

type Seed = Omit<Technique, 'is_premium' | 'is_published'> &
  Partial<Pick<Technique, 'is_premium' | 'is_published'>>

function t(seed: Seed): Technique {
  return {
    is_premium: false,
    is_published: true,
    cover_image_url: undefined,
    demo_video_url: undefined,
    bad_example_image_url: undefined,
    good_example_image_url: undefined,
    ...seed,
  }
}

export const TECHNIQUES: Technique[] = [
  // ===== 景别 shot_size =====
  t({
    id: 'tech_ws', name_cn: '远景', name_en: 'Wide Shot', category: 'shot_size',
    suitable_types: ['travel', 'store', 'short_drama'],
    emotion_tags: ['孤独', '宏大', '交代环境'],
    shooting_steps: ['退远或用广角', '把人物放进环境', '保留天地留白', '保持地平线水平'],
    common_mistakes: ['主体太小看不清', '地平线歪斜'],
    practice_task: '用远景拍一个交代环境的开场镜头。',
    related_templates: ['tpl_store_coffee', 'tpl_travel_day_vlog'], theory_text: '远景用于交代环境和人物关系，常作为段落的建立镜头。',
  }),
  t({
    id: 'tech_fs', name_cn: '全景', name_en: 'Full Shot', category: 'shot_size',
    suitable_types: ['short_drama', 'product'],
    emotion_tags: ['完整', '动作'],
    shooting_steps: ['人物头到脚入框', '上下留少量空间', '保证动作完整'],
    common_mistakes: ['切到脚踝/头顶', '人物贴边'],
    practice_task: '用全景拍一个完整的走位动作。',
    related_templates: ['tpl_store_clothing'], theory_text: '全景展示人物全身与动作，适合表现姿态与服装。',
  }),
  t({
    id: 'tech_ms', name_cn: '中景', name_en: 'Medium Shot', category: 'shot_size',
    suitable_types: ['talking_head', 'store'],
    emotion_tags: ['日常', '叙事'],
    shooting_steps: ['取景腰部以上', '眼睛放在上三分线', '留适度头顶空间'],
    common_mistakes: ['关节处切割', '头顶空间过多'],
    practice_task: '用中景拍一段口播开场。',
    related_templates: ['tpl_talk_knowledge'], theory_text: '中景是叙事最常用的景别，兼顾人物表情与肢体。',
  }),
  t({
    id: 'tech_mcu', name_cn: '中特写', name_en: 'Medium Close-Up', category: 'shot_size',
    suitable_types: ['talking_head', 'short_drama'],
    emotion_tags: ['专注', '强调'],
    shooting_steps: ['取景胸部以上', '强调面部表情', '注意背景虚化'],
    common_mistakes: ['脖子处切割'],
    practice_task: '用中特写强调一句核心观点。',
    related_templates: ['tpl_talk_cinematic'], theory_text: '中特写聚焦面部表情，是观点强调的主力景别。',
  }),
  t({
    id: 'tech_cu', name_cn: '特写', name_en: 'Close-Up', category: 'shot_size',
    suitable_types: ['product', 'short_drama'],
    emotion_tags: ['情绪', '细节'],
    shooting_steps: ['充满画面的主体', '精确对焦', '控制呼吸避免抖动'],
    common_mistakes: ['对焦不实', '画面太满无呼吸'],
    practice_task: '用特写拍一个情绪眼神。',
    related_templates: ['tpl_drama_argue'], theory_text: '特写放大情绪与细节，是冲突与产品质感的关键。',
  }),
  t({
    id: 'tech_ecu', name_cn: '大特写', name_en: 'Extreme Close-Up', category: 'shot_size',
    suitable_types: ['product', 'short_drama'],
    emotion_tags: ['张力', '微观'],
    shooting_steps: ['微距或长焦', '只取局部', '稳定支撑'],
    common_mistakes: ['抖动严重', '景深过浅失焦'],
    practice_task: '用大特写拍产品的一处材质。',
    related_templates: ['tpl_prod_lipstick'], theory_text: '大特写制造强烈张力，常用于揭示关键细节。',
  }),

  // ===== 框景 framing =====
  t({
    id: 'tech_single', name_cn: '单人镜头', name_en: 'Single', category: 'framing',
    suitable_types: ['talking_head'], emotion_tags: ['聚焦'],
    shooting_steps: ['主体居中或三分', '干净背景'],
    common_mistakes: ['背景杂乱'],
    practice_task: '拍一个干净的单人镜头。',
    related_templates: [], theory_text: '单人镜头让注意力集中于一个人物。',
  }),
  t({
    id: 'tech_two_shot', name_cn: '双人镜头', name_en: 'Two Shot', category: 'framing',
    suitable_types: ['short_drama'], emotion_tags: ['关系'],
    shooting_steps: ['两人同框', '平衡构图', '注意视线方向'],
    common_mistakes: ['一人被挡', '空间不平衡'],
    practice_task: '拍一个体现两人关系的双人镜头。',
    related_templates: ['tpl_drama_argue'], theory_text: '双人镜头交代人物关系与空间位置。',
  }),
  t({
    id: 'tech_ots', name_cn: '过肩镜头', name_en: 'Over the Shoulder', category: 'framing',
    suitable_types: ['short_drama'], emotion_tags: ['对话', '沉浸'],
    shooting_steps: ['前景放一个肩膀', '对焦远端人物', '保持轴线一致'],
    common_mistakes: ['前景肩膀过大', '越轴'],
    practice_task: '拍一组过肩对话正反打。',
    related_templates: ['tpl_drama_argue'], theory_text: '过肩镜头是对话戏的标准语法，强化对峙感。',
  }),
  t({
    id: 'tech_dirty_single', name_cn: '带前景单人', name_en: 'Dirty Single', category: 'framing',
    suitable_types: ['short_drama'], emotion_tags: ['压迫', '窥视'],
    shooting_steps: ['前景虚化一角', '主体清晰'],
    common_mistakes: ['前景喧宾夺主'],
    practice_task: '用前景遮挡拍一个压迫感单人。',
    related_templates: ['tpl_drama_office'], theory_text: '带前景的单人镜头制造层次与窥视/压迫感。',
  }),

  // ===== 角度 angle =====
  t({
    id: 'tech_eye_level', name_cn: '平视角度', name_en: 'Eye Level', category: 'angle',
    suitable_types: ['talking_head'], emotion_tags: ['平等', '真实'],
    shooting_steps: ['镜头与眼睛同高', '保持水平'],
    common_mistakes: ['仰俯不自觉'],
    practice_task: '用平视拍一段自然口播。',
    related_templates: [], theory_text: '平视给人平等、真实的中性感受。',
  }),
  t({
    id: 'tech_low_angle', name_cn: '低角度', name_en: 'Low Angle', category: 'angle',
    suitable_types: ['short_drama', 'product'], emotion_tags: ['力量', '压迫'],
    shooting_steps: ['机位放低仰拍', '注意背景天花板'],
    common_mistakes: ['鼻孔暴露', '背景穿帮'],
    practice_task: '用低角度拍一个有力量感的人物。',
    related_templates: ['tpl_drama_office'], theory_text: '低角度让对象显得高大、强势。',
  }),
  t({
    id: 'tech_high_angle', name_cn: '高角度', name_en: 'High Angle', category: 'angle',
    suitable_types: ['short_drama'], emotion_tags: ['弱小', '俯视'],
    shooting_steps: ['机位抬高俯拍', '控制透视变形'],
    common_mistakes: ['过度变形'],
    practice_task: '用高角度表现一个被压制的人物。',
    related_templates: ['tpl_drama_office'], theory_text: '高角度让对象显得弱小、被支配。',
  }),
  t({
    id: 'tech_dutch', name_cn: '荷兰角', name_en: 'Dutch Angle', category: 'angle',
    suitable_types: ['short_drama'], emotion_tags: ['不安', '失衡'],
    shooting_steps: ['画面倾斜一定角度', '保持构图意图'],
    common_mistakes: ['无意义乱斜'],
    practice_task: '用荷兰角表现一个不安的瞬间。',
    related_templates: ['tpl_drama_reveal'], theory_text: '荷兰角制造失衡、紧张与不安。',
  }),
  t({
    id: 'tech_overhead', name_cn: '俯拍/顶视', name_en: 'Overhead', category: 'angle',
    suitable_types: ['store', 'product'], emotion_tags: ['秩序', '展示'],
    shooting_steps: ['正上方垂直俯拍', '对称摆放', '保持水平'],
    common_mistakes: ['手机阴影入画'],
    practice_task: '用顶视俯拍一桌美食。',
    related_templates: ['tpl_store_restaurant'], theory_text: '顶视适合平铺展示，强调秩序与全貌。',
  }),

  // ===== 构图 composition =====
  t({
    id: 'tech_thirds', name_cn: '三分法', name_en: 'Rule of Thirds', category: 'composition',
    suitable_types: ['talking_head', 'travel'], emotion_tags: ['平衡'],
    shooting_steps: ['打开网格线', '主体放在交叉点', '视线方向留空'],
    common_mistakes: ['一律居中', '主体压线'],
    practice_task: '用三分法重新构图一个人像。',
    related_templates: [], theory_text: '三分法把主体放在视觉趣味点，画面更舒适。',
  }),
  t({
    id: 'tech_center', name_cn: '中心构图', name_en: 'Center Composition', category: 'composition',
    suitable_types: ['product'], emotion_tags: ['稳定', '仪式感'],
    shooting_steps: ['主体居中', '左右对称'],
    common_mistakes: ['背景不对称破坏稳定'],
    practice_task: '用中心构图拍一个产品英雄镜头。',
    related_templates: ['tpl_prod_lipstick'], theory_text: '中心构图强调稳定、对称与仪式感。',
  }),
  t({
    id: 'tech_symmetry', name_cn: '对称构图', name_en: 'Symmetry', category: 'composition',
    suitable_types: ['travel'], emotion_tags: ['秩序', '高级'],
    shooting_steps: ['寻找对称建筑/倒影', '中线对齐'],
    common_mistakes: ['对称轴歪斜'],
    practice_task: '找一处对称场景拍摄。',
    related_templates: ['tpl_city_mood'], theory_text: '对称构图给人秩序与高级感。',
  }),
  t({
    id: 'tech_leading_line', name_cn: '引导线', name_en: 'Leading Lines', category: 'composition',
    suitable_types: ['travel'], emotion_tags: ['纵深', '指向'],
    shooting_steps: ['寻找道路/栏杆等线条', '让线条指向主体'],
    common_mistakes: ['线条指向画面外'],
    practice_task: '用引导线把视线引向主体。',
    related_templates: [], theory_text: '引导线把观众视线引导到主体，增强纵深。',
  }),
  t({
    id: 'tech_frame_in_frame', name_cn: '框中框', name_en: 'Frame in Frame', category: 'composition',
    suitable_types: ['store', 'travel'], emotion_tags: ['层次', '窥视'],
    shooting_steps: ['用门窗/拱形作前景框', '主体置于框内'],
    common_mistakes: ['框遮挡主体关键部位'],
    practice_task: '用门窗作框拍一个框中框。',
    related_templates: ['tpl_store_clothing'], theory_text: '框中框增加层次感与聚焦。',
  }),
  t({
    id: 'tech_negative_space', name_cn: '负空间', name_en: 'Negative Space', category: 'composition',
    suitable_types: ['travel'], emotion_tags: ['孤独', '留白'],
    shooting_steps: ['主体偏置', '大面积留白', '保持简洁'],
    common_mistakes: ['留白处有杂物'],
    practice_task: '用负空间表现一种孤独情绪。',
    related_templates: ['tpl_city_mood'], theory_text: '负空间用留白强化情绪与呼吸感。',
  }),

  // ===== 运镜 movement =====
  t({
    id: 'tech_static', name_cn: '固定镜头', name_en: 'Static', category: 'movement',
    suitable_types: ['talking_head'], emotion_tags: ['稳定'],
    shooting_steps: ['用三脚架', '锁定构图', '让画面内有动作'],
    common_mistakes: ['手持假装固定导致微抖'],
    practice_task: '用三脚架拍一个稳定的固定镜头。',
    related_templates: [], theory_text: '固定镜头最稳，让观众专注画面内的动作。',
  }),
  t({
    id: 'tech_pan', name_cn: '横摇', name_en: 'Pan', category: 'movement',
    suitable_types: ['travel', 'store'], emotion_tags: ['展示'],
    shooting_steps: ['水平匀速转动', '起幅落幅停顿', '保持水平'],
    common_mistakes: ['速度忽快忽慢', '画面倾斜'],
    practice_task: '用横摇展示一个空间。',
    related_templates: ['tpl_store_coffee'], theory_text: '横摇沿水平方向展示空间或跟随运动。',
  }),
  t({
    id: 'tech_push_in', name_cn: '推入', name_en: 'Push In', category: 'movement',
    suitable_types: ['talking_head', 'short_drama'], emotion_tags: ['强调', '逼近'],
    shooting_steps: ['缓慢向主体靠近', '保持对焦', '匀速'],
    common_mistakes: ['速度过快', '失焦'],
    practice_task: '用慢推入强调一个情绪点。',
    related_templates: ['tpl_city_mood'], theory_text: '推入把观众注意力逐渐拉向主体，强化情绪。',
  }),
  t({
    id: 'tech_pull_out', name_cn: '拉出', name_en: 'Pull Out', category: 'movement',
    suitable_types: ['short_drama'], emotion_tags: ['释放', '揭示'],
    shooting_steps: ['缓慢远离主体', '揭示更大环境'],
    common_mistakes: ['穿帮入镜'],
    practice_task: '用拉出揭示人物所在环境。',
    related_templates: ['tpl_drama_argue'], theory_text: '拉出从主体退到环境，常用于结尾释放或揭示。',
  }),
  t({
    id: 'tech_tracking', name_cn: '跟拍', name_en: 'Tracking', category: 'movement',
    suitable_types: ['travel', 'product'], emotion_tags: ['沉浸', '动感'],
    shooting_steps: ['用稳定器', '与主体同速', '保持景别'],
    common_mistakes: ['抖动', '距离变化忽大忽小'],
    practice_task: '用跟拍拍一段行走镜头。',
    related_templates: ['tpl_prod_sneaker'], theory_text: '跟拍让观众跟随主体移动，增强沉浸感。',
  }),
  t({
    id: 'tech_arc', name_cn: '环绕', name_en: 'Arc', category: 'movement',
    suitable_types: ['product'], emotion_tags: ['高级', '展示'],
    shooting_steps: ['绕主体弧线移动', '保持半径一致', '主体居中'],
    common_mistakes: ['半径忽远忽近'],
    practice_task: '用环绕展示一个产品。',
    related_templates: ['tpl_prod_digital'], theory_text: '环绕镜头360度展示主体，营造高级感。',
  }),
  t({
    id: 'tech_whip_pan', name_cn: '甩镜', name_en: 'Whip Pan', category: 'movement',
    suitable_types: ['travel'], emotion_tags: ['节奏', '转场'],
    shooting_steps: ['快速横甩制造模糊', '在模糊处切点', '前后衔接同方向'],
    common_mistakes: ['切点不在最模糊处'],
    practice_task: '用甩镜做一个转场。',
    related_templates: ['tpl_travel_oner'], theory_text: '甩镜用运动模糊做无缝转场，节奏强烈。',
  }),
  t({
    id: 'tech_dolly_zoom', name_cn: '滑动变焦', name_en: 'Dolly Zoom', category: 'movement',
    suitable_types: ['short_drama'], emotion_tags: ['眩晕', '震惊'],
    shooting_steps: ['推近的同时反向变焦', '锁定主体大小', '背景透视变化'],
    common_mistakes: ['主体大小变化', '速度不匹配'],
    practice_task: '尝试一个滑动变焦表现震惊。', is_premium: true,
    related_templates: ['tpl_drama_reveal'], theory_text: '滑动变焦让背景透视突变，制造眩晕与心理冲击。',
  }),

  // ===== 焦段 lens =====
  t({
    id: 'tech_05x', name_cn: '0.5x 超广角', name_en: '0.5x Ultra Wide', category: 'lens',
    suitable_types: ['travel', 'store'], emotion_tags: ['冲击', '空间'],
    shooting_steps: ['贴近主体', '利用透视夸张', '注意边缘畸变'],
    common_mistakes: ['拍人脸变形', '边缘人物拉伸'],
    practice_task: '用0.5x拍一个有冲击力的空间镜头。',
    related_templates: [], theory_text: '超广角夸大空间与透视，慎用于人脸。',
  }),
  t({
    id: 'tech_1x', name_cn: '1x 主摄', name_en: '1x Main', category: 'lens',
    suitable_types: ['talking_head', 'vlog'], emotion_tags: ['自然'],
    shooting_steps: ['默认焦段', '保持适当距离'],
    common_mistakes: ['离太近导致轻微畸变'],
    practice_task: '用1x拍一段自然画面。',
    related_templates: [], theory_text: '主摄画质最好，视角接近人眼，最通用。',
  }),
  t({
    id: 'tech_2x', name_cn: '2x 长焦', name_en: '2x Tele', category: 'lens',
    suitable_types: ['talking_head', 'portrait', 'product'], emotion_tags: ['高级', '压缩'],
    shooting_steps: ['后退用2x', '压缩空间', '虚化背景'],
    common_mistakes: ['光线不足时画质下降'],
    practice_task: '用2x拍一个人像，对比1x的脸型。',
    related_templates: ['tpl_talk_cinematic'], theory_text: '2x焦段压缩空间、虚化背景，拍人脸更自然高级。',
  }),
  t({
    id: 'tech_macro', name_cn: '微距', name_en: 'Macro', category: 'lens',
    suitable_types: ['product'], emotion_tags: ['微观', '质感'],
    shooting_steps: ['靠近到最近对焦距离', '稳定支撑', '充足光线'],
    common_mistakes: ['抖动', '景深太浅'],
    practice_task: '用微距拍产品的纹理。',
    related_templates: ['tpl_prod_lipstick'], theory_text: '微距放大微观细节，展现质感。',
  }),

  // ===== 灯光 lighting =====
  t({
    id: 'tech_natural', name_cn: '自然光', name_en: 'Natural Light', category: 'lighting',
    suitable_types: ['vlog', 'travel'], emotion_tags: ['真实', '清新'],
    shooting_steps: ['面向窗户', '避免顶光', '利用黄金时刻'],
    common_mistakes: ['逆光过曝', '正午顶光阴影重'],
    practice_task: '用窗边自然光拍一个人像。',
    related_templates: [], theory_text: '自然光真实柔和，关键在选对时间与方向。',
  }),
  t({
    id: 'tech_soft_light', name_cn: '柔光', name_en: 'Soft Light', category: 'lighting',
    suitable_types: ['product', 'portrait'], emotion_tags: ['柔和', '高级'],
    shooting_steps: ['加柔光罩/柔光布', '光源面积越大越柔', '靠近主体'],
    common_mistakes: ['光源太小太硬'],
    practice_task: '用柔光拍一个无硬阴影的产品。',
    related_templates: ['tpl_prod_skincare'], theory_text: '柔光阴影过渡柔和，适合美妆与人像。',
  }),
  t({
    id: 'tech_low_key', name_cn: '低调光', name_en: 'Low Key', category: 'lighting',
    suitable_types: ['short_drama'], emotion_tags: ['神秘', '紧张'],
    shooting_steps: ['压暗环境', '单侧主光', '大面积阴影'],
    common_mistakes: ['暗部死黑无细节'],
    practice_task: '用低调光营造神秘氛围。', is_premium: true,
    related_templates: ['tpl_drama_reveal'], theory_text: '低调光以暗为主，营造神秘与张力。',
  }),
  t({
    id: 'tech_high_key', name_cn: '高调光', name_en: 'High Key', category: 'lighting',
    suitable_types: ['product'], emotion_tags: ['干净', '明快'],
    shooting_steps: ['多光均匀照亮', '减少阴影', '提亮背景'],
    common_mistakes: ['过曝丢失高光细节'],
    practice_task: '用高调光拍一个干净明快的产品。',
    related_templates: ['tpl_prod_skincare'], theory_text: '高调光明亮少阴影，给人干净明快印象。',
  }),
  t({
    id: 'tech_rembrandt', name_cn: '伦勃朗光', name_en: 'Rembrandt', category: 'lighting',
    suitable_types: ['portrait'], emotion_tags: ['立体', '经典'],
    shooting_steps: ['主光45度高位', '暗侧颧骨形成三角光斑', '补一点眼神光'],
    common_mistakes: ['三角光斑位置不对'],
    practice_task: '用伦勃朗光拍一个立体的人像。', is_premium: true,
    related_templates: ['tpl_talk_cinematic'], theory_text: '伦勃朗光在暗侧脸颊形成三角光斑，立体经典。',
  }),
  t({
    id: 'tech_shortside', name_cn: '暗侧光', name_en: 'Short Side Light', category: 'lighting',
    suitable_types: ['portrait', 'talking_head'], emotion_tags: ['高级', '情绪'],
    shooting_steps: ['光打在远离镜头的一侧', '近镜头侧留暗', '控制对比'],
    common_mistakes: ['把亮侧朝向镜头变成宽光'],
    practice_task: '用暗侧光拍一个有情绪的口播。', is_premium: true,
    related_templates: ['tpl_talk_cinematic'], theory_text: '暗侧光让靠近镜头一侧偏暗，更瘦更高级。',
  }),

  // ===== 转场 transition =====
  t({
    id: 'tech_occlusion', name_cn: '遮挡转场', name_en: 'Occlusion Cut', category: 'transition',
    suitable_types: ['travel', 'store'], emotion_tags: ['流畅'],
    shooting_steps: ['让前景物体扫过镜头', '在全黑/全满帧切点', '后段同样起幅'],
    common_mistakes: ['遮挡不彻底露出接缝'],
    practice_task: '用路过的人/柱子做一次遮挡转场。',
    related_templates: ['tpl_store_coffee'], theory_text: '遮挡转场利用前景物挡满画面来隐藏剪切点。',
  }),
  t({
    id: 'tech_match_cut', name_cn: '匹配剪辑', name_en: 'Match Cut', category: 'transition',
    suitable_types: ['short_drama', 'travel'], emotion_tags: ['巧思'],
    shooting_steps: ['前后镜头形状/动作相似', '在同一位置切', '保持运动连续'],
    common_mistakes: ['形状/位置不匹配'],
    practice_task: '用相似形状做一次匹配剪辑。', is_premium: true,
    related_templates: [], theory_text: '匹配剪辑用相似的形状或动作连接两个场景。',
  }),
  t({
    id: 'tech_whip_transition', name_cn: '甩镜转场', name_en: 'Whip Transition', category: 'transition',
    suitable_types: ['travel'], emotion_tags: ['节奏'],
    shooting_steps: ['结尾快速甩出', '下一段快速甩入', '同方向衔接'],
    common_mistakes: ['方向相反', '速度不一致'],
    practice_task: '用甩镜把两个场景连起来。',
    related_templates: ['tpl_travel_oner'], theory_text: '甩镜转场靠运动模糊衔接，节奏感强。',
  }),
  t({
    id: 'tech_speed_ramp', name_cn: '变速转场', name_en: 'Speed Ramp', category: 'transition',
    suitable_types: ['product', 'travel'], emotion_tags: ['炫酷', '动感'],
    shooting_steps: ['高帧率拍摄', '在动作点突然加速', '配合音乐节拍'],
    common_mistakes: ['帧率不够导致卡顿'],
    practice_task: '用变速做一个转身镜头。', is_premium: true,
    related_templates: ['tpl_prod_sneaker'], theory_text: '变速在快慢之间切换，强化动作冲击力。',
  }),

  // ===== 字幕 subtitle =====
  t({
    id: 'tech_sub_safe', name_cn: '字幕安全区', name_en: 'Title Safe Area', category: 'subtitle',
    suitable_types: ['talking_head', 'vlog'], emotion_tags: ['规范'],
    shooting_steps: ['字幕避开底部UI区', '9:16留出底部15%', '左右留边'],
    common_mistakes: ['字幕被平台UI遮挡'],
    practice_task: '把字幕放进安全区内。',
    related_templates: [], theory_text: '字幕安全区避免被平台按钮和刘海遮挡。',
  }),
  t({
    id: 'tech_sub_style', name_cn: '白字黑边', name_en: 'White Text Black Stroke', category: 'subtitle',
    suitable_types: ['talking_head'], emotion_tags: ['清晰'],
    shooting_steps: ['白色字体', '加黑色描边或半透底', '字号够大'],
    common_mistakes: ['浅底浅字看不清'],
    practice_task: '做一组白字黑边字幕。',
    related_templates: [], theory_text: '白字黑边在任何背景上都清晰可读。',
  }),
  t({
    id: 'tech_sub_break', name_cn: '智能断行', name_en: 'Smart Line Break', category: 'subtitle',
    suitable_types: ['talking_head'], emotion_tags: ['易读'],
    shooting_steps: ['单行15-20字', '不超过两行', '不拆词组/数字单位'],
    common_mistakes: ['一行太长', '在词中间断行'],
    practice_task: '把一段长字幕做智能断行。',
    related_templates: [], theory_text: '合理断行让字幕更易读，不破坏词义。',
  }),

  // ===== 声音 sound =====
  t({
    id: 'tech_jcut', name_cn: 'J-Cut', name_en: 'J-Cut', category: 'sound',
    suitable_types: ['store', 'short_drama'], emotion_tags: ['流畅'],
    shooting_steps: ['下一镜的声音先进来', '画面后切', '声音引导预期'],
    common_mistakes: ['声画同时切显得生硬'],
    practice_task: '做一次声音先入的J-Cut。', is_premium: true,
    related_templates: ['tpl_store_restaurant'], theory_text: 'J-Cut让下一镜声音先于画面出现，过渡更顺。',
  }),
  t({
    id: 'tech_lcut', name_cn: 'L-Cut', name_en: 'L-Cut', category: 'sound',
    suitable_types: ['short_drama', 'talking_head'], emotion_tags: ['延续'],
    shooting_steps: ['前一镜声音延续到下一镜', '画面先切声音后停'],
    common_mistakes: ['声音突然断掉'],
    practice_task: '做一次声音延续的L-Cut。', is_premium: true,
    related_templates: ['tpl_talk_monologue'], theory_text: 'L-Cut让上一镜声音延续到下一画面，情绪连贯。',
  }),
  t({
    id: 'tech_foley', name_cn: '拟音/Foley', name_en: 'Foley', category: 'sound',
    suitable_types: ['product', 'short_drama'], emotion_tags: ['真实', '质感'],
    shooting_steps: ['单独录制动作音', '对齐画面', '适度放大'],
    common_mistakes: ['音效与画面不同步'],
    practice_task: '为一个点击动作配拟音。',
    related_templates: ['tpl_prod_digital'], theory_text: '拟音补足动作细节声音，增强真实质感。',
  }),
  t({
    id: 'tech_ambience', name_cn: '环境声', name_en: 'Ambience', category: 'sound',
    suitable_types: ['travel', 'store'], emotion_tags: ['沉浸'],
    shooting_steps: ['录制现场底噪', '铺在整段下方', '音量压低'],
    common_mistakes: ['完全没有环境声显得很假'],
    practice_task: '录一段现场环境声铺底。',
    related_templates: ['tpl_travel_day_vlog'], theory_text: '环境声铺底让画面有空间真实感。',
  }),
]

export function getTechnique(id: string): Technique | undefined {
  return TECHNIQUES.find((t) => t.id === id)
}

// ===== 自动接入素材（src/assets/media 下按命名规范放文件即可生效） =====
for (const tech of TECHNIQUES) {
  tech.cover_image_url = techCover(tech.id)
  tech.demo_video_url = techDemo(tech.id)
  tech.bad_example_image_url = techBad(tech.id)
  tech.good_example_image_url = techGood(tech.id)
}

export const TECHNIQUE_CATEGORIES: TechniqueCategory[] = [
  'shot_size', 'framing', 'angle', 'composition', 'movement',
  'lens', 'lighting', 'transition', 'subtitle', 'sound',
]
