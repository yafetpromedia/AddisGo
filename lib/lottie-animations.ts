export const lottieAnimations = {
  gpsPulse:
    "https://assets9.lottiefiles.com/packages/lf20_kyu7a3cw.json",
  taxi:
    "https://assets3.lottiefiles.com/packages/lf20_uz9p9mkt.json",
  navigation:
    "https://assets10.lottiefiles.com/packages/lf20_ashyhaih.json",
  success:
    "https://assets4.lottiefiles.com/packages/lf20_jbrw3hcz.json",
  loading:
    "https://assets2.lottiefiles.com/packages/lf20_p8bfn5to.json",
} as const;

export type LottieAnimationKey = keyof typeof lottieAnimations;
