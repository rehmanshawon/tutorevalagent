import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns service health', () => {
    const controller = new HealthController();
    const health = controller.getHealth();

    expect(health.status).toBe('ok');
    expect(health.service).toBe('tutoreval-api');
    expect(new Date(health.timestamp).toString()).not.toBe('Invalid Date');
  });
});
