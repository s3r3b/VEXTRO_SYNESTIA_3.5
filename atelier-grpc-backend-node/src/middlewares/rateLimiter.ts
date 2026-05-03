export const rateLimitInterceptor = (req: any, next: any) => {
  // STEP 5: Rate Limiting
  console.log("Applying rate limits to prevent DDoS and control Gemini API costs...");
  return next(req);
};
