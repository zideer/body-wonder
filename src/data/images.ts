// =============================================================
// BodyWonder AI 插画资源清单（2.0）
// -------------------------------------------------------------
// 每一条 = 一张需要生成并保存到本地的原创 3D 卡通科学插画。
// 生成后把文件放到 public/images/<section>/<file>.<ext>，
// 并把 IMAGES_READY 置为 true，站点会自动把所有插画接入。
// -------------------------------------------------------------
// 统一风格后缀（追加到每个 prompt 末尾）：
export const STYLE_SUFFIX =
  ', premium 3D cartoon medical science illustration for children, realistic anatomical structure, soft cinematic lighting, beautiful materials, clean educational composition, scientifically accurate anatomy, friendly and engaging, high quality 3D render, National Geographic Kids inspired educational visual quality, soft bright colors, simple clean background, no text, no watermark, no labels'

export type ImageSection = 'hero' | 'organs' | 'systems' | 'life' | 'micro' | 'experiments'

export interface ImageAsset {
  key: string
  section: ImageSection
  file: string // 不含扩展名
  aspect: '16:9' | '1:1' | '4:5' | '3:4' | '4:3'
  caption: string // 中文说明，用于 figure 说明
  prompt: string // 完整生成提示词
}

// 所有图片是否已生成并放入 public/images。生成完成后改为 true。
export const IMAGES_READY = false

export const IMAGE_EXT = 'webp'

const A = (
  section: ImageSection,
  key: string,
  subject: string,
  caption: string,
  aspect: ImageAsset['aspect'] = '1:1',
): ImageAsset => ({
  key,
  section,
  file: key,
  aspect,
  caption,
  prompt: subject + STYLE_SUFFIX,
})

