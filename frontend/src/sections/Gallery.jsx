import { useMemo, useState } from "react";
import { ImagePlus, Trash2, Upload, Play } from "lucide-react";
import { galleryCategories, galleryItems } from "../data/siteData.js";
import "../Style/Gallery.css";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showUploader, setShowUploader] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadedGallery, setUploadedGallery] = useState(() => {
    const savedGallery = window.localStorage.getItem("amitTentHouseGallery");
    return savedGallery ? JSON.parse(savedGallery) : [];
  });
  const [playingVideoId, setPlayingVideoId] = useState(null);

  const defaultGallery = useMemo(
    () => galleryItems.map((item) => ({ ...item, removable: false })),
    []
  );
  const allGalleryItems = useMemo(
    () => [...uploadedGallery, ...defaultGallery],
    [defaultGallery, uploadedGallery]
  );

  const filteredGallery = useMemo(() => {
    if (activeCategory === "All") return allGalleryItems;
    return allGalleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allGalleryItems]);

  const addImages = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const imageFiles = formData.getAll("images").filter((file) => file.size > 0);
    const videoFiles = formData.getAll("videos").filter((file) => file.size > 0);
    const category = formData.get("category");
    const title = formData.get("title") || "Uploaded Event";

    const totalFiles = imageFiles.length + videoFiles.length;
    if (totalFiles === 0) {
      setUploadStatus("Please choose at least one image or video.");
      return;
    }

    const newItems = [];

    // Process images
    await Promise.all(
      imageFiles.map(
        (file, index) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                id: `${Date.now()}-img-${index}-${file.name}`,
                category,
                removable: true,
                title: imageFiles.length > 1 ? `${title} Image ${index + 1}` : title,
                image: reader.result,
                type: "image"
              });
            reader.onerror = reject;
            reader.readAsDataURL(file);
          })
      )
    ).then((images) => newItems.push(...images));

    // Process videos
    await Promise.all(
      videoFiles.map(
        (file, index) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                id: `${Date.now()}-vid-${index}-${file.name}`,
                category,
                removable: true,
                title: videoFiles.length > 1 ? `${title} Video ${index + 1}` : title,
                image: reader.result,
                type: "video"
              });
            reader.onerror = reject;
            reader.readAsDataURL(file);
          })
      )
    ).then((videos) => newItems.push(...videos));

    const updatedGallery = [...newItems, ...uploadedGallery];
    setUploadedGallery(updatedGallery);
    window.localStorage.setItem("amitTentHouseGallery", JSON.stringify(updatedGallery));
    form.reset();
    setUploadStatus(`${newItems.length} file${newItems.length > 1 ? "s" : ""} added successfully!`);
  };

  const removeImage = (imageId) => {
    const updatedGallery = uploadedGallery.filter((item) => item.id !== imageId);
    setUploadedGallery(updatedGallery);
    window.localStorage.setItem("amitTentHouseGallery", JSON.stringify(updatedGallery));
    setUploadStatus("Image removed from gallery.");
  };

  return (
    <section id="gallery" className="section gallery-section">
      <div className="gallery-top reveal">
        <div className="section-heading">
          <span className="section-kicker">Gallery</span>
          <h2>Past events, wedding setups, stages, and lights.</h2>
        </div>

        <button
          className="gallery-add-button"
          type="button"
          onClick={() => setShowUploader((value) => !value)}
        >
          <ImagePlus size={20} />
          Add Image & Video
        </button>
      </div>

      {showUploader && (
        <form className="gallery-upload-panel reveal" onSubmit={addImages}>
          <label>
            Title
            <input name="title" type="text" placeholder="Wedding stage, decoration, etc." />
          </label>
          <label>
            Category
            <select name="category" defaultValue="Wedding">
              {galleryCategories
                .filter((category) => category !== "All")
                .map((category) => (
                  <option key={category}>{category}</option>
                ))}
            </select>
          </label>
          <label className="gallery-file-field">
            Upload Images
            <input name="images" type="file" accept="image/*" multiple />
          </label>
          <label className="gallery-file-field">
            Upload Videos
            <input name="videos" type="file" accept="video/*" multiple />
          </label>
          <button className="btn primary" type="submit">
            Upload <Upload size={18} />
          </button>
          {uploadStatus && <p className="gallery-upload-status">{uploadStatus}</p>}
        </form>
      )}

      <div className="filter-bar reveal" aria-label="Gallery filters">
        {galleryCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredGallery.map((item) => (
          <figure
            className={`gallery-item ${item.type === "video" ? "gallery-video-item" : ""} reveal`}
            key={item.id || `${item.category}-${item.title}`}
          >
            {item.type === "video" ? (
              <div className="gallery-video-container">
                <video src={item.image} loading="lazy" />
                <button
                  className="gallery-play-button"
                  type="button"
                  aria-label={`Play ${item.title}`}
                  onClick={() => setPlayingVideoId(item.id)}
                >
                  <Play size={32} fill="white" />
                </button>
              </div>
            ) : (
              <img src={item.image} alt={item.title} loading="lazy" />
            )}
            {item.removable && (
              <button
                className="gallery-remove-button"
                type="button"
                aria-label={`Remove ${item.title}`}
                onClick={() => removeImage(item.id)}
              >
                <Trash2 size={18} />
              </button>
            )}
            <figcaption>
              <span>{item.category}</span>
              <strong>{item.title}</strong>
            </figcaption>
          </figure>
        ))}
      </div>

      {playingVideoId && (
        <div className="gallery-video-modal" onClick={() => setPlayingVideoId(null)}>
          <div className="gallery-video-player" onClick={(e) => e.stopPropagation()}>
            <video
              src={filteredGallery.find((item) => item.id === playingVideoId)?.image}
              controls
              autoPlay
            />
            <button
              className="gallery-modal-close"
              onClick={() => setPlayingVideoId(null)}
              aria-label="Close video"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
