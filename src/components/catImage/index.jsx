import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./styles.module.css";

const BASE_URL = "https://api.thecatapi.com/v1/images/search";

export default function CatImage() {
  const [imageUrl, setImageUrl] = useState(null);

  const fetchCat = async () => {
    const { data } = await axios.get(BASE_URL);
    setImageUrl(data[0].url);
  };

  useEffect(() => {
    axios.get(BASE_URL).then(({ data }) => setImageUrl(data[0].url));
  }, []);

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>Random Cat Image</h1>

      <div className={styles.imageWrapper}>
        {imageUrl ? (
          <img className={styles.image} src={imageUrl} alt="Random cat" />
        ) : (
          <div className={styles.placeholder}>Loading...</div>
        )}
      </div>

      <button className={styles.button} onClick={fetchCat}>
        Load New Image
      </button>
    </div>
  );
}