export const imageAssets: ImageAsset[] = [
  // ---------- A. 首页及品牌（8） ----------
  A('hero', 'hero-main', 'A cheerful cartoon child scientist in a white lab coat and round goggles standing beside a large glowing translucent human body model with visible internal organs like a magical science museum exhibit, floating cells and DNA strands, sky-blue background', '儿童科学家探索神奇人体世界', '16:9'),
  A('hero', 'body-transparent', 'A friendly transparent human body showing internal organs glowing softly inside, scientific cutaway style for children', '人体透明结构展示图', '3:4'),
  A('hero', 'organs-panorama', 'All major human organs arranged like a colorful museum display, brain heart lungs liver stomach kidneys intestine, educational overview', '人体器官全景图', '16:9'),
  A('hero', 'cells-micro', 'A dreamy microscopic world of glowing human cells floating, colorful and magical, macro 3D render', '人体细胞微观世界', '16:9'),
  A('hero', 'circulation-scene', 'A stylized 3D scene of glowing red blood flowing through branching vessels around a beating heart, educational and friendly', '人体血液循环场景', '16:9'),
  A('hero', 'nervous-scene', 'A stylized 3D scene of glowing neurons and a brain emitting soft electric signals, night-blue tones, educational', '神经系统探索场景', '16:9'),
  A('hero', 'digestion-scene', 'A stylized 3D scene of the digestive tract glowing warmly, food traveling through, friendly educational', '消化系统探索场景', '16:9'),
  A('hero', 'birth-scene', 'A gentle, warm, respectful educational 3D scene of a baby in the womb surrounded by soft light and amniotic fluid, science and cozy', '宝宝诞生与生命成长场景', '16:9'),

  // ---------- B. 主要器官（27） ----------
  A('organs', 'brain', 'An anatomically accurate cartoon 3D render of a human brain, soft pink and beige, gently smiling not overly anthropomorphic', '大脑', '1:1'),
  A('organs', 'cerebellum', 'An anatomically accurate cartoon 3D render of the human cerebellum, folded structure, soft colors', '小脑', '1:1'),
  A('organs', 'brainstem', 'An anatomically accurate cartoon 3D render of the human brainstem, smooth stalk shape, soft colors', '脑干', '1:1'),
  A('organs', 'heart', 'An anatomically accurate cartoon 3D render of a healthy human heart with major vessels, soft red, glowing gently', '心脏', '1:1'),
  A('organs', 'heart-atria', 'An anatomical cutaway 3D render of the heart showing the left and right atria clearly, educational', '左心房和右心房', '1:1'),
  A('organs', 'heart-ventricles', 'An anatomical cutaway 3D render of the heart showing the left and right ventricles and thick muscle wall, educational', '左心室和右心室', '1:1'),
  A('organs', 'heart-valves', 'An anatomical 3D render of heart valves as one-way doors inside the heart chambers, educational', '心脏瓣膜', '1:1'),
  A('organs', 'lungs', 'An anatomically accurate cartoon 3D render of a pair of human lungs with trachea, soft pink with blue airway, friendly', '肺', '1:1'),
  A('organs', 'trachea', 'An anatomical cartoon 3D render of the human trachea with cartilage rings, soft colors', '气管', '1:1'),
  A('organs', 'bronchi', 'An anatomical cartoon 3D render of the branching bronchi entering the lungs like a tree, educational', '支气管', '1:1'),
  A('organs', 'alveoli', 'A magnified 3D render of grape-like alveoli clusters wrapped in capillaries, gas exchange illustration', '肺泡', '1:1'),
  A('organs', 'stomach', 'An anatomically accurate cartoon 3D render of a human stomach, soft peach color, gentle', '胃', '1:1'),
  A('organs', 'esophagus', 'An anatomical cartoon 3D render of the esophagus connecting to the stomach, soft pink tube', '食道', '1:1'),
  A('organs', 'small-intestine', 'An anatomically accurate cartoon 3D render of coiled small intestine with villi detail, soft pink', '小肠', '1:1'),
  A('organs', 'large-intestine', 'An anatomically accurate cartoon 3D render of the large intestine framing the abdomen, soft pink', '大肠', '1:1'),
  A('organs', 'liver', 'An anatomically accurate cartoon 3D render of a human liver, deep reddish-brown, gentle friendly', '肝脏', '1:1'),
  A('organs', 'pancreas', 'An anatomically accurate cartoon 3D render of the human pancreas, soft yellow-orange, friendly', '胰腺', '1:1'),
  A('organs', 'gallbladder', 'An anatomically accurate cartoon 3D render of a small green gallbladder with bile duct, friendly', '胆囊', '1:1'),
  A('organs', 'kidney', 'An anatomically accurate cartoon 3D render of a human kidney with renal artery and vein, bean shape, soft red', '肾脏', '1:1'),
  A('organs', 'bladder', 'An anatomically accurate cartoon 3D render of the human urinary bladder, soft yellow, friendly', '膀胱', '1:1'),
  A('organs', 'spleen', 'An anatomically accurate cartoon 3D render of the human spleen, soft purple, friendly', '脾脏', '1:1'),
  A('organs', 'eyeball', 'An anatomical cutaway 3D render of a human eyeball showing cornea iris lens retina, educational', '眼球', '1:1'),
  A('organs', 'ear-inner', 'An anatomical 3D render of the inner ear showing cochlea and semicircular canals, educational', '耳朵内部结构', '1:1'),
  A('organs', 'nasal-cavity', 'An anatomical cutaway 3D render of the human nasal cavity and sinuses, educational', '鼻腔', '1:1'),
  A('organs', 'tongue', 'An anatomical cartoon 3D render of a human tongue with taste buds detail, friendly', '舌头', '1:1'),
  A('organs', 'skin-cross', 'An anatomical cross-section 3D render of human skin layers with hair follicle and sweat gland, educational', '皮肤横截面', '1:1'),
  A('organs', 'thyroid', 'An anatomically accurate cartoon 3D render of the thyroid gland like a butterfly on the trachea, friendly', '甲状腺', '1:1'),

  // ---------- C. 人体系统（15） ----------
  A('systems', 'skeleton', 'A complete child-friendly 3D skeleton showing all major bones, soft ivory color, educational anatomy', '人体骨骼系统', '3:4'),
  A('systems', 'muscles', 'A complete 3D muscular system showing major muscle groups on a friendly body silhouette, educational', '人体肌肉系统', '3:4'),
  A('systems', 'circulatory', 'The complete human circulatory system of heart and blood vessels shown as a glowing tree, educational', '人体循环系统', '3:4'),
  A('systems', 'respiratory', 'The complete human respiratory system from nose to lungs, glowing blue airway, educational', '人体呼吸系统', '3:4'),
  A('systems', 'digestive', 'The complete human digestive system from mouth to intestine in a transparent body, educational', '人体消化系统', '3:4'),
  A('systems', 'nervous', 'The complete human nervous system of brain spinal cord and nerves glowing, educational', '人体神经系统', '3:4'),
  A('systems', 'immune', 'The human immune system with lymph nodes and white blood cells defending, friendly educational', '人体免疫系统', '3:4'),
  A('systems', 'urinary', 'The complete human urinary system with kidneys ureters bladder, educational', '人体泌尿系统', '3:4'),
  A('systems', 'endocrine', 'The human endocrine glands shown on a friendly body silhouette, colorful, educational', '人体内分泌系统', '3:4'),
  A('systems', 'lymphatic', 'The human lymphatic system network with lymph nodes, soft green, educational', '人体淋巴系统', '3:4'),
  A('systems', 'reproductive-male', 'An age-appropriate, scientific, non-explicit educational 3D diagram of the male reproductive system for children, neutral and respectful', '男性生殖系统（适龄科学教育图）', '3:4'),
  A('systems', 'reproductive-female', 'An age-appropriate, scientific, non-explicit educational 3D diagram of the female reproductive system for children, neutral and respectful', '女性生殖系统（适龄科学教育图）', '3:4'),
  A('systems', 'skin-structure', 'A friendly 3D cross-section of human skin showing epidermis dermis and hypodermis, educational', '人体皮肤结构', '3:4'),
  A('systems', 'organ-map', 'A transparent child body with all major organs in correct relative positions, labeled by shape only, educational', '人体主要器官位置关系图', '3:4'),
  A('systems', 'cell-structure', 'A friendly 3D animal cell model with nucleus mitochondria and membrane, educational', '人体细胞结构图', '1:1'),

  // ---------- D. 生命诞生与成长（12） ----------
  A('life', 'sperm-egg', 'A scientific, gentle 3D illustration of a sperm and an egg cell about to meet, soft pink and cream, educational', '精子和卵子', '4:3'),
  A('life', 'fertilization', 'A scientific 3D illustration of fertilization where a sperm enters an egg, warm and respectful, educational', '精子与卵子的受精过程', '4:3'),
  A('life', 'early-embryo', 'A scientific 3D illustration of an early embryo, a small ball of cells, soft warm light', '早期胚胎发育', '1:1'),
  A('life', 'cell-division', 'A scientific 3D illustration of early embryo cells dividing, clean educational diagram', '胚胎细胞分裂', '1:1'),
  A('life', 'fetus-uterus', 'A warm, respectful 3D educational illustration of a fetus developing inside the uterus, cozy and scientific', '子宫内部胎儿发育示意图', '3:4'),
  A('life', 'placenta', 'A scientific 3D illustration of the placenta with blood vessels, educational and gentle', '胎盘结构', '1:1'),
  A('life', 'umbilical-cord', 'A scientific 3D illustration of the umbilical cord connecting fetus and placenta, educational', '脐带结构', '1:1'),
  A('life', 'amniotic', 'A gentle 3D illustration of a fetus floating in amniotic fluid, warm and safe, educational', '羊水及胎儿生长环境', '3:4'),
  A('life', 'fetus-stages', 'A scientific 3D chart showing fetus at different development stages, gentle and educational', '胎儿不同阶段发育', '16:9'),
  A('life', 'newborn', 'A soft, warm 3D illustration of a newborn baby wrapped in a blanket, gentle and friendly', '宝宝出生后的新生儿', '1:1'),
  A('life', 'infant-child', 'A friendly 3D illustration of a baby growing into a child, gentle and warm', '婴儿到儿童成长', '16:9'),
  A('life', 'growth-timeline', 'A friendly 3D timeline illustration from child to adult, gentle and educational', '从儿童到成年人的成长时间轴', '16:9'),

  // ---------- E. 微观世界（12） ----------
  A('micro', 'cell', 'A friendly 3D render of a human cell with organelles, glowing and colorful, educational', '人体细胞', '1:1'),
  A('micro', 'membrane', 'A magnified 3D render of a cell membrane with phospholipid bilayer, educational', '细胞膜', '1:1'),
  A('micro', 'nucleus', 'A 3D render of a cell nucleus with DNA inside, glowing, educational', '细胞核', '1:1'),
  A('micro', 'mitochondria', 'A 3D render of a mitochondrion with folded inner membrane, glowing, educational', '线粒体', '1:1'),
  A('micro', 'dna', 'A beautiful 3D render of a DNA double helix, glowing blue and white, educational', 'DNA双螺旋', '1:1'),
  A('micro', 'red-blood-cell', 'A 3D render of red blood cells, biconcave disc shapes, glowing red, educational', '红细胞', '1:1'),
  A('micro', 'white-blood-cell', 'A 3D render of a white blood cell with pseudopods, friendly defender, educational', '白细胞', '1:1'),
  A('micro', 'platelet', 'A 3D render of platelets, small cell fragments, glowing, educational', '血小板', '1:1'),
  A('micro', 'neuron', 'A beautiful 3D render of a neuron with dendrites and axon, glowing, educational', '神经元', '1:1'),
  A('micro', 'bacteria', 'A friendly 3D render of several bacteria with flagella, colorful, educational', '细菌', '1:1'),
  A('micro', 'virus', 'A 3D render of a virus with spikes, soft purple, educational not scary', '病毒', '1:1'),
  A('micro', 'antibody', 'A 3D render of antibodies binding to a pathogen, glowing, educational', '抗体与免疫细胞', '1:1'),

  // ---------- F. 趣味科学与实验（10） ----------
  A('experiments', 'exp-lung-model', 'A cheerful 3D illustration of a homemade lung model made from a bottle and balloons for kids, educational', '自制肺模型实验', '4:3'),
  A('experiments', 'exp-microscope', 'A 3D illustration of a friendly child looking through a microscope at glowing cells, educational', '显微镜观察实验', '4:3'),
  A('experiments', 'exp-blood', 'A 3D illustration of blood cells under a microscope slide, educational and colorful', '血液观察实验', '4:3'),
  A('experiments', 'exp-digestion', 'A 3D illustration of a cookie being broken down in a jar, simulating digestion, educational', '消化过程实验', '4:3'),
  A('experiments', 'exp-skeleton-model', 'A 3D illustration of a child building a skeleton model, educational and fun', '骨骼模型实验', '4:3'),
  A('experiments', 'exp-scientist-lab', 'A friendly 3D scientists laboratory with kids doing safe science experiments, warm lighting', '科学家实验室', '4:3'),
  A('experiments', 'exp-movement', 'A 3D illustration of children running and jumping showing how muscles and bones move, educational', '人体运动实验', '4:3'),
  A('experiments', 'exp-heart-pulse', 'A 3D illustration of a child feeling their own pulse beside a glowing heart, educational', '心跳与脉搏实验', '4:3'),
  A('experiments', 'exp-fingerprint', 'A 3D illustration of fingerprint collection with tape and pencil, educational and fun', '指纹采集实验', '4:3'),
  A('experiments', 'exp-balance', 'A 3D illustration of a child balancing on one foot with a glowing vestibular system, educational', '平衡挑战实验', '4:3'),
]

