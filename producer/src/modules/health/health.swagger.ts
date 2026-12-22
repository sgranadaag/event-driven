import type { ApiPropertyOptions } from '@nestjs/swagger';

export const HEALTH_SWAGGER = {
  API_TAG: 'Health',

  CHECK: {
    operation: {
      summary: 'Report that the process is up',
      description:
        'Answers as long as the HTTP server is running, for container ' +
        'healthchecks and probes. It does not check RabbitMQ: a broker outage ' +
        'shows up on the publish endpoints, not here.',
    },
    responses: {
      200: { description: 'The process is up.' },
    },
  },
} as const;

export const HEALTH_PROPERTY_SWAGGER = {
  STATUS: {
    description: 'Always `ok` while the process answers.',
    example: 'ok',
  },
  UPTIME: {
    description: 'Seconds since the process started.',
    example: 42.17,
  },
  TIMESTAMP: {
    description: 'When the check ran, in ISO 8601.',
    example: '2026-12-21T18:30:00.000Z',
  },
} satisfies Record<string, ApiPropertyOptions>;
