import { Alert } from 'react-native';

const REF_REGEX = /\(ref:\s*([^)]+)\)/i;

const extractReference = (message) => {
  const match = message?.match(REF_REGEX);
  return match ? match[1] : null;
};

export const createErrorReport = (error, context, fallback = 'Something went wrong') => {
  let message = fallback;
  let code = 'UNKNOWN';

  if (error?.response) {
    code = error.response.status;
    if (error.response.data?.message) {
      message = error.response.data.message;
    } else if (error.response.data?.detail) {
      message = error.response.data.detail;
    }
  } else if (error?.message) {
    message = error.message;
  } else if (typeof error === 'string') {
    message = error;
  }

  const reference = extractReference(message);

  const report = {
    success: false,
    context,
    code,
    reference,
    message,
  };

  return report;
};

export const logError = (report, extra = null) => {
  const payload = { ...report };
  if (extra) {
    payload.extra = extra;
  }
  console.error(`[${payload.context}]`, payload);
};

export const alertError = (report, title = 'Oops!') => {
  const message = report.reference
    ? `${report.message}\nReference: ${report.reference}`
    : report.message;
  Alert.alert(title, message);
};

export const handleAndAlertError = (error, context, fallback) => {
  const report = createErrorReport(error, context, fallback);
  logError(report);
  alertError(report);
  return report;
};

