import 'bullmq';

declare module 'bullmq' {
  interface BaseJobOptions {
    repeat?: {
      every?: number;
      pattern?: string;
      cron?: string;
      limit?: number;
      immediately?: boolean;
    };
  }
  interface JobsOptions {
    repeat?: {
      every?: number;
      pattern?: string;
      cron?: string;
      limit?: number;
      immediately?: boolean;
    };
  }
}
