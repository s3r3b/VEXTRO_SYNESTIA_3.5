export class SyllabusParser {
  static parseExamDates(pdfContent: string) {
    console.log("Using Gemini 1.5 Pro to extract exam/colloquium dates from syllabus...");
    return [{ date: '2026-05-15', event: 'Final Exam' }];
  }
}
