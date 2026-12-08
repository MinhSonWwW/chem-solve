/**
 * Bộ ngôn ngữ tiếng Việt (Human Copy) cho Sci-Solve.
 * Giọng: như một thầy/cô gần gũi — ngắn, cụ thể, khích lệ, không phóng đại.
 * Tránh: cường điệu ("đỉnh nóc", "huyền thoại"), emoji, hứa hẹn XP không đúng thực tế.
 */

import {
  CHEM_CORRECT_PRAISE_LINES,
  BIO_CORRECT_PRAISE_LINES,
  PHYSICS_CORRECT_PRAISE_LINES,
  ALL_CORRECT_PRAISE_LINES,
} from './voiceScripts';

export * from './voiceScripts';

export const copyVi = {
  app: {
    title: 'Sci-Solve',
    subtitle: 'Luyện Khoa học tự nhiên lớp 6–9',
    welcome: 'Chào bạn! Hôm nay mình học bài nào?',
    startLesson: 'Bắt đầu bài học',
    continue: 'Học tiếp',
    checkAnswer: 'Kiểm tra câu trả lời',
    nextStep: 'Bước tiếp theo',
    tryAgain: 'Thử lại',
    understood: 'Đã hiểu',
  },

  auth: {
    login: 'Đăng nhập',
    register: 'Đăng ký',
    loginTitle: 'Chào mừng trở lại!',
    registerTitle: 'Tạo tài khoản',
    namePlaceholder: 'Tên hiển thị',
    emailPlaceholder: 'Email của bạn',
    passwordPlaceholder: 'Mật khẩu',
    createPasswordPlaceholder: 'Tạo mật khẩu (≥ 6 ký tự)',
    confirmPasswordPlaceholder: 'Xác nhận mật khẩu',
    forgotPassword: 'Quên mật khẩu?',
    loginButton: 'Đăng nhập',
    registerButton: 'Tạo tài khoản',
    processing: 'Đang xử lý...',
    or: 'hoặc',
    continueWithGoogle: 'Tiếp tục với Google',
    continueWithFacebook: 'Tiếp tục với Facebook',
    continueWithGithub: 'Tiếp tục với GitHub',
    terms: 'Điều khoản sử dụng',
    privacy: 'Chính sách bảo mật',
    termsNote: 'Khi tiếp tục, bạn đồng ý với',
    and: 'và',
    ofUs: 'của chúng mình.',
    successWelcome: 'Xong rồi, mình bắt đầu học nhé.',
    redirecting: 'Đang chuyển hướng...',
    logout: 'Đăng xuất',
    passwordStrength: {
      weak: 'Yếu',
      medium: 'Trung bình',
      fair: 'Khá',
      strong: 'Mạnh',
      veryStrong: 'Rất mạnh',
    },
    errors: {
      nameRequired: 'Hãy cho mình biết tên của bạn nhé!',
      emailRequired: 'Nhập email để tiếp tục nào!',
      emailInvalid: 'Email chưa đúng định dạng rồi!',
      passwordRequired: 'Đừng quên mật khẩu nhé!',
      passwordTooShort: 'Mật khẩu cần ít nhất 6 ký tự!',
      confirmPasswordMismatch: 'Mật khẩu xác nhận chưa khớp!',
      emailNotFound: 'Không tìm thấy tài khoản với email này.',
      wrongPassword: 'Mật khẩu không chính xác. Vui lòng thử lại.',
      emailExists: 'Email này đã được đăng ký. Hãy đăng nhập hoặc dùng email khác.',
    },
  },

  lab: {
    temperatureTitle: 'Nhiệt độ ống nghiệm',
    temperature: {
      cold: 'Lạnh',
      room: 'Phòng',
      hot: 'Nóng',
    },
    temperatureHint: {
      cold: 'Ngâm trong cốc nước đá, khoảng 5 °C',
      room: 'Để trên giá, khoảng 25 °C',
      hot: 'Hơ trên đèn cồn, khoảng 70 °C. Nhớ hướng miệng ống ra xa người.',
    },
    temperatureEffect: 'Ảnh hưởng của nhiệt độ:',
    reagentGroups: {
      all: 'Tất cả',
      acid: 'Acid',
      base: 'Base',
      salt: 'Muối',
      metal: 'Kim loại',
      oxide: 'Oxide',
      indicator: 'Chỉ thị',
      other: 'Khác',
    },
    reactionFound: 'Phát hiện hiện tượng phản ứng!',
    noVisibleChange: 'Không thấy hiện tượng đặc trưng',
    balancer: {
      title: 'Tự cân bằng phương trình',
      hint: 'Gõ công thức hai vế, không cần hệ số. Ví dụ: Al + O2 -> Al2O3',
      button: 'Cân bằng',
      how: 'Xem cách tìm hệ số',
      unknowns: 'Đặt ẩn cho hệ số:',
      solve: 'Mỗi nguyên tố có số nguyên tử hai vế bằng nhau. Giải hệ này bằng cách khử dần từng ẩn (Gauss-Jordan), rồi chọn bộ số nguyên nhỏ nhất.',
      errors: {
        syntax: 'Mình chưa đọc được phương trình. Viết hoa đúng kí hiệu (Fe, không phải fe) và có dấu -> ở giữa nhé.',
        element: 'Có nguyên tố chỉ xuất hiện ở một vế. Em kiểm tra lại các chất nhé.',
        none: 'Không có bộ hệ số nào cân bằng được. Em xem lại công thức các chất.',
        many: 'Phương trình này có nhiều cách cân bằng, có thể đang gộp hai phản ứng. Em tách ra nhé.',
      },
    },
    /** Download of PhET sims for offline use (counted in sims). */
    phetOffline: {
      label: 'Tiến độ tải mô phỏng để dùng khi mất mạng',
      downloading: (done: number, total: number) => `Đang tải mô phỏng để dùng khi mất mạng: ${done}/${total}`,
      paused: (done: number, total: number) => `Đã tải ${done}/${total} mô phỏng. Khi có mạng, app sẽ tự tải tiếp.`,
      ready: (total: number) => `Đã tải đủ ${total} mô phỏng, dùng được cả khi mất mạng.`,
    },
  },

  review: {
    title: 'Ôn tập câu sai',
    emptyNothing: 'Chưa có câu sai nào để ôn. Câu nào em làm sai sẽ được lưu vào đây để ôn lại.',
    emptyNotDue: (count: number) =>
      `Em đã ôn hết các câu đến hạn. Còn ${count} câu đang chờ tới ngày ôn tiếp theo.`,
    dueCount: (count: number) => (count > 0 ? `${count} câu cần ôn` : 'Chưa có câu cần ôn'),
    widgetText: 'Câu nào em làm sai sẽ được lưu lại và nhắc ôn theo lịch: ôn đúng thì lâu sau mới hỏi lại, sai thì hỏi lại sớm.',
  },

  theory: {
    quickCheckCorrect: 'Chính xác!',
    quickCheckWrong: 'Chưa đúng. Đáp án đúng được tô xanh.',
  },

  exercise: {
    correctHeadings: [
      'Đúng rồi!',
      'Chính xác!',
      'Làm tốt lắm!',
      'Chuẩn!',
    ],
    correctSubtitles: [
      'Bạn nắm được dạng bài này rồi.',
      'Lập luận rất gọn.',
      'Giữ nhịp này nhé.',
      'Bài này khó mà bạn vẫn làm đúng.',
    ],
    wrongHeadings: [
      'Chưa đúng',
      'Gần được rồi',
      'Thử lại nhé',
    ],
    wrongSubtitles: [
      'Đọc gợi ý bên dưới rồi làm lại.',
      'Xem lại từng bước, chỗ sai thường nằm ở một chi tiết nhỏ.',
      'Sai một lần giúp nhớ lâu hơn. Xem lời giải nhé.',
    ],
    partialHeadings: [
      'Gần đúng rồi!',
      'Được một nửa rồi',
    ],
    partialSubtitles: [
      'Hướng đi đúng, kiểm tra lại điều kiện hoặc đơn vị.',
      'Còn một phần nữa thôi.',
    ],
    hint: 'Gợi ý',
    explanation: 'Giải thích',
    solution: 'Đáp án',
    attemptsLeft: (count: number) => `Còn ${count} lượt thử`,
  },
  streak: {
    title: 'Chuỗi ngày học',
    keepFireAlive: 'Mỗi ngày làm ít nhất 1 bài để giữ chuỗi.',
    levels: {
      starter: 'Khởi đầu tốt. Mai quay lại nhé.',
      building: (days: number) => `${days} ngày liên tiếp. Thói quen đang hình thành.`,
      master: (days: number) => `${days} ngày liên tiếp, rất đều đặn.`,
      legend: (days: number) => `${days} ngày liên tiếp. Ít ai giữ được lâu như vậy.`,
    },
  },
  shop: {
    title: 'Cửa hàng',
    desc: 'Đổi đá quý kiếm được khi học lấy tim, khiên và XP.',
    balance: 'Đá quý',
    groups: { hearts: 'Tim', boosts: 'Hỗ trợ học' },
    items: {
      heartSingle: { title: '1 tim', desc: 'Thêm 1 tim để làm tiếp bài đang dở.' },
      heartFull: {
        title: 'Đầy tim',
        desc: (max: number, saving: number) => `Nạp đủ ${max} tim một lần, rẻ hơn mua lẻ ${saving} đá quý.`,
      },
      streakFreeze: { title: 'Khiên giữ chuỗi', desc: 'Giữ chuỗi ngày học khi em nghỉ 1 ngày. Có tối đa 2 khiên.' },
      xpBoost: { title: 'Nhân đôi XP', desc: 'Mọi bài làm trong 15 phút được gấp đôi XP.' },
      chest: { title: 'Rương ngẫu nhiên', desc: 'Ra một trong ba: 150–300 đá quý, 2 tim hoặc 60 XP.' },
    },
    status: {
      hearts: (hearts: number, max: number, minutes: number) => `${hearts}/${max}, tự hồi 1 tim mỗi ${minutes} phút`,
      fullHearts: 'Đã đầy',
      maxShield: 'Đã đủ',
      shields: (count: number, max: number) => `Đang có ${count}/${max} khiên`,
      activeBoost: (time: string) => `Đang bật, còn ${time}`,
      needMoreGems: (amount: number) => `Thiếu ${amount}`,
      opening: 'Đang mở',
    },
    buy: (item: string, price: number) => `Mua ${item} với ${price} đá quý`,
    toast: {
      heart: 'Đã thêm 1 tim.',
      fullHearts: 'Đã nạp đầy tim.',
      shield: 'Đã thêm 1 khiên giữ chuỗi.',
      xp: 'Đã bật nhân đôi XP trong 15 phút.',
    },
    chest: {
      gems: (amount: number) => `Rương ra ${amount} đá quý.`,
      hearts: 'Rương ra 2 tim.',
      xp: 'Rương ra 60 XP.',
    },
  },
  sessionComplete: {
    practiceTitle: 'Xong buổi luyện tập',
    learnTitle: 'Xong bài học',
    practiceBadge: 'Luyện tập',
    learnBadge: 'Hoàn thành',
    perfectSub: 'Không sai câu nào.',
    goodSub: (correct: number, total: number) =>
      `Bạn làm đúng ${correct}/${total} câu.`,
    continueButton: 'Học tiếp',
  },
  voice: {
    chem: CHEM_CORRECT_PRAISE_LINES,
    bio: BIO_CORRECT_PRAISE_LINES,
    physics: PHYSICS_CORRECT_PRAISE_LINES,
    allCorrect: ALL_CORRECT_PRAISE_LINES,
  },
};

