type RequestAuthContext = {
  accessToken: string | null;
};

type AuthContextGetter = () => RequestAuthContext;

let getAuthContext: AuthContextGetter = () => ({
  accessToken: null,
});

export function setRequestContextGetter(getter: AuthContextGetter) {
  getAuthContext = getter;
}

function buildAuthHeaders(accessToken: string | null) {
  if (!accessToken) {
    return {};
  }

  return { Authorization: `Bearer ${accessToken}` };
}

export function getRequestContextHeaders() {
  const { accessToken } = getAuthContext();
  return buildAuthHeaders(accessToken);
}
