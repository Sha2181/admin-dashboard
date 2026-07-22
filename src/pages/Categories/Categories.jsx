import { useEffect, useState } from "react";
import api from "../../services/api";
import CategoryTable from "../../components/CategoryTable";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h5>Loading...</h5>;
  }

  return (
    <div>
      <CategoryTable categories={categories} />
    </div>
  );
}

export default Categories;