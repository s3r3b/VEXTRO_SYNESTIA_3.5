import { Queue, Worker } from 'bullmq';

export const researchQueue = new Queue('DeepResearch');

const worker = new Worker('DeepResearch', async job => {
  console.log(`Executing background job: ${job.name}`);
});
