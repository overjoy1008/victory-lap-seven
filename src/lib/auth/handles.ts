const HANDLE_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;

export function normalizeHandle(handle: string) {
  return handle.trim().toLowerCase();
}

export function validateHandle(handle: string) {
  const normalizedHandle = normalizeHandle(handle);

  if (!HANDLE_PATTERN.test(normalizedHandle)) {
    return {
      ok: false,
      handle: normalizedHandle,
      message: "ID must be 3-20 characters and use only letters, numbers, or underscores.",
    };
  }

  return {
    ok: true,
    handle: normalizedHandle,
    message: "",
  };
}