/** Lấy ngẫu nhiên câu chúc mừng khi làm đúng */
export function getRandomCorrectPraise(): { heading: string; subtitle: string } {
  const headings = copyVi.exercise.correctHeadings;
  const subs = copyVi.exercise.correctSubtitles;
  return {
    heading: headings[Math.floor(Math.random() * headings.length)],
    subtitle: subs[Math.floor(Math.random() * subs.length)],
  };
}

/** Lấy ngẫu nhiên lời khuyên nhủ ân cần khi làm sai */
export function getRandomWrongCheer(): { heading: string; subtitle: string } {
  const headings = copyVi.exercise.wrongHeadings;
  const subs = copyVi.exercise.wrongSubtitles;
  return {
    heading: headings[Math.floor(Math.random() * headings.length)],
    subtitle: subs[Math.floor(Math.random() * subs.length)],
  };
}

/** Lấy lời khen ngợi chuỗi ngày theo số ngày streak */
export function getStreakPraise(streakDays: number): string {
  if (streakDays <= 2) return copyVi.streak.levels.starter;
  if (streakDays <= 6) return copyVi.streak.levels.building(streakDays);
  if (streakDays <= 29) return copyVi.streak.levels.master(streakDays);
  return copyVi.streak.levels.legend(streakDays);
}
