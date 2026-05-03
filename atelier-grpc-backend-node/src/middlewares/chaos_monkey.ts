export const chaosMonkeyInterceptor = (req: any, next: any) => {
  // STEP 1: Drop 5% of packets intentionally
  if (Math.random() < 0.05) {
    console.log("Chaos Monkey: Dropping gRPC packet intentionally to test resilience.");
    throw new Error("Chaos Monkey Packet Drop");
  }
  return next(req);
};
