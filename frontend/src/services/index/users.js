import axiosInstance from "../../utils/axiosInstance";

export const signup = async ({ name, email, password, role }) => {
  try {
    const { data } = await axiosInstance.post("/api/users/register", {
      name,
      email,
      password,
      role,
    });
    return data;
  } catch (error) {
    if (error.response && error.response.data)
      throw new Error(error.response.data);
    throw new Error(error.message);
  }
};

export const login = async ({ email, password }) => {
  try {
    const { data } = await axiosInstance.post("/api/users/login", {
      email,
      password,
    });
    return data;
  } catch (error) {
    if (error.response && error.response.data)
      throw new Error(error.response.data);
    throw new Error(error.message);
  }
};

export const getUserProfile = async ({ token }) => {
  try {
    const { data } = await axiosInstance.get("/api/users/profile", {
      headers: { Authorization: `Bearer ${token}` },
      withCredentials: true,
    });
    return data;
  } catch (error) {
    if (error.response && error.response.data.message)
      throw new Error(error.response.data.message);
    throw new Error(error.message);
  }
};

export const updateProfile = async ({ token, userData }) => {
  try {
    const { data } = await axiosInstance.put("/api/users/updateProfile", userData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return data;
  } catch (error) {
    if (error.response && error.response.data.message)
      throw new Error(error.response.data.message);
    throw new Error(error.message);
  }
};

export const updateProfilePicture = async ({ token, formData }) => {
  try {
    const { data } = await axiosInstance.put(
      "/api/users/updateProfilePicture",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return data;
  } catch (error) {
    if (error.response && error.response.data.message)
      throw new Error(error.response.data.message);
    throw new Error(error.message);
  }
};
