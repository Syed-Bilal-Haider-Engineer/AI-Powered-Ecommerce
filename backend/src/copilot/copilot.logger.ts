type LogFields = Record<string, string | number | boolean | null>;

const write = (level: 'info' | 'error', event: string, fields: LogFields) => {
  const line = JSON.stringify({
    scope: 'copilot',
    level,
    event,
    at: new Date().toISOString(),
    ...fields,
  });

  if (level === 'error') {
    console.error(line);
    return;
  }

  console.info(line);
};

export const copilotLog = {
  info(event: string, fields: LogFields = {}) {
    write('info', event, fields);
  },
  error(event: string, fields: LogFields = {}) {
    write('error', event, fields);
  },
};
