export function getErrorDescriptor(error) {
  const status = error?.message?.match(/Request failed: (\d+)/)?.[1];

  if (status) {
    return {
      key: "error.requestFailed",
      values: { status: Number(status) },
    };
  }

  return { key: "error.network", values: {} };
}

export function localizeError(error, t, fallbackKey) {
  const descriptor = getErrorDescriptor(error);
  if (descriptor.key === "error.network" && !(error instanceof TypeError)) {
    return t(fallbackKey);
  }
  return t(descriptor.key, descriptor.values);
}
