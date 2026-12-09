const IMGBB_API_KEY = "32b7662b86daaa211f6f10c2ae27ad1c";
const ENDPOINT = "https://api.imgbb.com/1/upload";

export const uploadImage = async (file) => {
  if (!file) {
    throw new Error("No se seleccionó ningún archivo de imagen.");
  }

  const formData = new FormData();
  formData.append("image", file);

  try {
    const response = await fetch(`${ENDPOINT}?key=${IMGBB_API_KEY}`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status} al subir la imagen.`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data?.error?.message || "Error al subir la imagen a ImgBB.");
    }

    const imageUrl = data?.data?.url || data?.data?.display_url;
    if (!imageUrl) {
      throw new Error("ImgBB no devolvió una URL válida.");
    }

    return imageUrl;
  } catch (error) {
    console.error("ImgBB error:", error);
    throw error;
  }
};