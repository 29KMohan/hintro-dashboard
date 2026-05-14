const BASE_URL = "https://mock-backend-hintro.vercel.app";

export const getProfile = async (userId) => {
  const response = await fetch(`${BASE_URL}/api/auth/profile`, {
    headers: {
      "x-user-id": userId,
    },
  });

  return response.json();
};

export const getStats = async (userId) => {
  const response = await fetch(`${BASE_URL}/api/call-sessions/stats`, {
    headers: {
      "x-user-id": userId,
    },
  });

  return response.json();
};

export const getCallHistory = async (userId) => {
  const response = await fetch(
    `${BASE_URL}/api/call-sessions?limit=10`,
    {
      headers: {
        "x-user-id": userId,
      },
    }
  );

  return response.json();
};