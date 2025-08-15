import axios from "axios";

/**
 * Logs out the current user by calling the backend logout endpoint.
 * 
 * @returns {Promise<boolean>} Returns `true` if logout succeeded, `false` otherwise.
 */

export default async function logout(): Promise<boolean> {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND_PATH}/api/logout`,
      {},
      { withCredentials: true }
    );

    if (response?.data?.message === "User logged Out") {
      return true;
    }

    console.warn("[Logout]: Unexpected response format:", response.data);
    return false;
  } catch (err) {
    const error = err as unknown as { message?: string; response?: any };

    console.error("[Logout Error]:", {
      message: error?.message,
      status: error?.response?.status,
      data: error?.response?.data,
    });

    return false;
  }
}
