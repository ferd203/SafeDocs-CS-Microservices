// src/controllers/fileController.js
import { supabase } from "../supabasseClient.js";

console.log(process.env.SUPABASE_BUCKET);

// 🔹 Upload d’un fichier
export const uploadFile = async (req, res) => {
  try {
    const { name, content } = req.body; // base64
    const userId = req.user.id;

    if (!name || !content)
      return res.status(400).json({ error: "Nom ou contenu manquant" });

    const path = `${userId}/${Date.now()}_${name}`;

    const { error: uploadError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .upload(path, Buffer.from(content, "base64"));

    if (uploadError) throw uploadError;

    const { data: publicData } = supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .getPublicUrl(path);

    const publicUrl = publicData.publicUrl;

    const { error: insertError } = await supabase.from("files").insert([
      { filename: name, url: publicUrl, user_id: userId },
    ]);

    if (insertError) throw insertError;

    res.status(201).json({ message: "Fichier téléversé", url: publicUrl });
  } catch (error) {
    res.status(500).json({ error: error.message+process.env.SUPABASE_BUCKET });
  }
};

// 🔹 Lister les fichiers de l’utilisateur
export const listFiles = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("files")
      .select("*")
      .eq("user_id", req.user.id)
      .order("id", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔹 Supprimer un fichier
export const deleteFile = async (req, res) => {
  try {
    const fileId = req.params.id;
    const { data, error: selectError } = await supabase
      .from("files")
      .select("url")
      .eq("id", fileId)
      .eq("user_id", req.user.id)
      .single();

    if (selectError) throw selectError;

    const fileUrl = data.url;
    const filePath = fileUrl.split("/storage/v1/object/public/uploads/")[1];

    await supabase.storage.from(process.env.SUPABASE_BUCKET).remove([filePath]);
    await supabase.from("files").delete().eq("id", fileId);

    res.json({ message: "Fichier supprimé" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
