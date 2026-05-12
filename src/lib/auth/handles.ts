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
      message: "ID는 영문, 숫자, 밑줄만 사용해 3-20자로 입력해주세요.",
    };
  }

  return {
    ok: true,
    handle: normalizedHandle,
    message: "",
  };
}