export const topicImageKey: Record<string, string> = {
  'life-origin': 'birth-scene',
  'brain-nervous': 'brain',
  'heart-blood': 'heart',
  respiratory: 'lungs',
  digestive: 'digestive',
  'skeletal-muscle': 'skeleton',
  senses: 'eyeball',
  'skin-protection': 'skin-structure',
  immune: 'immune',
  'sleep-growth': 'nervous-scene',
  'growth-change': 'growth-timeline',
  'super-organs': 'organs-panorama',
}

export const organImageKey: Record<string, string> = {
  brain: 'brain',
  eyes: 'eyeball',
  thyroid: 'thyroid',
  lungs: 'lungs',
  heart: 'heart',
  liver: 'liver',
  stomach: 'stomach',
  gallbladder: 'gallbladder',
  spleen: 'spleen',
  pancreas: 'pancreas',
  kidneys: 'kidney',
  intestines: 'small-intestine',
  bladder: 'bladder',
  muscles: 'muscles',
  bones: 'skeleton',
}

export const imageByKey = (key: string): ImageAsset | undefined => imageAssets.find((i) => i.key === key)

export const imagePath = (asset: ImageAsset): string =>
  `${import.meta.env.BASE_URL}images/${asset.section}/${asset.file}.${IMAGE_EXT}`

export const imagesBySection = (section: ImageSection): ImageAsset[] =>
  imageAssets.filter((i) => i.section === section)
