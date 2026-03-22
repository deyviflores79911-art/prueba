// Add your business logic services here
export const HealthService = {
  checkStatus: () => {
    return {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    };
  }
};
